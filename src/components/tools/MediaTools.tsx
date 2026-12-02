import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Download,
  FilePlus2,
  Music,
  Play,
  SlidersHorizontal,
  Square,
  Upload,
} from 'lucide-react';
import { CopyButton, DownloadButton, SegmentedControl } from '../ui/ToolPrimitives';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ============================================================================
 * IMAGE COMPRESSOR, CONVERTER & RESIZER (HTML5 CANVAS)
 * ========================================================================== */

export function ImageStudioTool({
  initialMode = 'compress',
}: {
  initialMode?: 'compress' | 'convert' | 'resize';
}) {
  const [sourceUrl, setSourceUrl] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [naturalW, setNaturalW] = useState<number>(0);
  const [naturalH, setNaturalH] = useState<number>(0);

  const [targetW, setTargetW] = useState<number>(1200);
  const [targetH, setTargetH] = useState<number>(800);
  const [lockRatio, setLockRatio] = useState<boolean>(true);
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp' | 'image/png'>(
    initialMode === 'convert' ? 'image/webp' : 'image/jpeg'
  );
  const [quality, setQuality] = useState<number>(initialMode === 'compress' ? 76 : 90);

  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputUrl, setOutputUrl] = useState<string>('');

  const loadImageSource = (name: string, blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const img = new window.Image();
    img.onload = () => {
      setSourceUrl(url);
      setFileName(name);
      setOriginalSize(blob.size);
      setNaturalW(img.naturalWidth);
      setNaturalH(img.naturalHeight);
      setTargetW(img.naturalWidth);
      setTargetH(img.naturalHeight);
    };
    img.src = url;
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    loadImageSource(file.name, file);
    e.target.value = '';
  };

  const handleLoadSampleImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1440;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1440, 960);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(0.55, '#1D4ED8');
    grad.addColorStop(1, '#38BDF8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1440, 960);

    // Crisp architectural geometric bands
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 14; i += 1) {
      ctx.fillRect(80 + i * 96, 120 + (i % 3) * 80, 56, 620);
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText('TaskConvert Sample Asset', 96, 480);
    ctx.font = '28px sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText('1440 × 960 PNG — Adjust quality, format, or dimensions live', 96, 535);

    canvas.toBlob((blob) => {
      if (blob) loadImageSource('sample-graphic.png', blob);
    }, 'image/png');
  };

  useEffect(() => {
    if (!sourceUrl || targetW < 1 || targetH < 1) return;
    let cancelled = false;
    const img = new window.Image();
    img.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.min(4096, Math.round(targetW)));
      canvas.height = Math.max(1, Math.min(4096, Math.round(targetH)));
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          if (cancelled || !blob) return;
          setOutputBlob(blob);
          setOutputUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        format,
        format === 'image/png' ? undefined : quality / 100
      );
    };
    img.src = sourceUrl;
    return () => {
      cancelled = true;
    };
  }, [sourceUrl, targetW, targetH, format, quality]);

  const handleWidthChange = (val: number) => {
    setTargetW(val);
    if (lockRatio && naturalW > 0) {
      setTargetH(Math.max(1, Math.round((val / naturalW) * naturalH)));
    }
  };

  const handleHeightChange = (val: number) => {
    setTargetH(val);
    if (lockRatio && naturalH > 0) {
      setTargetW(Math.max(1, Math.round((val / naturalH) * naturalW)));
    }
  };

  const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';
  const savingsPct =
    outputBlob && originalSize > 0
      ? Math.round(((originalSize - outputBlob.size) / originalSize) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-[#D8E1EE] bg-[#F8FAFD] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#E5F9EE] text-[#10B981] flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <h3 className="text-base font-semibold text-[#0F172A]">
          Drop or select an image (PNG, JPG, WebP)
        </h3>
        <p className="text-sm text-[#64748B] mt-1">
          Compress, convert format, and resize pixel dimensions instantaneously in your browser.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer">
            <FilePlus2 className="w-4 h-4" />
            <span>Choose Image</span>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
          <button
            type="button"
            onClick={handleLoadSampleImage}
            className="px-4 py-2.5 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-sm font-medium text-[#334155] transition-colors cursor-pointer"
          >
            Load Sample Image
          </button>
        </div>
      </div>

      {sourceUrl && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Settings Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-[#EAEEF5] bg-white p-5 space-y-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] pb-3 border-b border-[#EAEEF5]">
              <SlidersHorizontal className="w-4 h-4 text-[#1660F3]" />
              <span>Export Settings</span>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#475569]">Output Format</span>
              <SegmentedControl
                ariaLabel="Output image format"
                value={format}
                onChange={setFormat}
                options={[
                  { value: 'image/jpeg', label: 'JPEG' },
                  { value: 'image/webp', label: 'WebP' },
                  { value: 'image/png', label: 'PNG' },
                ]}
              />
            </div>

            {format !== 'image/png' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#475569]">Compression Quality</span>
                  <span className="font-mono tabular-nums text-[#0F172A] font-semibold">
                    {quality}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="img-w" className="block text-xs font-medium text-[#475569] mb-1">
                  Width (px)
                </label>
                <input
                  id="img-w"
                  type="number"
                  min={16}
                  max={4096}
                  value={targetW}
                  onChange={(e) => handleWidthChange(Number(e.target.value) || 1)}
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3EE] font-mono tabular-nums text-sm text-[#0F172A]"
                />
              </div>
              <div>
                <label htmlFor="img-h" className="block text-xs font-medium text-[#475569] mb-1">
                  Height (px)
                </label>
                <input
                  id="img-h"
                  type="number"
                  min={16}
                  max={4096}
                  value={targetH}
                  onChange={(e) => handleHeightChange(Number(e.target.value) || 1)}
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3EE] font-mono tabular-nums text-sm text-[#0F172A]"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
              <input
                type="checkbox"
                checked={lockRatio}
                onChange={(e) => setLockRatio(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#1660F3]"
              />
              <span>Lock aspect ratio ({naturalW} × {naturalH})</span>
            </label>

            <button
              type="button"
              disabled={!outputBlob}
              onClick={() => {
                if (!outputBlob) return;
                const base = (fileName || 'image').replace(/\.[^.]+$/, '');
                triggerDownload(outputBlob, `${base}-optimized.${ext}`);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download {ext.toUpperCase()}</span>
            </button>
          </div>

          {/* Live Preview & Byte Comparison */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-3 divide-x divide-[#EAEEF5] rounded-xl border border-[#EAEEF5] bg-white">
              <div className="p-3.5">
                <div className="text-xs text-[#64748B]">Original</div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#0F172A] mt-0.5">
                  {formatBytes(originalSize)}
                </div>
              </div>
              <div className="p-3.5">
                <div className="text-xs text-[#64748B]">Output</div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#1660F3] mt-0.5">
                  {outputBlob ? formatBytes(outputBlob.size) : '—'}
                </div>
              </div>
              <div className="p-3.5">
                <div className="text-xs text-[#64748B]">Size Delta</div>
                <div
                  className={`font-mono tabular-nums text-base font-semibold mt-0.5 ${
                    savingsPct >= 0 ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                >
                  {savingsPct >= 0 ? `-${savingsPct}%` : `+${Math.abs(savingsPct)}%`}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAEEF5] bg-white p-4 flex items-center justify-center min-h-[280px]">
              {outputUrl && (
                <img
                  src={outputUrl}
                  alt="Compressed output preview"
                  className="max-h-[360px] w-auto rounded-lg object-contain border border-[#EAEEF5]"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * VIDEO & AUDIO EXTRACTOR / TRIMMER (WEB AUDIO API + WAV ENCODER)
 * ========================================================================== */

function encodeAudioBufferToWav(buffer: AudioBuffer, startSec: number, endSec: number): Blob {
  const sr = buffer.sampleRate;
  const startSample = Math.max(0, Math.floor(startSec * sr));
  const endSample = Math.min(buffer.length, Math.floor(endSec * sr));
  const frameCount = Math.max(1, endSample - startSample);
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const bytesPerSample = 2;
  const dataLength = frameCount * numChannels * bytesPerSample;
  const wavBuffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(wavBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataLength, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * numChannels * bytesPerSample, true);
  view.setUint16(32, numChannels * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataLength, true);

  let offset = 44;
  for (let i = 0; i < frameCount; i += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      const sample = buffer.getChannelData(ch)[startSample + i] ?? 0;
      const clamped = Math.max(-1, Math.min(1, sample));
      view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([wavBuffer], { type: 'audio/wav' });
}

export function MediaAudioTool({ mode = 'extract' }: { mode?: 'extract' | 'trim' | 'frames' }) {
  const [fileName, setFileName] = useState('');
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [capturedFrame, setCapturedFrame] = useState<string>('');
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const stopPlayback = () => {
    try {
      sourceNodeRef.current?.stop();
    } catch {
      // ignore
    }
    sourceNodeRef.current = null;
    setPlaying(false);
  };

  useEffect(() => () => stopPlayback(), []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopPlayback();
    setError(null);
    setFileName(file.name);
    setCapturedFrame('');

    if (file.type.startsWith('video/')) {
      setVideoUrl(URL.createObjectURL(file));
    } else {
      setVideoUrl('');
    }

    if (mode !== 'frames') {
      try {
        const arr = await file.arrayBuffer();
        const audioCtx = new AudioContext();
        const decoded = await audioCtx.decodeAudioData(arr);
        setAudioBuffer(decoded);
        setStartSec(0);
        setEndSec(Number(decoded.duration.toFixed(1)));
        await audioCtx.close();
      } catch {
        setAudioBuffer(null);
        setError('Unable to decode an audio track from this file in your browser.');
      }
    }
    e.target.value = '';
  };

  const handleLoadSampleAudio = async () => {
    stopPlayback();
    setError(null);
    setVideoUrl('');
    const sr = 44100;
    const duration = 4.0;
    const offline = new OfflineAudioContext(1, sr * duration, sr);
    const freqs = [261.63, 329.63, 392.0, 523.25];
    freqs.forEach((f, idx) => {
      const osc = offline.createOscillator();
      const gain = offline.createGain();
      osc.type = 'triangle';
      osc.frequency.value = f;
      const t0 = idx * 0.9;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.22, t0 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.85);
      osc.connect(gain).connect(offline.destination);
      osc.start(t0);
      osc.stop(t0 + 0.88);
    });
    const rendered = await offline.startRendering();
    setFileName('sample-studio-clip.mp4');
    setAudioBuffer(rendered);
    setStartSec(0);
    setEndSec(4);
  };

  const handlePlayToggle = () => {
    if (!audioBuffer) return;
    if (playing) {
      stopPlayback();
      return;
    }
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    const src = ctx.createBufferSource();
    src.buffer = audioBuffer;
    src.connect(ctx.destination);
    const dur = Math.max(0.1, endSec - startSec);
    src.onended = () => setPlaying(false);
    src.start(0, startSec, dur);
    sourceNodeRef.current = src;
    setPlaying(true);
  };

  const handleCaptureFrame = () => {
    const vid = videoRef.current;
    if (!vid || vid.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = vid.videoWidth;
    canvas.height = vid.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
    setCapturedFrame(canvas.toDataURL('image/png'));
  };

  const waveformBars = useMemo(() => {
    if (!audioBuffer) return [];
    const data = audioBuffer.getChannelData(0);
    const bars = 64;
    const step = Math.max(1, Math.floor(data.length / bars));
    const result: number[] = [];
    for (let i = 0; i < bars; i += 1) {
      let peak = 0;
      for (let j = 0; j < step; j += 1) {
        const v = Math.abs(data[i * step + j] ?? 0);
        if (v > peak) peak = v;
      }
      result.push(Math.max(8, Math.round(peak * 100)));
    }
    return result;
  }, [audioBuffer]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-[#D8E1EE] bg-[#F8FAFD] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#E8F2FF] text-[#2563EB] flex items-center justify-center mb-3">
          {mode === 'trim' ? <Music className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
        </div>
        <h3 className="text-base font-semibold text-[#0F172A]">
          {mode === 'frames'
            ? 'Upload a video to capture PNG frames'
            : mode === 'trim'
              ? 'Upload an audio file (MP3, WAV, OGG, M4A)'
              : 'Upload an MP4/WebM video or audio file to extract audio'}
        </h3>
        <p className="text-sm text-[#64748B] mt-1">
          Decoded locally with Web Audio & HTML5 Media APIs—zero cloud upload latency.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-sm font-semibold transition-colors cursor-pointer">
            <FilePlus2 className="w-4 h-4" />
            <span>{mode === 'frames' ? 'Choose Video' : 'Choose Media File'}</span>
            <input
              type="file"
              accept={mode === 'frames' ? 'video/*' : 'video/*,audio/*'}
              onChange={handleUpload}
              className="hidden"
            />
          </label>
          {mode !== 'frames' && (
            <button
              type="button"
              onClick={handleLoadSampleAudio}
              className="px-4 py-2.5 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-sm font-medium text-[#334155] transition-colors cursor-pointer"
            >
              Load Sample Audio Clip
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
          {error}
        </div>
      )}

      {mode === 'frames' && videoUrl && (
        <div className="rounded-2xl border border-[#EAEEF5] bg-white p-5 space-y-4">
          <video ref={videoRef} src={videoUrl} controls className="w-full max-h-[380px] rounded-xl bg-black" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              Pause on any moment and capture a full-resolution PNG frame.
            </span>
            <button
              type="button"
              onClick={handleCaptureFrame}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-xs font-semibold cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Capture Current Frame</span>
            </button>
          </div>
          {capturedFrame && (
            <div className="pt-4 border-t border-[#EAEEF5] space-y-3">
              <img src={capturedFrame} alt="Captured video frame" className="max-h-72 rounded-lg border border-[#EAEEF5]" />
              <a
                href={capturedFrame}
                download={`${fileName.replace(/\.[^.]+$/, '')}-frame.png`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F172A]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Frame PNG</span>
              </a>
            </div>
          )}
        </div>
      )}

      {audioBuffer && (
        <div className="rounded-2xl border border-[#EAEEF5] bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-[#0F172A]">{fileName}</div>
              <div className="text-xs font-mono tabular-nums text-[#64748B] mt-0.5">
                {audioBuffer.duration.toFixed(2)}s · {audioBuffer.sampleRate} Hz ·{' '}
                {audioBuffer.numberOfChannels} ch
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DCE3EE] bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F172A] cursor-pointer"
              >
                {playing ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? 'Stop' : 'Preview Trim'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const blob = encodeAudioBufferToWav(audioBuffer, startSec, endSec);
                  const base = (fileName || 'extracted-audio').replace(/\.[^.]+$/, '');
                  triggerDownload(blob, `${base}-extracted.wav`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Audio (.wav)</span>
              </button>
            </div>
          </div>

          {/* Waveform Bars */}
          <div className="h-24 px-3 py-2 rounded-xl bg-[#FAFBFD] border border-[#EAEEF5] flex items-end gap-1">
            {waveformBars.map((h, i) => {
              const barTime = (i / waveformBars.length) * audioBuffer.duration;
              const inRange = barTime >= startSec && barTime <= endSec;
              return (
                <div
                  key={i}
                  className={`flex-1 rounded-xs transition-colors ${
                    inRange ? 'bg-[#1660F3]' : 'bg-slate-300'
                  }`}
                  style={{ height: `${h}%` }}
                />
              );
            })}
          </div>

          {/* Trim Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[#475569]">Start Time</span>
                <span className="font-mono tabular-nums text-[#0F172A]">{startSec.toFixed(1)}s</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(0.1, Number((endSec - 0.1).toFixed(1)))}
                step={0.1}
                value={startSec}
                onChange={(e) => setStartSec(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[#475569]">End Time</span>
                <span className="font-mono tabular-nums text-[#0F172A]">{endSec.toFixed(1)}s</span>
              </div>
              <input
                type="range"
                min={Math.min(audioBuffer.duration, Number((startSec + 0.1).toFixed(1)))}
                max={Number(audioBuffer.duration.toFixed(1))}
                step={0.1}
                value={endSec}
                onChange={(e) => setEndSec(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * DOCUMENT & CSV CONVERTERS
 * ========================================================================== */

const SAMPLE_MD = `# Product Launch Brief

## Overview
TaskConvert simplifies everyday file conversions directly in the browser.

- Zero file uploads required
- Instant Word, HTML, and Markdown export
- Clean typographic formatting`;

function markdownToSimpleHtml(md: string): string {
  const escape = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const lines = md.split('\n');
  const html: string[] = [];
  let inList = false;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`  <li>${escape(line.slice(2))}</li>`);
      continue;
    }
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
    if (line.startsWith('### ')) {
      html.push(`<h3>${escape(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      html.push(`<h2>${escape(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      html.push(`<h1>${escape(line.slice(2))}</h1>`);
    } else {
      html.push(`<p>${escape(line)}</p>`);
    }
  }
  if (inList) html.push('</ul>');
  return html.join('\n');
}

export function DocumentConverterTool() {
  const [source, setSource] = useState(SAMPLE_MD);
  const htmlOutput = useMemo(() => markdownToSimpleHtml(source), [source]);

  const handleExportDoc = () => {
    const docHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"></head><body style="font-family:Calibri,Arial,sans-serif;">${htmlOutput}</body></html>`;
    triggerDownload(new Blob([docHtml], { type: 'application/msword;charset=utf-8' }), 'document.doc');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAEEF5]">
        <p className="text-xs text-[#64748B]">
          Write or paste Markdown text and convert it into clean HTML or Microsoft Word (`.doc`).
        </p>
        <div className="flex items-center gap-2">
          <CopyButton value={htmlOutput} label="Copy HTML" />
          <DownloadButton value={htmlOutput} filename="document.html" mimeType="text/html" label="Download HTML" />
          <button
            type="button"
            onClick={handleExportDoc}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-lg bg-[#1660F3] hover:bg-[#1252D6] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Word (.doc)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label htmlFor="doc-md" className="block text-xs font-medium text-[#475569] mb-2">
            Markdown Input
          </label>
          <textarea
            id="doc-md"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full min-h-[320px] p-4 rounded-xl border border-[#DCE3EE] bg-white font-mono text-xs leading-relaxed text-[#0F172A]"
          />
        </div>
        <div>
          <span className="block text-xs font-medium text-[#475569] mb-2">Generated HTML</span>
          <pre className="w-full min-h-[320px] p-4 rounded-xl border border-[#EAEEF5] bg-[#FAFBFD] font-mono text-xs leading-relaxed text-[#334155] overflow-auto whitespace-pre-wrap">
            {htmlOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}

const SAMPLE_CSV = `Tool,Category,Format,ClientSide
PDF to Word,PDF Tools,DOC,Yes
Compress PDF,PDF Tools,PDF,Yes
Image Compressor,Image Tools,JPG/WebP,Yes
MP4 to MP3,Video Tools,WAV,Yes`;

export function CsvConverterTool() {
  const [csv, setCsv] = useState(SAMPLE_CSV);
  const [format, setFormat] = useState<'json' | 'markdown'>('json');

  const output = useMemo(() => {
    const lines = csv
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return '';
    const rows = lines.map((line) => line.split(',').map((cell) => cell.trim()));
    const headers = rows[0];
    const dataRows = rows.slice(1);

    if (format === 'json') {
      const objs = dataRows.map((row) => {
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => {
          obj[h || `col_${i + 1}`] = row[i] ?? '';
        });
        return obj;
      });
      return JSON.stringify(objs, null, 2);
    }

    const headerRow = `| ${headers.join(' | ')} |`;
    const divider = `| ${headers.map(() => '---').join(' | ')} |`;
    const body = dataRows.map((r) => `| ${headers.map((_, i) => r[i] ?? '').join(' | ')} |`);
    return [headerRow, divider, ...body].join('\n');
  }, [csv, format]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAEEF5]">
        <SegmentedControl
          ariaLabel="Output format"
          value={format}
          onChange={setFormat}
          options={[
            { value: 'json', label: 'JSON Array' },
            { value: 'markdown', label: 'Markdown Table' },
          ]}
        />
        <div className="flex items-center gap-2">
          <CopyButton value={output} variant="primary" />
          <DownloadButton
            value={output}
            filename={format === 'json' ? 'data.json' : 'table.md'}
            label={`Download .${format === 'json' ? 'json' : 'md'}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label htmlFor="csv-input" className="block text-xs font-medium text-[#475569] mb-2">
            CSV Input
          </label>
          <textarea
            id="csv-input"
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            className="w-full min-h-[280px] p-4 rounded-xl border border-[#DCE3EE] bg-white font-mono text-xs leading-relaxed text-[#0F172A]"
          />
        </div>
        <div>
          <span className="block text-xs font-medium text-[#475569] mb-2">Converted Output</span>
          <pre className="w-full min-h-[280px] p-4 rounded-xl border border-[#EAEEF5] bg-[#FAFBFD] font-mono text-xs leading-relaxed text-[#334155] overflow-auto">
            {output}
          </pre>
        </div>
      </div>
    </div>
  );
}
