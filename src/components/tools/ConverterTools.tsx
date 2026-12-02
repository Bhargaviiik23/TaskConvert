import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pause, Play, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CopyButton, SegmentedControl } from '../ui/ToolPrimitives';

/* ============================================================================
 * 11. CRYPTOGRAPHIC PASSWORD & PASSPHRASE GENERATOR
 * ========================================================================== */

const WORD_LIST = [
  'amber', 'anchor', 'arch', 'atlas', 'birch', 'breeze', 'canyon', 'cedar',
  'cipher', 'cobalt', 'compass', 'coral', 'crest', 'delta', 'draft', 'ember',
  'fjord', 'flint', 'frost', 'glacier', 'granite', 'harbor', 'horizon', 'index',
  'ivory', 'jasper', 'kelvin', 'lantern', 'lattice', 'linen', 'lumen', 'maple',
  'meadow', 'metric', 'mineral', 'nebula', 'nickel', 'north', 'obsidian', 'orbit',
  'pebble', 'pillar', 'plaza', 'prism', 'quartz', 'radius', 'ridge', 'river',
  'saffron', 'signal', 'slate', 'solstice', 'spruce', 'summit', 'timber', 'topaz',
  'vector', 'velvet', 'verge', 'willow', 'zenith', 'zephyr',
];

function secureRandomInt(max: number): number {
  const arr = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let val = 0;
  do {
    crypto.getRandomValues(arr);
    val = arr[0];
  } while (val >= limit);
  return val % max;
}

export function PasswordGeneratorTool() {
  const [mode, setMode] = useState<'password' | 'passphrase'>('password');
  const [length, setLength] = useState(20);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(true);

  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [capitalizeWords, setCapitalizeWords] = useState(true);
  const [appendNumber, setAppendNumber] = useState(true);

  const generateOne = useCallback(() => {
    if (mode === 'passphrase') {
      const picked: string[] = [];
      for (let i = 0; i < wordCount; i += 1) {
        const w = WORD_LIST[secureRandomInt(WORD_LIST.length)];
        picked.push(capitalizeWords ? w[0].toUpperCase() + w.slice(1) : w);
      }
      const joined = picked.join(separator);
      return appendNumber ? `${joined}${separator}${secureRandomInt(900) + 100}` : joined;
    }

    let upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let lower = 'abcdefghijklmnopqrstuvwxyz';
    let digits = '0123456789';
    const symbols = '!@#$%^&*()-_=+[]{}';

    if (excludeAmbiguous) {
      upper = upper.replace(/[IO]/g, '');
      lower = lower.replace(/[lo]/g, '');
      digits = digits.replace(/[01]/g, '');
    }

    let charset = '';
    if (includeUpper) charset += upper;
    if (includeLower) charset += lower;
    if (includeNumbers) charset += digits;
    if (includeSymbols) charset += symbols;
    if (!charset) charset = lower + digits;

    let result = '';
    for (let i = 0; i < length; i += 1) {
      result += charset[secureRandomInt(charset.length)];
    }
    return result;
  }, [
    mode,
    length,
    includeUpper,
    includeLower,
    includeNumbers,
    includeSymbols,
    excludeAmbiguous,
    wordCount,
    separator,
    capitalizeWords,
    appendNumber,
  ]);

  const [batch, setBatch] = useState<string[]>(() =>
    Array.from({ length: 5 }, () => generateOne())
  );

  const regenerate = useCallback(() => {
    setBatch(Array.from({ length: 5 }, () => generateOne()));
  }, [generateOne]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const entropyBits = useMemo(() => {
    if (mode === 'passphrase') {
      const base = Math.log2(WORD_LIST.length) * wordCount;
      return base + (appendNumber ? Math.log2(900) : 0);
    }
    let pool = 0;
    if (includeUpper) pool += excludeAmbiguous ? 24 : 26;
    if (includeLower) pool += excludeAmbiguous ? 24 : 26;
    if (includeNumbers) pool += excludeAmbiguous ? 8 : 10;
    if (includeSymbols) pool += 18;
    if (pool === 0) pool = 32;
    return Math.log2(pool) * length;
  }, [
    mode,
    length,
    includeUpper,
    includeLower,
    includeNumbers,
    includeSymbols,
    excludeAmbiguous,
    wordCount,
    appendNumber,
  ]);

  const strength =
    entropyBits >= 80
      ? { label: 'Very Strong', color: 'text-emerald-700 dark:text-emerald-400', strong: true }
      : entropyBits >= 55
        ? { label: 'Strong', color: 'text-blue-700 dark:text-blue-400', strong: true }
        : { label: 'Moderate', color: 'text-amber-700 dark:text-amber-400', strong: false };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <SegmentedControl
          ariaLabel="Generator mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'password', label: 'Random Characters' },
            { value: 'passphrase', label: 'Memorable Passphrase' },
          ]}
        />

        <button
          type="button"
          onClick={regenerate}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 text-xs font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Generate New Set</span>
        </button>
      </div>

      {/* Primary Result */}
      <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className={`inline-flex items-center gap-1.5 text-xs font-medium ${strength.color}`}>
            {strength.strong ? (
              <ShieldCheck className="w-4 h-4 shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 shrink-0" />
            )}
            <span>{strength.label}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {entropyBits.toFixed(1)} bits entropy
            </span>
          </div>
          <CopyButton value={batch[0] ?? ''} label="Copy Password" variant="primary" />
        </div>

        <div className="p-4 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-lg sm:text-xl tracking-wide text-slate-900 dark:text-slate-100 break-all select-all">
          {batch[0]}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Options */}
        <div className="lg:col-span-6 p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          {mode === 'password' ? (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Length</span>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-medium">
                    {length} characters
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={64}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { label: 'Uppercase (A–Z)', checked: includeUpper, set: setIncludeUpper },
                  { label: 'Lowercase (a–z)', checked: includeLower, set: setIncludeLower },
                  { label: 'Digits (0–9)', checked: includeNumbers, set: setIncludeNumbers },
                  { label: 'Symbols (!@#$…)', checked: includeSymbols, set: setIncludeSymbols },
                  {
                    label: 'Exclude ambiguous (I, l, 1, O, 0)',
                    checked: excludeAmbiguous,
                    set: setExcludeAmbiguous,
                  },
                ].map((opt) => (
                  <label
                    key={opt.label}
                    className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={opt.checked}
                      onChange={(e) => opt.set(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Word Count</span>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-medium">
                    {wordCount} words
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={8}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-600 dark:text-slate-400">Separator:</span>
                  {['-', '.', '_', ' '].map((sep) => (
                    <button
                      key={sep}
                      type="button"
                      onClick={() => setSeparator(sep)}
                      className={`w-8 h-8 font-mono rounded-md border transition-colors cursor-pointer ${
                        separator === sep
                          ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {sep === ' ' ? '␣' : sep}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-5 text-xs">
                <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={capitalizeWords}
                    onChange={(e) => setCapitalizeWords(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600"
                  />
                  <span>Capitalize words</span>
                </label>
                <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={appendNumber}
                    onChange={(e) => setAppendNumber(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600"
                  />
                  <span>Append 3-digit number</span>
                </label>
              </div>
            </>
          )}
        </div>

        {/* Batch Candidates */}
        <div className="lg:col-span-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-600 dark:text-slate-400">
            Additional Candidates
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {batch.slice(1).map((item, i) => (
              <div
                key={`${item}-${i}`}
                className="flex items-center justify-between gap-3 px-4 py-2.5"
              >
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200 truncate">
                  {item}
                </span>
                <CopyButton value={item} variant="ghost" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 12. UNIX EPOCH & DEVELOPER UNIT CONVERTER
 * ========================================================================== */

export function UnitTimestampTool() {
  const [tab, setTab] = useState<'epoch' | 'css' | 'bytes'>('epoch');

  // Epoch state
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [ticking, setTicking] = useState(true);
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));

  // CSS PX <-> REM state
  const [rootPx, setRootPx] = useState(16);
  const [pxValue, setPxValue] = useState('24');

  // Data Storage state
  const [dataValue, setDataValue] = useState('1.5');
  const [dataUnit, setDataUnit] = useState<'B' | 'KB' | 'MB' | 'GB' | 'TB'>('GB');

  useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(() => {
      setNowSec(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [ticking]);

  const parsedEpoch = useMemo(() => {
    const num = Number(epochInput.trim());
    if (!epochInput.trim() || Number.isNaN(num)) return null;
    const ms = Math.abs(num) > 1e11 ? num : num * 1000;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return null;
    return {
      seconds: Math.floor(ms / 1000),
      milliseconds: Math.floor(ms),
      iso: d.toISOString(),
      utc: d.toUTCString(),
      local: d.toLocaleString(),
    };
  }, [epochInput]);

  const pxNum = Number(pxValue) || 0;
  const remNum = rootPx > 0 ? pxNum / rootPx : 0;

  const byteConversions = useMemo(() => {
    const raw = Number(dataValue);
    if (Number.isNaN(raw)) return null;
    const powers: Record<typeof dataUnit, number> = {
      B: 0,
      KB: 1,
      MB: 2,
      GB: 3,
      TB: 4,
    };
    const bytes = raw * Math.pow(1024, powers[dataUnit]);
    return {
      B: bytes,
      KB: bytes / 1024,
      MB: bytes / Math.pow(1024, 2),
      GB: bytes / Math.pow(1024, 3),
      TB: bytes / Math.pow(1024, 4),
    };
  }, [dataValue, dataUnit]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <SegmentedControl
          ariaLabel="Converter mode"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'epoch', label: 'Unix Timestamp' },
            { value: 'css', label: 'CSS PX / REM' },
            { value: 'bytes', label: 'Data Storage' },
          ]}
        />
      </div>

      {tab === 'epoch' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
                Current Unix Epoch (seconds)
              </span>
              <span className="font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {nowSec}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTicking((prev) => !prev)}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ticking ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{ticking ? 'Pause' : 'Resume'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEpochInput(String(nowSec))}
                className="min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Use Now
              </button>
              <CopyButton value={String(nowSec)} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-3">
              <label
                htmlFor="epoch-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Enter Unix Timestamp (seconds or ms)
              </label>
              <input
                id="epoch-input"
                type="text"
                value={epochInput}
                onChange={(e) => setEpochInput(e.target.value)}
                className="w-full px-3.5 py-2.5 font-mono tabular-nums text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Values above 100,000,000,000 are automatically treated as milliseconds.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              {parsedEpoch ? (
                <table className="w-full text-xs text-left border-collapse">
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {[
                      { label: 'ISO 8601', value: parsedEpoch.iso },
                      { label: 'UTC String', value: parsedEpoch.utc },
                      { label: 'Local Time', value: parsedEpoch.local },
                      { label: 'Epoch Seconds', value: String(parsedEpoch.seconds) },
                      { label: 'Epoch Milliseconds', value: String(parsedEpoch.milliseconds) },
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="py-3 px-4 font-medium text-slate-500 dark:text-slate-400 w-40">
                          {row.label}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {row.value}
                        </td>
                        <td className="py-2 px-3 text-right w-20">
                          <CopyButton value={row.value} variant="ghost" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-6 text-xs text-slate-500 dark:text-slate-400">
                  Enter a valid numeric Unix timestamp to inspect formatted dates.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'css' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div>
              <label
                htmlFor="root-px"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Root Font Size (px)
              </label>
              <input
                id="root-px"
                type="number"
                min={8}
                max={32}
                value={rootPx}
                onChange={(e) => setRootPx(Number(e.target.value) || 16)}
                className="w-full px-3.5 py-2 font-mono tabular-nums text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="px-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Pixels (px)
              </label>
              <input
                id="px-input"
                type="number"
                value={pxValue}
                onChange={(e) => setPxValue(e.target.value)}
                className="w-full px-3.5 py-2 font-mono tabular-nums text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">Result</span>
                <span className="font-mono tabular-nums text-xl font-semibold text-blue-600 dark:text-blue-400">
                  {Number(remNum.toFixed(4))}rem
                </span>
              </div>
              <CopyButton value={`${Number(remNum.toFixed(4))}rem`} label="Copy REM" variant="primary" />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-600 dark:text-slate-400">
              Type Scale Reference (Base {rootPx}px)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs tabular-nums">
              {[12, 14, 16, 18, 20, 24, 32, 48].map((px) => (
                <button
                  key={px}
                  type="button"
                  onClick={() => setPxValue(String(px))}
                  className="p-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  <div className="text-slate-900 dark:text-slate-100 font-medium">{px}px</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                    {Number((px / rootPx).toFixed(4))}rem
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'bytes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <label
              htmlFor="byte-value"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Amount (Binary IEC 1024)
            </label>
            <div className="flex gap-2">
              <input
                id="byte-value"
                type="number"
                value={dataValue}
                onChange={(e) => setDataValue(e.target.value)}
                className="flex-1 px-3.5 py-2 font-mono tabular-nums text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
              <select
                aria-label="Data unit"
                value={dataUnit}
                onChange={(e) => setDataUnit(e.target.value as typeof dataUnit)}
                className="px-3 py-2 font-mono text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              >
                {(['B', 'KB', 'MB', 'GB', 'TB'] as const).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            {byteConversions && (
              <table className="w-full text-xs text-left border-collapse">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(Object.entries(byteConversions) as [string, number][]).map(([unit, val]) => {
                    const formatted =
                      val >= 1000
                        ? val.toLocaleString(undefined, { maximumFractionDigits: 2 })
                        : Number(val.toPrecision(6)).toString();
                    return (
                      <tr key={unit}>
                        <td className="py-3 px-4 font-medium text-slate-500 dark:text-slate-400 w-24">
                          {unit}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {formatted} {unit}
                        </td>
                        <td className="py-2 px-3 text-right w-20">
                          <CopyButton value={`${formatted} ${unit}`} variant="ghost" />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
