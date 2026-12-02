import React, { useState } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  FilePlus2,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function createSamplePdfBytes(title: string, lines: string[], pageCount = 2): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(title);
  doc.setAuthor('TaskConvert');
  doc.setSubject('Sample Document');
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);

  for (let p = 0; p < pageCount; p += 1) {
    const page = doc.addPage([612, 792]);
    page.drawText(`${title} — Page ${p + 1}`, {
      x: 56,
      y: 720,
      size: 20,
      font: fontBold,
      color: rgb(0.06, 0.09, 0.16),
    });

    lines.forEach((line, idx) => {
      page.drawText(line, {
        x: 56,
        y: 676 - idx * 24,
        size: 12,
        font: fontRegular,
        color: rgb(0.25, 0.3, 0.38),
      });
    });

    page.drawText(`Generated locally with TaskConvert (${new Date().toISOString().slice(0, 10)})`, {
      x: 56,
      y: 52,
      size: 10,
      font: fontRegular,
      color: rgb(0.45, 0.5, 0.58),
    });
  }

  return doc.save();
}

function extractReadableStringsFromPdf(bytes: Uint8Array): string[] {
  const raw = new TextDecoder('latin1').decode(bytes);
  const matches: string[] = [];
  const parenRegex = /\(([^()\\]{3,160})\)/g;
  let m: RegExpExecArray | null;
  while ((m = parenRegex.exec(raw)) !== null && matches.length < 180) {
    const cleaned = m[1].replace(/[^\x20-\x7E]/g, '').trim();
    if (
      cleaned.length >= 3 &&
      !cleaned.startsWith('D:20') &&
      !/^[0-9.\s]+$/.test(cleaned)
    ) {
      matches.push(cleaned);
    }
  }
  return Array.from(new Set(matches));
}

/* ============================================================================
 * 1. PDF TO WORD
 * ========================================================================== */

export function PdfToWordTool() {
  const [fileName, setFileName] = useState<string>('');
  const [pageCount, setPageCount] = useState<number>(0);
  const [fileSize, setFileSize] = useState<number>(0);
  const [extractedText, setExtractedText] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const processPdfBuffer = async (name: string, buffer: ArrayBuffer) => {
    setProcessing(true);
    setError(null);
    try {
      const bytes = new Uint8Array(buffer);
      const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const pages = pdfDoc.getPageCount();
      const title = pdfDoc.getTitle() || name.replace(/\.pdf$/i, '');
      const strings = extractReadableStringsFromPdf(bytes);

      const composed =
        strings.length > 0
          ? `${title}\n${'='.repeat(Math.min(title.length, 48))}\n\n${strings.join('\n')}`
          : `${title}\n\nDocument loaded (${pages} ${pages === 1 ? 'page' : 'pages'}). This PDF uses compressed streams or scanned artwork—type or paste additional notes here before exporting to Word.`;

      setFileName(name);
      setPageCount(pages);
      setFileSize(bytes.byteLength);
      setExtractedText(composed);
    } catch {
      setError('Could not read this PDF file. Please verify it is a valid, uncorrupted PDF.');
    } finally {
      setProcessing(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    await processPdfBuffer(file.name, buffer);
    e.target.value = '';
  };

  const handleLoadSample = async () => {
    const sampleBytes = await createSamplePdfBytes(
      'Quarterly Product Overview',
      [
        'Executive Summary: All engineering milestones were delivered on schedule.',
        'Key Metrics: Average page load latency dropped by 38% across global regions.',
        'Action Items: Finalize Q4 design system audit and publish developer documentation.',
        'Prepared for review by Product & Engineering Leadership.',
      ],
      2
    );
    await processPdfBuffer('quarterly-overview.pdf', sampleBytes.buffer as ArrayBuffer);
  };

  const handleExportWord = () => {
    if (!extractedText.trim()) return;
    const escaped = extractedText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .split('\n')
      .map((line) => `<p style="margin:0 0 10px 0;font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.5;">${line || '&nbsp;'}</p>`)
      .join('');

    const wordHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${fileName || 'Document'}</title></head><body>${escaped}</body></html>`;
    const base = (fileName || 'converted-document').replace(/\.pdf$/i, '');
    downloadBlob(new Blob([wordHtml], { type: 'application/msword;charset=utf-8' }), `${base}.doc`);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-[#D8E1EE] bg-[#F8FAFD] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#E8F2FF] text-[#2563EB] flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <h3 className="text-base font-semibold text-[#0F172A]">
          Upload a PDF to convert to Word
        </h3>
        <p className="text-sm text-[#64748B] mt-1">
          Runs locally in your browser. Inspect extracted text and download an editable `.doc` file.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer">
            <FilePlus2 className="w-4 h-4" />
            <span>{processing ? 'Reading PDF...' : 'Choose PDF File'}</span>
            <input type="file" accept="application/pdf,.pdf" onChange={handleFileChange} className="hidden" />
          </label>
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-4 py-2.5 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-sm font-medium text-[#334155] transition-colors cursor-pointer"
          >
            Try Sample PDF
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {fileName && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-[#EAEEF5] bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FEECEC] text-[#EF4444] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">{fileName}</div>
                <div className="text-xs text-[#64748B] font-mono tabular-nums">
                  {pageCount} {pageCount === 1 ? 'page' : 'pages'} · {formatBytes(fileSize)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleExportWord}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Word (.doc)</span>
            </button>
          </div>

          <div>
            <label
              htmlFor="pdf-word-preview"
              className="block text-xs font-medium text-[#475569] mb-2"
            >
              Editable Document Preview
            </label>
            <textarea
              id="pdf-word-preview"
              value={extractedText}
              onChange={(e) => setExtractedText(e.target.value)}
              className="w-full min-h-[260px] p-4 rounded-xl border border-[#E2E8F0] bg-white text-sm leading-relaxed text-[#0F172A]"
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 2. COMPRESS PDF
 * ========================================================================== */

export function CompressPdfTool() {
  const [source, setSource] = useState<{
    name: string;
    originalSize: number;
    optimizedBytes: Uint8Array;
    pages: number;
  } | null>(null);
  const [stripMetadata, setStripMetadata] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(false);

  const optimizePdf = async (name: string, buffer: ArrayBuffer, strip: boolean) => {
    setWorking(true);
    setError(null);
    try {
      const originalBytes = new Uint8Array(buffer);
      const srcDoc = await PDFDocument.load(originalBytes, { ignoreEncryption: true });
      const cleanDoc = await PDFDocument.create();
      const copiedPages = await cleanDoc.copyPages(srcDoc, srcDoc.getPageIndices());
      copiedPages.forEach((p) => cleanDoc.addPage(p));

      if (!strip) {
        if (srcDoc.getTitle()) cleanDoc.setTitle(srcDoc.getTitle()!);
        if (srcDoc.getAuthor()) cleanDoc.setAuthor(srcDoc.getAuthor()!);
      }

      const optimizedBytes = await cleanDoc.save({ useObjectStreams: true });
      setSource({
        name,
        originalSize: originalBytes.byteLength,
        optimizedBytes,
        pages: cleanDoc.getPageCount(),
      });
    } catch {
      setError('Unable to process this PDF. Ensure the file is a valid PDF document.');
    } finally {
      setWorking(false);
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    await optimizePdf(file.name, buffer, stripMetadata);
    e.target.value = '';
  };

  const handleSample = async () => {
    // Create an uncompressed PDF (useObjectStreams: false) to show real structural optimization
    const doc = await PDFDocument.create();
    doc.setTitle('Unoptimized Architecture Report');
    doc.setAuthor('TaskConvert Demo Suite');
    doc.setKeywords(['report', 'compression', 'pdf', 'optimization', 'demo']);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    for (let i = 0; i < 4; i += 1) {
      const page = doc.addPage([612, 792]);
      page.drawText(`Section ${i + 1}: Technical Specification & Benchmarks`, {
        x: 56,
        y: 720,
        size: 16,
        font,
      });
      for (let l = 0; l < 12; l += 1) {
        page.drawText(
          `Row ${l + 1} — Stream compression merges cross-reference tables and strips unused metadata.`,
          { x: 56, y: 680 - l * 22, size: 11, font }
        );
      }
    }
    const raw = await doc.save({ useObjectStreams: false });
    await optimizePdf('architecture-report.pdf', raw.buffer as ArrayBuffer, stripMetadata);
  };

  const savedBytes = source ? Math.max(0, source.originalSize - source.optimizedBytes.byteLength) : 0;
  const savedPct =
    source && source.originalSize > 0 ? ((savedBytes / source.originalSize) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-[#D8E1EE] bg-[#F8FAFD] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#EFEAFF] text-[#7C3AED] flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <h3 className="text-base font-semibold text-[#0F172A]">Compress & Optimize PDF</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Rebuilds PDF object streams and removes redundant metadata without sacrificing text sharpness.
        </p>

        <div className="mt-4 flex items-center justify-center">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] cursor-pointer">
            <input
              type="checkbox"
              checked={stripMetadata}
              onChange={(e) => setStripMetadata(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-[#1660F3]"
            />
            <span>Strip document metadata (author, producer tags)</span>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer">
            <FilePlus2 className="w-4 h-4" />
            <span>{working ? 'Optimizing...' : 'Select PDF File'}</span>
            <input type="file" accept="application/pdf,.pdf" onChange={handleFile} className="hidden" />
          </label>
          <button
            type="button"
            onClick={handleSample}
            className="px-4 py-2.5 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-sm font-medium text-[#334155] transition-colors cursor-pointer"
          >
            Try Sample PDF
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {source && (
        <div className="rounded-2xl border border-[#EAEEF5] bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Optimization complete · {source.name}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                downloadBlob(
                  new Blob([new Uint8Array(source.optimizedBytes)], { type: 'application/pdf' }),
                  source.name.replace(/\.pdf$/i, '-compressed.pdf')
                )
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Compressed PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EAEEF5] rounded-xl border border-[#EAEEF5] bg-[#FAFBFD]">
            <div className="p-4">
              <div className="text-xs text-[#64748B]">Original Size</div>
              <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#0F172A]">
                {formatBytes(source.originalSize)}
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs text-[#64748B]">Optimized Size</div>
              <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#1660F3]">
                {formatBytes(source.optimizedBytes.byteLength)}
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs text-[#64748B]">Saved</div>
              <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-emerald-600">
                {savedPct}% ({formatBytes(savedBytes)})
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs text-[#64748B]">Pages</div>
              <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#0F172A]">
                {source.pages}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. MERGE PDF
 * ========================================================================== */

interface QueuedPdf {
  id: string;
  name: string;
  size: number;
  pages: number;
  bytes: Uint8Array;
}

export function MergePdfTool() {
  const [files, setFiles] = useState<QueuedPdf[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [merging, setMerging] = useState(false);

  const addBuffers = async (items: { name: string; bytes: Uint8Array }[]) => {
    setError(null);
    const added: QueuedPdf[] = [];
    for (const item of items) {
      try {
        const doc = await PDFDocument.load(item.bytes, { ignoreEncryption: true });
        added.push({
          id: `${item.name}-${Date.now()}-${Math.random()}`,
          name: item.name,
          size: item.bytes.byteLength,
          pages: doc.getPageCount(),
          bytes: item.bytes,
        });
      } catch {
        setError(`Skipped "${item.name}" because it is not a valid PDF.`);
      }
    }
    setFiles((prev) => [...prev, ...added]);
  };

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files ?? []);
    const loaded = await Promise.all(
      list.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) }))
    );
    await addBuffers(loaded);
    e.target.value = '';
  };

  const handleLoadSamples = async () => {
    const p1 = await createSamplePdfBytes('Part 1 — Cover & Scope', ['Project Charter', 'Timeline & Deliverables'], 1);
    const p2 = await createSamplePdfBytes('Part 2 — Financial Appendix', ['Q1–Q4 Forecast', 'Resource Allocation'], 2);
    await addBuffers([
      { name: 'cover-scope.pdf', bytes: p1 },
      { name: 'financial-appendix.pdf', bytes: p2 },
    ]);
  };

  const move = (idx: number, delta: -1 | 1) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = idx + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setMerging(true);
    try {
      const merged = await PDFDocument.create();
      for (const item of files) {
        const doc = await PDFDocument.load(item.bytes, { ignoreEncryption: true });
        const copied = await merged.copyPages(doc, doc.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const out = await merged.save({ useObjectStreams: true });
      downloadBlob(new Blob([new Uint8Array(out)], { type: 'application/pdf' }), 'merged-document.pdf');
    } catch {
      setError('Failed to merge the selected PDF files.');
    } finally {
      setMerging(false);
    }
  };

  const totalPages = files.reduce((sum, f) => sum + f.pages, 0);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-[#D8E1EE] bg-[#F8FAFD] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#FCEAF2] text-[#EC4899] flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <h3 className="text-base font-semibold text-[#0F172A]">Merge Multiple PDFs</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Add two or more PDFs, arrange their order, and combine them into one clean download.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer">
            <FilePlus2 className="w-4 h-4" />
            <span>Add PDF Files</span>
            <input type="file" accept="application/pdf,.pdf" multiple onChange={handleFiles} className="hidden" />
          </label>
          <button
            type="button"
            onClick={handleLoadSamples}
            className="px-4 py-2.5 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-sm font-medium text-[#334155] transition-colors cursor-pointer"
          >
            Load 2 Sample PDFs
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {files.length > 0 && (
        <div className="rounded-2xl border border-[#EAEEF5] bg-white overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#EAEEF5] bg-[#FAFBFD] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#475569] font-mono tabular-nums">
              {files.length} files queued · {totalPages} total pages
            </span>
            <button
              type="button"
              disabled={files.length < 2 || merging}
              onClick={handleMerge}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] disabled:opacity-40 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{merging ? 'Merging...' : 'Merge & Download PDF'}</span>
            </button>
          </div>

          <div className="divide-y divide-[#EAEEF5]">
            {files.map((item, idx) => (
              <div key={item.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 text-xs font-mono tabular-nums text-[#94A3B8]">
                    {idx + 1}.
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#0F172A] truncate">{item.name}</div>
                    <div className="text-xs font-mono tabular-nums text-[#64748B]">
                      {item.pages} {item.pages === 1 ? 'page' : 'pages'} · {formatBytes(item.size)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Move up"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    className="p-2 rounded-lg text-[#64748B] hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={idx === files.length - 1}
                    onClick={() => move(idx, 1)}
                    className="p-2 rounded-lg text-[#64748B] hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove file"
                    onClick={() => setFiles((prev) => prev.filter((f) => f.id !== item.id))}
                    className="p-2 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. SPLIT PDF
 * ========================================================================== */

export function SplitPdfTool() {
  const [pdf, setPdf] = useState<{ name: string; pages: number; bytes: Uint8Array } | null>(null);
  const [rangeInput, setRangeInput] = useState('1-2');
  const [error, setError] = useState<string | null>(null);

  const loadBytes = async (name: string, bytes: Uint8Array) => {
    setError(null);
    try {
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const count = doc.getPageCount();
      setPdf({ name, pages: count, bytes });
      setRangeInput(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      setError('Could not open this PDF file.');
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await loadBytes(file.name, new Uint8Array(await file.arrayBuffer()));
    e.target.value = '';
  };

  const handleSample = async () => {
    const bytes = await createSamplePdfBytes(
      'Multi-Page Handbook',
      ['Chapter content prepared for page extraction.', 'Use page ranges such as 1-2, 4.'],
      4
    );
    await loadBytes('handbook-4pages.pdf', bytes);
  };

  const handleExtract = async () => {
    if (!pdf) return;
    setError(null);
    const indices = new Set<number>();
    const parts = rangeInput.split(',').map((p) => p.trim()).filter(Boolean);
    for (const part of parts) {
      if (part.includes('-')) {
        const [s, e] = part.split('-').map((n) => Number(n.trim()));
        if (Number.isNaN(s) || Number.isNaN(e) || s < 1 || e > pdf.pages || s > e) {
          setError(`Invalid range "${part}". Pages must be between 1 and ${pdf.pages}.`);
          return;
        }
        for (let i = s; i <= e; i += 1) indices.add(i - 1);
      } else {
        const n = Number(part);
        if (Number.isNaN(n) || n < 1 || n > pdf.pages) {
          setError(`Invalid page "${part}". Choose pages from 1 to ${pdf.pages}.`);
          return;
        }
        indices.add(n - 1);
      }
    }
    if (indices.size === 0) {
      setError('Enter at least one page number to extract.');
      return;
    }

    const src = await PDFDocument.load(pdf.bytes, { ignoreEncryption: true });
    const outDoc = await PDFDocument.create();
    const sorted = Array.from(indices).sort((a, b) => a - b);
    const copied = await outDoc.copyPages(src, sorted);
    copied.forEach((p) => outDoc.addPage(p));
    const outBytes = await outDoc.save({ useObjectStreams: true });
    downloadBlob(
      new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' }),
      pdf.name.replace(/\.pdf$/i, `-pages-${rangeInput.replace(/\s+/g, '')}.pdf`)
    );
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-[#D8E1EE] bg-[#F8FAFD] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#FEECEC] text-[#EF4444] flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <h3 className="text-base font-semibold text-[#0F172A]">Split & Extract PDF Pages</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Select specific pages or page ranges to save as a new standalone PDF.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer">
            <FilePlus2 className="w-4 h-4" />
            <span>Choose PDF File</span>
            <input type="file" accept="application/pdf,.pdf" onChange={handleFile} className="hidden" />
          </label>
          <button
            type="button"
            onClick={handleSample}
            className="px-4 py-2.5 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-sm font-medium text-[#334155] transition-colors cursor-pointer"
          >
            Load 4-Page Sample
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {pdf && (
        <div className="rounded-2xl border border-[#EAEEF5] bg-white p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="text-sm font-semibold text-[#0F172A]">
              {pdf.name}{' '}
              <span className="font-mono text-xs font-normal text-[#64748B]">
                ({pdf.pages} pages)
              </span>
            </div>
            <label htmlFor="split-range" className="block text-xs font-medium text-[#475569]">
              Pages to extract (e.g. 1-2, 4)
            </label>
            <input
              id="split-range"
              type="text"
              value={rangeInput}
              onChange={(e) => setRangeInput(e.target.value)}
              className="w-full max-w-xs px-3.5 py-2 rounded-xl border border-[#DCE3EE] font-mono text-sm text-[#0F172A]"
            />
          </div>
          <button
            type="button"
            onClick={handleExtract}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Extract & Download PDF</span>
          </button>
        </div>
      )}
    </div>
  );
}
