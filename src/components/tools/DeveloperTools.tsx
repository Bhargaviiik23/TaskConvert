import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { CopyButton, DownloadButton, SegmentedControl } from '../ui/ToolPrimitives';

/* ============================================================================
 * 1. JSON FORMATTER & VALIDATOR
 * ========================================================================== */

const SAMPLE_JSON = `{
  "workspace": "Toolbench",
  "version": 2,
  "features": ["json-formatter", "regex-tester", "color-contrast"],
  "settings": {
    "clientSideOnly": true,
    "maxPayloadMB": 25,
    "theme": "system"
  },
  "maintainers": [
    { "name": "Elena Rostova", "role": "Design Systems" },
    { "name": "Marcus Vance", "role": "Frontend Core" }
  ]
}`;

function sortObjectKeys(val: unknown): unknown {
  if (Array.isArray(val)) {
    return val.map(sortObjectKeys);
  }
  if (val !== null && typeof val === 'object') {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(val as Record<string, unknown>).sort()) {
      sorted[key] = sortObjectKeys((val as Record<string, unknown>)[key]);
    }
    return sorted;
  }
  return val;
}

function measureJsonDepth(val: unknown, current = 0): number {
  if (val === null || typeof val !== 'object') return current;
  const children = Array.isArray(val) ? val : Object.values(val);
  if (children.length === 0) return current + 1;
  return Math.max(...children.map((c) => measureJsonDepth(c, current + 1)));
}

function countJsonKeys(val: unknown): number {
  if (val === null || typeof val !== 'object') return 0;
  if (Array.isArray(val)) {
    return val.reduce((acc, item) => acc + countJsonKeys(item), 0);
  }
  const entries = Object.entries(val);
  return entries.reduce((acc, [, v]) => acc + 1 + countJsonKeys(v), 0);
}

export function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<'2' | '4' | 'tab' | 'min'>('2');
  const [sortKeys, setSortKeys] = useState(false);

  const result = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      return { valid: true, output: '', error: null, keys: 0, depth: 0, bytes: 0 };
    }
    try {
      const parsed = JSON.parse(trimmed);
      const prepared = sortKeys ? sortObjectKeys(parsed) : parsed;
      const spacing =
        indent === 'min' ? 0 : indent === 'tab' ? '\t' : Number(indent);
      const output = JSON.stringify(prepared, null, spacing);
      return {
        valid: true,
        output,
        error: null,
        keys: countJsonKeys(parsed),
        depth: measureJsonDepth(parsed),
        bytes: new TextEncoder().encode(output).length,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid JSON syntax';
      return {
        valid: false,
        output: '',
        error: message,
        keys: 0,
        depth: 0,
        bytes: new TextEncoder().encode(trimmed).length,
      };
    }
  }, [input, indent, sortKeys]);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            ariaLabel="Indentation mode"
            value={indent}
            onChange={setIndent}
            options={[
              { value: '2', label: '2 Spaces' },
              { value: '4', label: '4 Spaces' },
              { value: 'tab', label: 'Tabs' },
              { value: 'min', label: 'Minify' },
            ]}
          />
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none px-2 py-1.5">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span className="whitespace-nowrap">Sort keys A–Z</span>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(SAMPLE_JSON)}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>
          <button
            type="button"
            onClick={() => setInput('')}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Status & tabular metrics strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          {!input.trim() ? (
            <span className="text-slate-500 dark:text-slate-400">
              Waiting for JSON input
            </span>
          ) : result.valid ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Valid JSON document</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-red-700 dark:text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Syntax Error: {result.error}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono tabular-nums text-slate-500 dark:text-slate-400">
          <span>{result.keys} keys</span>
          <span aria-hidden="true">·</span>
          <span>depth {result.depth}</span>
          <span aria-hidden="true">·</span>
          <span>{result.bytes.toLocaleString()} bytes</span>
        </div>
      </div>

      {/* Split Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="json-input"
              className="text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Raw Input
            </label>
            <span className="text-xs font-mono tabular-nums text-slate-400">
              {input.split('\n').length} lines
            </span>
          </div>
          <textarea
            id="json-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder="Paste raw or minified JSON here..."
            className="w-full min-h-[380px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 resize-y"
          />
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Formatted Output
            </span>
            <div className="flex items-center gap-2">
              <CopyButton value={result.output} disabled={!result.valid || !result.output} />
              <DownloadButton
                value={result.output}
                filename="formatted.json"
                mimeType="application/json"
                disabled={!result.valid || !result.output}
              />
            </div>
          </div>
          <pre className="w-full min-h-[380px] max-h-[560px] overflow-auto p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 whitespace-pre">
            {result.valid
              ? result.output || 'Formatted output will appear here.'
              : `Unable to format:\n\n${result.error}`}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. BASE64 & URL ENCODER
 * ========================================================================== */

function encodeBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBase64Utf8(b64: string): string {
  const normalized = b64.replace(/\s+/g, '');
  const binary = atob(normalized);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export function Base64UrlTool() {
  const [codec, setCodec] = useState<'base64' | 'url'>('base64');
  const [direction, setDirection] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState(
    'https://toolbench.app/docs?filter=developer&lang=en-US#quickstart'
  );

  const { output, error } = useMemo(() => {
    if (!input) return { output: '', error: null };
    try {
      if (codec === 'base64') {
        return {
          output:
            direction === 'encode'
              ? encodeBase64Utf8(input)
              : decodeBase64Utf8(input),
          error: null,
        };
      }
      return {
        output:
          direction === 'encode'
            ? encodeURIComponent(input)
            : decodeURIComponent(input),
        error: null,
      };
    } catch (err) {
      return {
        output: '',
        error:
          err instanceof Error
            ? err.message
            : 'Input cannot be decoded with the selected format.',
      };
    }
  }, [codec, direction, input]);

  const inputBytes = useMemo(() => new TextEncoder().encode(input).length, [input]);
  const outputBytes = useMemo(() => new TextEncoder().encode(output).length, [output]);

  const handleSwap = () => {
    if (!output || error) return;
    setInput(output);
    setDirection((prev) => (prev === 'encode' ? 'decode' : 'encode'));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            ariaLabel="Encoding standard"
            value={codec}
            onChange={setCodec}
            options={[
              { value: 'base64', label: 'Base64 (UTF-8)' },
              { value: 'url', label: 'URL Component' },
            ]}
          />
          <SegmentedControl
            ariaLabel="Conversion direction"
            value={direction}
            onChange={setDirection}
            options={[
              { value: 'encode', label: 'Encode' },
              { value: 'decode', label: 'Decode' },
            ]}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwap}
            disabled={!output || Boolean(error)}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Swap & Reverse</span>
          </button>
          <button
            type="button"
            onClick={() => setInput('')}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Decoding failed: {error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="codec-input"
              className="text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {direction === 'encode' ? 'Plain Text Input' : 'Encoded Input'}
            </label>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {inputBytes.toLocaleString()} bytes
            </span>
          </div>
          <textarea
            id="codec-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder="Enter text or encoded string..."
            className="w-full min-h-[300px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-y"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {direction === 'encode' ? 'Encoded Output' : 'Decoded Text'}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {outputBytes.toLocaleString()} bytes
              </span>
              <CopyButton value={output} disabled={!output} />
            </div>
          </div>
          <textarea
            readOnly
            value={output}
            aria-label="Encoded or decoded output"
            className="w-full min-h-[300px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 resize-y"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. REGULAR EXPRESSION TESTER
 * ========================================================================== */

const REGEX_PRESETS = [
  {
    label: 'Email',
    pattern: '([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})',
    flags: 'g',
    sample: 'Contact support@toolbench.app or engineering@acme-corp.io for API access.',
  },
  {
    label: 'Hex Color',
    pattern: '#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b',
    flags: 'g',
    sample: 'Primary #2563EB, Slate #0F172A, Short #fff, Invalid #GGGGGG.',
  },
  {
    label: 'ISO Date',
    pattern: '(\\d{4})-(\\d{2})-(\\d{2})',
    flags: 'g',
    sample: 'Release schedule: 2026-03-14 (beta), 2026-06-01 (GA), 2026-12-02 (LTS).',
  },
  {
    label: 'URL',
    pattern: 'https?:\\/\\/[\\w.-]+(?:\\/[\\w./?%&=-]*)?',
    flags: 'gi',
    sample: 'Visit https://toolbench.app/tools or http://localhost:3000/preview?mode=dark.',
  },
];

interface RegexMatchEntry {
  index: number;
  start: number;
  end: number;
  text: string;
  groups: string[];
}

export function RegexTesterTool() {
  const [pattern, setPattern] = useState(REGEX_PRESETS[0].pattern);
  const [flags, setFlags] = useState<string[]>(['g']);
  const [testText, setTestText] = useState(REGEX_PRESETS[0].sample);

  const toggleFlag = (f: string) => {
    setFlags((prev) =>
      prev.includes(f) ? prev.filter((item) => item !== f) : [...prev, f]
    );
  };

  const flagString = flags.join('');

  const { matches, error, segments } = useMemo(() => {
    if (!pattern) {
      return {
        matches: [] as RegexMatchEntry[],
        error: null as string | null,
        segments: [{ text: testText, highlighted: false }],
      };
    }

    try {
      const safeFlags = flagString.includes('g') ? flagString : `${flagString}g`;
      const regex = new RegExp(pattern, safeFlags);
      const found: RegexMatchEntry[] = [];
      let m: RegExpExecArray | null;
      let guard = 0;

      while ((m = regex.exec(testText)) !== null && guard < 500) {
        guard += 1;
        found.push({
          index: found.length + 1,
          start: m.index,
          end: m.index + m[0].length,
          text: m[0],
          groups: m.slice(1).map((g) => (g === undefined ? '' : g)),
        });
        if (!flagString.includes('g')) break;
        if (m[0].length === 0) regex.lastIndex += 1;
      }

      const segs: { text: string; highlighted: boolean }[] = [];
      let cursor = 0;
      for (const item of found) {
        if (item.start > cursor) {
          segs.push({ text: testText.slice(cursor, item.start), highlighted: false });
        }
        if (item.end > item.start) {
          segs.push({ text: testText.slice(item.start, item.end), highlighted: true });
        }
        cursor = Math.max(cursor, item.end);
      }
      if (cursor < testText.length) {
        segs.push({ text: testText.slice(cursor), highlighted: false });
      }

      return { matches: found, error: null, segments: segs };
    } catch (err) {
      return {
        matches: [] as RegexMatchEntry[],
        error: err instanceof Error ? err.message : 'Invalid regular expression',
        segments: [{ text: testText, highlighted: false }],
      };
    }
  }, [pattern, flagString, testText]);

  return (
    <div className="space-y-6">
      {/* Pattern input & flags */}
      <div className="space-y-3 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 min-h-[42px] focus-within:border-blue-600">
            <span className="font-mono text-sm text-slate-400 select-none">/</span>
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              spellCheck={false}
              aria-label="Regular expression pattern"
              placeholder="Enter regular expression..."
              className="flex-1 bg-transparent px-2 py-2 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
            />
            <span className="font-mono text-sm text-slate-400 select-none">
              /{flagString}
            </span>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70">
            {(['g', 'i', 'm', 's'] as const).map((flag) => {
              const active = flags.includes(flag);
              return (
                <button
                  key={flag}
                  type="button"
                  onClick={() => toggleFlag(flag)}
                  title={`Toggle /${flag} flag`}
                  className={`w-8 h-8 font-mono text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {flag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Presets:</span>
          {REGEX_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setPattern(preset.pattern);
                setFlags(preset.flags.split(''));
                setTestText(preset.sample);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Test text & Highlighted preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="regex-test-string"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
          >
            Test String
          </label>
          <textarea
            id="regex-test-string"
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            spellCheck={false}
            className="w-full min-h-[200px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-y"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Highlighted Matches
            </span>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {matches.length} {matches.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          <div className="w-full min-h-[200px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words">
            {segments.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-100 rounded-xs px-0.5 ring-1 ring-blue-300 dark:ring-blue-700"
                >
                  {seg.text}
                </mark>
              ) : (
                <React.Fragment key={idx}>{seg.text}</React.Fragment>
              )
            )}
          </div>
        </div>
      </div>

      {/* Structured Match Table */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Match Details
        </h3>
        {matches.length === 0 ? (
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-500 dark:text-slate-400">
            No matches found for the current expression and test string.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-4 font-medium w-16">#</th>
                  <th className="py-2.5 px-4 font-medium">Match</th>
                  <th className="py-2.5 px-4 font-medium">Capture Groups</th>
                  <th className="py-2.5 px-4 font-medium text-right w-28">Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono">
                {matches.map((m) => (
                  <tr
                    key={`${m.index}-${m.start}`}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-2.5 px-4 tabular-nums text-slate-400">{m.index}</td>
                    <td className="py-2.5 px-4 text-slate-900 dark:text-slate-100">
                      {m.text || '(empty)'}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                      {m.groups.length > 0
                        ? m.groups.map((g, i) => `$${i + 1}: ${g || '∅'}`).join('  ·  ')
                        : '—'}
                    </td>
                    <td className="py-2.5 px-4 text-right tabular-nums text-slate-500 dark:text-slate-400">
                      {m.start}–{m.end}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. JWT TOKEN INSPECTOR
 * ========================================================================== */

// Sample non-secret demo JWT (HS256 header + example claims payload)
const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfODQyOTFiIiwibmFtZSI6IkVsZW5hIFJvc3RvdmEiLCJyb2xlIjoiZGVzaWduX2VuZ2luZWVyIiwiaWF0IjoxNzcyMzQ1NjAwLCJleHAiOjE4OTM0NTYwMDB9.dGVzdF9zaWduYXR1cmVfb25seV9sb2NhbA';

function decodeBase64Url(segment: string): string {
  const padded = segment
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(segment.length / 4) * 4, '=');
  return decodeBase64Utf8(padded);
}

export function JwtInspectorTool() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const trimmed = token.trim();
    if (!trimmed) {
      return { valid: false, empty: true, error: null, header: null, payload: null, signature: '' };
    }
    const parts = trimmed.split('.');
    if (parts.length !== 3) {
      return {
        valid: false,
        empty: false,
        error: `Expected 3 dot-separated JWT segments, received ${parts.length}.`,
        header: null,
        payload: null,
        signature: '',
      };
    }

    try {
      const headerObj = JSON.parse(decodeBase64Url(parts[0])) as Record<string, unknown>;
      const payloadObj = JSON.parse(decodeBase64Url(parts[1])) as Record<string, unknown>;
      return {
        valid: true,
        empty: false,
        error: null,
        header: headerObj,
        payload: payloadObj,
        signature: parts[2],
      };
    } catch {
      return {
        valid: false,
        empty: false,
        error: 'Could not decode Base64URL header or payload JSON.',
        header: null,
        payload: null,
        signature: '',
      };
    }
  }, [token]);

  const expNumber =
    decoded.payload && typeof decoded.payload.exp === 'number'
      ? decoded.payload.exp
      : null;
  const iatNumber =
    decoded.payload && typeof decoded.payload.iat === 'number'
      ? decoded.payload.iat
      : null;
  const isExpired = expNumber !== null ? expNumber * 1000 < Date.now() : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Tokens are decoded exclusively in browser memory and never transmitted over the network.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setToken(SAMPLE_JWT)}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>
          <button
            type="button"
            onClick={() => setToken('')}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div>
        <label
          htmlFor="jwt-input"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
        >
          Encoded Token
        </label>
        <textarea
          id="jwt-input"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          spellCheck={false}
          placeholder="Paste a JWT (header.payload.signature)..."
          className="w-full min-h-[110px] p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 break-all"
        />
      </div>

      {decoded.error && (
        <div className="flex items-center gap-2 p-3.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{decoded.error}</span>
        </div>
      )}

      {decoded.valid && decoded.header && decoded.payload && (
        <>
          {/* Time claims summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 dark:border-slate-800 py-4 text-xs">
            <div>
              <span className="block text-slate-500 dark:text-slate-400 mb-1">Algorithm</span>
              <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                {String(decoded.header.alg || 'Unspecified')} · {String(decoded.header.typ || 'JWT')}
              </span>
            </div>
            <div>
              <span className="block text-slate-500 dark:text-slate-400 mb-1">Issued At (iat)</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {iatNumber ? new Date(iatNumber * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' UTC' : 'Not set'}
              </span>
            </div>
            <div>
              <span className="block text-slate-500 dark:text-slate-400 mb-1">Expiration (exp)</span>
              {expNumber ? (
                <span
                  className={`inline-flex items-center gap-1.5 font-mono tabular-nums font-medium ${
                    isExpired
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isExpired ? 'Expired' : 'Active'} ·{' '}
                    {new Date(expNumber * 1000).toISOString().slice(0, 10)}
                  </span>
                </span>
              ) : (
                <span className="font-mono text-slate-500">No expiry claim</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Header (JOSE)
                </span>
                <CopyButton value={JSON.stringify(decoded.header, null, 2)} />
              </div>
              <pre className="p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 overflow-auto">
                {JSON.stringify(decoded.header, null, 2)}
              </pre>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Payload Claims
                </span>
                <CopyButton value={JSON.stringify(decoded.payload, null, 2)} />
              </div>
              <pre className="p-4 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 overflow-auto">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
