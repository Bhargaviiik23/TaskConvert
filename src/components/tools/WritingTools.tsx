import React, { useMemo, useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { CopyButton, DownloadButton } from '../ui/ToolPrimitives';

/* ============================================================================
 * 8. CASE CONVERTER & TEXT CLEANER
 * ========================================================================== */

const SAMPLE_TEXT = `toolbench online utilities
Design System Tokens
  json formatter   and validator
Design System Tokens
user_profile_settings`;

function tokenizeWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_\-/]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function transformLine(line: string, mode: string): string {
  const words = tokenizeWords(line);
  if (words.length === 0) return '';
  switch (mode) {
    case 'upper':
      return line.toUpperCase();
    case 'lower':
      return line.toLowerCase();
    case 'title':
      return words.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    case 'sentence': {
      const joined = line.trim().toLowerCase();
      return joined ? joined[0].toUpperCase() + joined.slice(1) : '';
    }
    case 'camel':
      return words
        .map((w, i) =>
          i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()
        )
        .join('');
    case 'pascal':
      return words.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('');
    case 'snake':
      return words.map((w) => w.toLowerCase()).join('_');
    case 'kebab':
      return words.map((w) => w.toLowerCase()).join('-');
    case 'slug':
      return line
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    default:
      return line;
  }
}

export function TextTransformTool() {
  const [text, setText] = useState(SAMPLE_TEXT);
  const [lastAction, setLastAction] = useState('Ready');

  const applyCase = (mode: string, label: string) => {
    setText((prev) =>
      prev
        .split('\n')
        .map((line) => transformLine(line, mode))
        .join('\n')
    );
    setLastAction(`Applied ${label}`);
  };

  const applyCleanup = (action: 'dedupe' | 'trim' | 'sortAsc' | 'sortDesc' | 'removeEmpty') => {
    setText((prev) => {
      const lines = prev.split('\n');
      if (action === 'dedupe') {
        const seen = new Set<string>();
        setLastAction('Removed duplicate lines');
        return lines
          .filter((l) => {
            const key = l.trim();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          })
          .join('\n');
      }
      if (action === 'trim') {
        setLastAction('Normalized whitespace');
        return lines.map((l) => l.trim().replace(/\s+/g, ' ')).join('\n');
      }
      if (action === 'removeEmpty') {
        setLastAction('Removed blank lines');
        return lines.filter((l) => l.trim().length > 0).join('\n');
      }
      if (action === 'sortAsc') {
        setLastAction('Sorted lines A–Z');
        return [...lines].sort((a, b) => a.localeCompare(b)).join('\n');
      }
      setLastAction('Sorted lines Z–A');
      return [...lines].sort((a, b) => b.localeCompare(a)).join('\n');
    });
  };

  const caseButtons = [
    { id: 'camel', label: 'camelCase' },
    { id: 'pascal', label: 'PascalCase' },
    { id: 'snake', label: 'snake_case' },
    { id: 'kebab', label: 'kebab-case' },
    { id: 'title', label: 'Title Case' },
    { id: 'sentence', label: 'Sentence case' },
    { id: 'upper', label: 'UPPERCASE' },
    { id: 'lower', label: 'lowercase' },
    { id: 'slug', label: 'URL Slug' },
  ];

  return (
    <div className="space-y-6">
      {/* Action Grid */}
      <div className="space-y-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
            Case Conversions (applied per line)
          </span>
          <div className="flex flex-wrap gap-2">
            {caseButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyCase(btn.id, btn.label)}
                className="min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
              Clean & Sort:
            </span>
            <button
              type="button"
              onClick={() => applyCleanup('trim')}
              className="min-h-[34px] px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trim Spaces
            </button>
            <button
              type="button"
              onClick={() => applyCleanup('dedupe')}
              className="min-h-[34px] px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Remove Duplicates
            </button>
            <button
              type="button"
              onClick={() => applyCleanup('removeEmpty')}
              className="min-h-[34px] px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Drop Blank Lines
            </button>
            <button
              type="button"
              onClick={() => applyCleanup('sortAsc')}
              className="min-h-[34px] px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sort A–Z
            </button>
            <button
              type="button"
              onClick={() => applyCleanup('sortDesc')}
              className="min-h-[34px] px-3 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sort Z–A
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setText(SAMPLE_TEXT);
                setLastAction('Loaded sample text');
              }}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setText('');
                setLastAction('Cleared');
              }}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 text-xs font-medium rounded-md text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Workspace Text</span>
            <span aria-hidden="true">·</span>
            <span>{lastAction}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {text ? text.split('\n').length : 0} lines
            </span>
          </div>
          <div className="flex items-center gap-2">
            <CopyButton value={text} disabled={!text} variant="primary" />
            <DownloadButton value={text} filename="cleaned-text.txt" disabled={!text} />
          </div>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste lines to convert or clean..."
          className="w-full min-h-[320px] p-4 font-mono text-sm leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-y"
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. WORD COUNTER & READABILITY ANALYZER
 * ========================================================================== */

const SAMPLE_PROSE = `Good interfaces respect attention. When every control has a clear purpose and predictable response, people finish their work faster and make fewer mistakes.

Toolbench runs all calculations directly inside your browser. Whether you are formatting configuration payloads, checking accessible color contrast, or reviewing copy before publishing, the workspace keeps latency near zero and keeps sensitive drafts off remote servers.`;

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'are', 'you', 'this', 'from', 'your',
  'have', 'has', 'was', 'were', 'not', 'but', 'all', 'can', 'into', 'when',
  'their', 'they', 'them', 'will', 'more', 'about', 'there', 'which', 'what',
]);

export function WordCounterTool() {
  const [text, setText] = useState(SAMPLE_PROSE);

  const metrics = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingSec = Math.ceil((words.length / 225) * 60);
    const speakingSec = Math.ceil((words.length / 135) * 60);

    const freq = new Map<string, number>();
    for (const raw of words) {
      const w = raw.toLowerCase().replace(/[^a-z0-9'-]/g, '');
      if (w.length < 3 || STOP_WORDS.has(w)) continue;
      freq.set(w, (freq.get(w) ?? 0) + 1);
    }

    const topKeywords = [...freq.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([word, count]) => ({
        word,
        count,
        pct: words.length > 0 ? (count / words.length) * 100 : 0,
      }));

    return {
      words: words.length,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingLabel:
        readingSec < 60
          ? `${readingSec} sec`
          : `${Math.floor(readingSec / 60)}m ${readingSec % 60}s`,
      speakingLabel:
        speakingSec < 60
          ? `${speakingSec} sec`
          : `${Math.floor(speakingSec / 60)}m ${speakingSec % 60}s`,
      avgWordLen:
        words.length > 0
          ? (
              words.reduce((acc, w) => acc + w.replace(/[^a-zA-Z0-9]/g, '').length, 0) /
              words.length
            ).toFixed(1)
          : '0.0',
      topKeywords,
    };
  }, [text]);

  const statItems = [
    { label: 'Words', value: metrics.words.toLocaleString() },
    { label: 'Characters', value: metrics.chars.toLocaleString() },
    { label: 'No Spaces', value: metrics.charsNoSpaces.toLocaleString() },
    { label: 'Sentences', value: metrics.sentences.toLocaleString() },
    { label: 'Paragraphs', value: metrics.paragraphs.toLocaleString() },
    { label: 'Read Time', value: metrics.readingLabel },
  ];

  return (
    <div className="space-y-6">
      {/* Structured Metric Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        {statItems.map((item) => (
          <div key={item.label} className="p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
            <div className="mt-1 font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-100">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="word-counter-text"
              className="text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Document Draft
            </label>
            <div className="flex items-center gap-2">
              <CopyButton value={text} disabled={!text} />
              <button
                type="button"
                onClick={() => setText('')}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>
          <textarea
            id="word-counter-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or draft your copy to analyze..."
            className="w-full min-h-[340px] p-4 text-sm leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-y"
          />
        </div>

        {/* Keyword Frequency Panel */}
        <div className="lg:col-span-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-baseline justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Top Keywords
            </h3>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              Avg {metrics.avgWordLen} chars/word
            </span>
          </div>

          {metrics.topKeywords.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-6">
              Add a few sentences to inspect recurring terms and keyword density.
            </p>
          ) : (
            <div className="space-y-3">
              {metrics.topKeywords.map((kw) => (
                <div key={kw.word} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {kw.word}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {kw.count} · {kw.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 dark:bg-blue-500 rounded-full"
                      style={{ width: `${Math.min(100, kw.pct * 8)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Speaking time (135 wpm)</span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
              {metrics.speakingLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 10. LINE-BY-LINE TEXT DIFF (REAL LCS ALGORITHM)
 * ========================================================================== */

const DIFF_ORIGINAL = `server:
  host: 127.0.0.1
  port: 3000
  timeout: 30s
cache:
  enabled: false
  ttl: 60s
logging:
  level: info`;

const DIFF_MODIFIED = `server:
  host: 0.0.0.0
  port: 3000
  timeout: 45s
cache:
  enabled: true
  ttl: 300s
  provider: memory
logging:
  level: warn`;

interface DiffRow {
  type: 'same' | 'added' | 'removed';
  leftNum: number | null;
  rightNum: number | null;
  text: string;
}

function computeLineDiff(leftText: string, rightText: string, ignoreWhitespace: boolean): DiffRow[] {
  const a = leftText.split('\n');
  const b = rightText.split('\n');
  const norm = (s: string) => (ignoreWhitespace ? s.trim().replace(/\s+/g, ' ') : s);

  const m = a.length;
  const n = b.length;
  // Build LCS table
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (norm(a[i]) === norm(b[j])) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const rows: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (norm(a[i]) === norm(b[j])) {
      rows.push({ type: 'same', leftNum: i + 1, rightNum: j + 1, text: b[j] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: 'removed', leftNum: i + 1, rightNum: null, text: a[i] });
      i += 1;
    } else {
      rows.push({ type: 'added', leftNum: null, rightNum: j + 1, text: b[j] });
      j += 1;
    }
  }
  while (i < m) {
    rows.push({ type: 'removed', leftNum: i + 1, rightNum: null, text: a[i] });
    i += 1;
  }
  while (j < n) {
    rows.push({ type: 'added', leftNum: null, rightNum: j + 1, text: b[j] });
    j += 1;
  }

  return rows;
}

export function TextDiffTool() {
  const [original, setOriginal] = useState(DIFF_ORIGINAL);
  const [modified, setModified] = useState(DIFF_MODIFIED);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);

  const rows = useMemo(
    () => computeLineDiff(original, modified, ignoreWhitespace),
    [original, modified, ignoreWhitespace]
  );

  const addedCount = rows.filter((r) => r.type === 'added').length;
  const removedCount = rows.filter((r) => r.type === 'removed').length;

  const unifiedPatch = useMemo(
    () =>
      rows
        .map((r) =>
          r.type === 'added' ? `+ ${r.text}` : r.type === 'removed' ? `- ${r.text}` : `  ${r.text}`
        )
        .join('\n'),
    [rows]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(e) => setIgnoreWhitespace(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600"
            />
            <span>Ignore leading/trailing whitespace</span>
          </label>
          <div className="flex items-center gap-2 font-mono tabular-nums">
            <span className="text-emerald-700 dark:text-emerald-400">+{addedCount} added</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-red-700 dark:text-red-400">-{removedCount} removed</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton value={unifiedPatch} label="Copy Unified Diff" />
          <button
            type="button"
            onClick={() => {
              setOriginal(DIFF_ORIGINAL);
              setModified(DIFF_MODIFIED);
            }}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="diff-original"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
          >
            Original Text
          </label>
          <textarea
            id="diff-original"
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            spellCheck={false}
            className="w-full min-h-[200px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-y"
          />
        </div>
        <div>
          <label
            htmlFor="diff-modified"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
          >
            Modified Text
          </label>
          <textarea
            id="diff-modified"
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            spellCheck={false}
            className="w-full min-h-[200px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-y"
          />
        </div>
      </div>

      {/* Diff Output Table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-600 dark:text-slate-400">
          Line Comparison Output
        </div>
        <div className="overflow-x-auto font-mono text-xs divide-y divide-slate-100 dark:divide-slate-800/70">
          {rows.map((row, index) => (
            <div
              key={index}
              className={`grid grid-cols-[44px_44px_24px_1fr] items-baseline ${
                row.type === 'added'
                  ? 'bg-emerald-50/80 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200'
                  : row.type === 'removed'
                    ? 'bg-red-50/80 dark:bg-red-950/35 text-red-900 dark:text-red-200'
                    : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="px-2 py-1.5 text-right tabular-nums text-slate-400 select-none border-r border-slate-200/70 dark:border-slate-800">
                {row.leftNum ?? ''}
              </span>
              <span className="px-2 py-1.5 text-right tabular-nums text-slate-400 select-none border-r border-slate-200/70 dark:border-slate-800">
                {row.rightNum ?? ''}
              </span>
              <span className="px-2 py-1.5 text-center font-semibold select-none">
                {row.type === 'added' ? '+' : row.type === 'removed' ? '−' : ' '}
              </span>
              <span className="px-2 py-1.5 whitespace-pre">{row.text || ' '}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
