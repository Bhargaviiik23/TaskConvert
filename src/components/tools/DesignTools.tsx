import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Plus,
  Trash2,
  XCircle,
} from 'lucide-react';
import { CopyButton, SegmentedControl } from '../ui/ToolPrimitives';

/* ============================================================================
 * 5. COLOR CONVERTER & WCAG CONTRAST CHECKER
 * ========================================================================== */

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleaned = hex.replace('#', '').trim();
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned[0] + cleaned[0], 16),
      g: parseInt(cleaned[1] + cleaned[1], 16),
      b: parseInt(cleaned[2] + cleaned[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned.slice(0, 2), 16),
      g: parseInt(cleaned.slice(2, 4), 16),
      b: parseInt(cleaned.slice(4, 6), 16),
    };
  }
  return null;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function relativeLuminance(r: number, g: number, b: number): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(
  c1: { r: number; g: number; b: number },
  c2: { r: number; g: number; b: number }
): number {
  const l1 = relativeLuminance(c1.r, c1.g, c1.b);
  const l2 = relativeLuminance(c2.r, c2.g, c2.b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const COLOR_PAIRS = [
  { label: 'Cobalt on White', fg: '#2563EB', bg: '#FFFFFF' },
  { label: 'Slate Ink on Paper', fg: '#0F172A', bg: '#F8FAFC' },
  { label: 'Ice on Deep Slate', fg: '#E2E8F0', bg: '#0F172A' },
  { label: 'Forest on Mist', fg: '#14532D', bg: '#F0FDF4' },
];

export function ColorContrastTool() {
  const [fg, setFg] = useState('#0F172A');
  const [bg, setBg] = useState('#F8FAFC');

  const fgRgb = useMemo(() => hexToRgb(fg) ?? { r: 15, g: 23, b: 42 }, [fg]);
  const bgRgb = useMemo(() => hexToRgb(bg) ?? { r: 248, g: 250, b: 252 }, [bg]);

  const fgHsl = useMemo(() => rgbToHsl(fgRgb.r, fgRgb.g, fgRgb.b), [fgRgb]);
  const bgHsl = useMemo(() => rgbToHsl(bgRgb.r, bgRgb.g, bgRgb.b), [bgRgb]);

  const ratio = useMemo(() => contrastRatio(fgRgb, bgRgb), [fgRgb, bgRgb]);

  const checks = [
    { label: 'WCAG AA Normal Text', min: 4.5, pass: ratio >= 4.5 },
    { label: 'WCAG AA Large Text', min: 3.0, pass: ratio >= 3.0 },
    { label: 'WCAG AAA Normal Text', min: 7.0, pass: ratio >= 7.0 },
    { label: 'WCAG AAA Large Text', min: 4.5, pass: ratio >= 4.5 },
  ];

  const fgHexNormalized = fg.startsWith('#') ? fg.toUpperCase() : `#${fg.toUpperCase()}`;
  const bgHexNormalized = bg.startsWith('#') ? bg.toUpperCase() : `#${bg.toUpperCase()}`;
  const fgRgbStr = `rgb(${fgRgb.r}, ${fgRgb.g}, ${fgRgb.b})`;
  const fgHslStr = `hsl(${fgHsl.h}, ${fgHsl.s}%, ${fgHsl.l}%)`;
  const bgRgbStr = `rgb(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b})`;
  const bgHslStr = `hsl(${bgHsl.h}, ${bgHsl.s}%, ${bgHsl.l}%)`;

  return (
    <div className="space-y-6">
      {/* Presets & Swap */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Pairings:</span>
          {COLOR_PAIRS.map((pair) => (
            <button
              key={pair.label}
              type="button"
              onClick={() => {
                setFg(pair.fg);
                setBg(pair.bg);
              }}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span
                className="w-3 h-3 rounded-xs border border-slate-300 dark:border-slate-600"
                style={{ backgroundColor: pair.fg }}
              />
              <span>{pair.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setFg(bg);
            setBg(fg);
          }}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Swap Colors</span>
        </button>
      </div>

      {/* Color Pickers + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 space-y-5">
          {/* Foreground */}
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="fg-hex"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Foreground (Text)
              </label>
              <CopyButton value={fgHexNormalized} label="Copy HEX" variant="ghost" />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Pick foreground color"
                value={hexToRgb(fg) ? fgHexNormalized.slice(0, 7) : '#0F172A'}
                onChange={(e) => setFg(e.target.value.toUpperCase())}
                className="w-11 h-10 rounded-md border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent"
              />
              <input
                id="fg-hex"
                type="text"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="flex-1 px-3 py-2 font-mono text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span>{fgRgbStr}</span>
              <span>{fgHslStr}</span>
            </div>
          </div>

          {/* Background */}
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="bg-hex"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Background (Surface)
              </label>
              <CopyButton value={bgHexNormalized} label="Copy HEX" variant="ghost" />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Pick background color"
                value={hexToRgb(bg) ? bgHexNormalized.slice(0, 7) : '#F8FAFC'}
                onChange={(e) => setBg(e.target.value.toUpperCase())}
                className="w-11 h-10 rounded-md border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent"
              />
              <input
                id="bg-hex"
                type="text"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="flex-1 px-3 py-2 font-mono text-sm rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span>{bgRgbStr}</span>
              <span>{bgHslStr}</span>
            </div>
          </div>
        </div>

        {/* Contrast Preview Stage */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
          <div
            className="flex-1 p-8 flex flex-col justify-between gap-6 transition-colors duration-150"
            style={{ backgroundColor: bgRgbStr, color: fgRgbStr }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium opacity-80">Live Typography Sample</span>
              <span className="font-mono tabular-nums text-3xl font-bold tracking-tight">
                {ratio.toFixed(2)} : 1
              </span>
            </div>

            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl font-bold tracking-tight">
                Legibility begins with calibrated luminance contrast.
              </h3>
              <p className="text-sm leading-relaxed opacity-90">
                Normal body text at 14–16px requires at least a 4.5:1 ratio for WCAG AA compliance,
                while bold display headlines at 18.6px or larger require at least 3.0:1.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            {checks.map((c) => (
              <div key={c.label} className="p-3.5 text-xs space-y-1">
                <div className="text-slate-500 dark:text-slate-400">{c.label}</div>
                <div
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    c.pass
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {c.pass ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{c.pass ? 'Pass' : 'Fail'}</span>
                  <span className="font-mono tabular-nums text-slate-400">({c.min}:1)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. CSS SHADOW & SURFACE STUDIO
 * ========================================================================== */

const SHADOW_PRESETS = [
  { label: 'Crisp Hairline', x: 0, y: 1, blur: 2, spread: 0, opacity: 8, radius: 8, inset: false },
  { label: 'Soft Ambient', x: 0, y: 12, blur: 32, spread: -4, opacity: 12, radius: 14, inset: false },
  { label: 'Elevated Sheet', x: 0, y: 20, blur: 48, spread: -12, opacity: 20, radius: 16, inset: false },
  { label: 'Recessed Well', x: 0, y: 2, blur: 8, spread: 0, opacity: 14, radius: 10, inset: true },
];

export function CssShadowTool() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(12);
  const [blur, setBlur] = useState(32);
  const [spread, setSpread] = useState(-4);
  const [opacity, setOpacity] = useState(14);
  const [radius, setRadius] = useState(12);
  const [inset, setInset] = useState(false);
  const [stageTheme, setStageTheme] = useState<'light' | 'dark'>('light');

  const shadowValue = `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px rgba(15, 23, 42, ${(
    opacity / 100
  ).toFixed(2)})`;

  const cssSnippet = `border-radius: ${radius}px;\nbox-shadow: ${shadowValue};`;

  const sliders = [
    { label: 'Horizontal Offset (X)', value: x, set: setX, min: -48, max: 48, unit: 'px' },
    { label: 'Vertical Offset (Y)', value: y, set: setY, min: -48, max: 64, unit: 'px' },
    { label: 'Blur Radius', value: blur, set: setBlur, min: 0, max: 96, unit: 'px' },
    { label: 'Spread Radius', value: spread, set: setSpread, min: -32, max: 32, unit: 'px' },
    { label: 'Shadow Opacity', value: opacity, set: setOpacity, min: 0, max: 60, unit: '%' },
    { label: 'Border Radius', value: radius, set: setRadius, min: 0, max: 40, unit: 'px' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Presets:</span>
          {SHADOW_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setX(p.x);
                setY(p.y);
                setBlur(p.blur);
                setSpread(p.spread);
                setOpacity(p.opacity);
                setRadius(p.radius);
                setInset(p.inset);
              }}
              className="px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        <SegmentedControl
          ariaLabel="Preview canvas tone"
          value={stageTheme}
          onChange={setStageTheme}
          options={[
            { value: 'light', label: 'Light Canvas' },
            { value: 'dark', label: 'Dark Canvas' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Controls */}
        <div className="lg:col-span-5 p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          {sliders.map((s) => (
            <div key={s.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {s.label}
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {s.value}
                  {s.unit}
                </span>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                value={s.value}
                onChange={(e) => s.set(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          ))}

          <label className="inline-flex items-center gap-2 pt-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={inset}
              onChange={(e) => setInset(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600"
            />
            <span>Inset shadow</span>
          </label>
        </div>

        {/* Live Stage + CSS Output */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div
            className={`flex-1 min-h-[280px] rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center p-10 transition-colors ${
              stageTheme === 'light' ? 'bg-slate-100' : 'bg-slate-900'
            }`}
          >
            <div
              className={`w-64 h-40 flex flex-col justify-between p-5 border transition-all duration-150 ${
                stageTheme === 'light'
                  ? 'bg-white border-slate-200/80 text-slate-900'
                  : 'bg-slate-800 border-slate-700/80 text-slate-100'
              }`}
              style={{
                borderRadius: `${radius}px`,
                boxShadow: shadowValue,
              }}
            >
              <span className="text-xs font-medium opacity-60">Surface Preview</span>
              <div>
                <div className="text-sm font-semibold">Elevation Card</div>
                <div className="text-xs font-mono tabular-nums opacity-65 mt-0.5">
                  r={radius}px · blur={blur}px
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Generated CSS
              </span>
              <CopyButton value={cssSnippet} label="Copy CSS" />
            </div>
            <pre className="font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto">
              {cssSnippet}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. CSS GRADIENT BUILDER
 * ========================================================================== */

interface GradientStop {
  id: string;
  color: string;
  position: number;
}

const GRADIENT_PRESETS: { label: string; type: 'linear' | 'radial'; angle: number; stops: GradientStop[] }[] = [
  {
    label: 'Cobalt Horizon',
    type: 'linear',
    angle: 135,
    stops: [
      { id: 'a', color: '#0F172A', position: 0 },
      { id: 'b', color: '#1E3A8A', position: 52 },
      { id: 'c', color: '#2563EB', position: 100 },
    ],
  },
  {
    label: 'Architectural Mist',
    type: 'linear',
    angle: 120,
    stops: [
      { id: 'a', color: '#F8FAFC', position: 0 },
      { id: 'b', color: '#E2E8F0', position: 55 },
      { id: 'c', color: '#CBD5E1', position: 100 },
    ],
  },
  {
    label: 'Nordic Pine',
    type: 'linear',
    angle: 145,
    stops: [
      { id: 'a', color: '#064E3B', position: 0 },
      { id: 'b', color: '#0F766E', position: 100 },
    ],
  },
  {
    label: 'Spotlight Radial',
    type: 'radial',
    angle: 0,
    stops: [
      { id: 'a', color: '#3B82F6', position: 0 },
      { id: 'b', color: '#1E293B', position: 70 },
      { id: 'c', color: '#0F172A', position: 100 },
    ],
  },
];

export function GradientBuilderTool() {
  const [type, setType] = useState<'linear' | 'radial'>('linear');
  const [angle, setAngle] = useState(135);
  const [stops, setStops] = useState<GradientStop[]>(GRADIENT_PRESETS[0].stops);

  const sortedStops = useMemo(
    () => [...stops].sort((a, b) => a.position - b.position),
    [stops]
  );

  const stopString = sortedStops.map((s) => `${s.color} ${s.position}%`).join(', ');
  const backgroundValue =
    type === 'linear'
      ? `linear-gradient(${angle}deg, ${stopString})`
      : `radial-gradient(circle at center, ${stopString})`;

  const cssOutput = `background: ${backgroundValue};`;

  const updateStop = (id: string, patch: Partial<GradientStop>) => {
    setStops((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const addStop = () => {
    if (stops.length >= 5) return;
    setStops((prev) => [
      ...prev,
      { id: String(Date.now()), color: '#60A5FA', position: 50 },
    ]);
  };

  const removeStop = (id: string) => {
    if (stops.length <= 2) return;
    setStops((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <SegmentedControl
          ariaLabel="Gradient geometry"
          value={type}
          onChange={setType}
          options={[
            { value: 'linear', label: 'Linear Gradient' },
            { value: 'radial', label: 'Radial Gradient' },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Presets:</span>
          {GRADIENT_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setType(preset.type);
                setAngle(preset.angle);
                setStops(preset.stops.map((s, idx) => ({ ...s, id: `${preset.label}-${idx}` })));
              }}
              className="px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Preview Banner */}
      <div
        className="w-full h-56 rounded-lg border border-slate-200 dark:border-slate-800 transition-all duration-150"
        style={{ background: backgroundValue }}
        aria-label="Live CSS gradient preview"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          {type === 'linear' && (
            <div className="space-y-1.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">Angle</span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {angle}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Color Stops ({stops.length}/5)
              </span>
              <button
                type="button"
                onClick={addStop}
                disabled={stops.length >= 5}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Stop</span>
              </button>
            </div>

            <div className="space-y-3">
              {stops.map((stop, idx) => (
                <div
                  key={stop.id}
                  className="flex flex-wrap sm:flex-nowrap items-center gap-3"
                >
                  <input
                    type="color"
                    aria-label={`Color stop ${idx + 1}`}
                    value={stop.color}
                    onChange={(e) => updateStop(stop.id, { color: e.target.value.toUpperCase() })}
                    className="w-9 h-9 rounded-md border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent shrink-0"
                  />
                  <input
                    type="text"
                    value={stop.color}
                    onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                    className="w-24 px-2.5 py-1.5 font-mono text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={stop.position}
                    onChange={(e) => updateStop(stop.id, { position: Number(e.target.value) })}
                    className="flex-1 min-w-[100px] cursor-pointer"
                  />
                  <span className="w-10 text-right font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                    {stop.position}%
                  </span>
                  <button
                    type="button"
                    onClick={() => removeStop(stop.id)}
                    disabled={stops.length <= 2}
                    aria-label="Remove stop"
                    className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                CSS Declaration
              </span>
              <CopyButton value={cssOutput} label="Copy CSS" variant="primary" />
            </div>
            <pre className="font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words">
              {cssOutput}
            </pre>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Stops are automatically sorted by percentage position in the generated CSS rule.
          </p>
        </div>
      </div>
    </div>
  );
}
