import React, { useState } from 'react';
import {
  AlignJustify,
  Ban,
  ChevronRight,
  FlipHorizontal2,
  Layers,
  MoreHorizontal,
  Move,
  Pipette,
  Plus,
  RotateCw,
} from 'lucide-react';

export interface ActiveShapeState {
  id: string;
  shapeId: string;
  name: string;
  start: number;
  duration: number;
  fillMode: 'solid' | 'gradient';
  fillColor: string; // 'none' or hex
  fillGradient: [string, string];
  fillOpacity: number;
  strokeStyle: 'none' | 'thin' | 'medium' | 'thick';
  strokeMode: 'solid' | 'gradient';
  strokeColor: string;
  strokeOpacity: number;
  cornerRadius: number;
  rotation: number;
  scale: number;
  flipX: boolean;
  flipY: boolean;
  offsetX: number;
  offsetY: number;
  animation: 'none' | 'fade' | 'pop' | 'spin' | 'float';
  effect: 'none' | 'shadow' | 'glow' | 'blur';
}

const FILL_SWATCHES = [
  'none',
  '#FFFFFF',
  '#FF0000',
  '#FF8A00',
  '#FAFF00',
  '#9EF01A',
  '#5CE1E6',
  '#F178E6',
  '#6C00FF',
  '#000000',
  '#B91C1C',
  '#EA580C',
  '#FACC15',
  '#4CAF50',
  '#1D74F5',
  '#A200FF',
  '#00126B',
];

const STROKE_SWATCHES = [
  '#FFFFFF',
  '#FF0000',
  '#FF8A00',
  '#FAFF00',
  '#9EF01A',
  '#5CE1E6',
  '#F178E6',
  '#6C00FF',
  '#000000',
  '#B91C1C',
  '#EA580C',
  '#FACC15',
  '#4CAF50',
  '#1D74F5',
  '#A200FF',
  '#00126B',
];

const GRADIENT_PRESETS: [string, string][] = [
  ['#FAFF00', '#FF8A00'],
  ['#5CE1E6', '#6C00FF'],
  ['#F178E6', '#6C00FF'],
  ['#9EF01A', '#1D74F5'],
  ['#FF0000', '#FACC15'],
  ['#1D74F5', '#00126B'],
  ['#F43F5E', '#FB923C'],
  ['#FFFFFF', '#94A3B8'],
];

interface ShapeFloatingToolbarProps {
  shape: ActiveShapeState;
  onChange: (patch: Partial<ActiveShapeState>) => void;
  onOpenMoreOptions: () => void;
}

export function ShapeFloatingToolbar({
  shape,
  onChange,
  onOpenMoreOptions,
}: ShapeFloatingToolbarProps) {
  const [openMenu, setOpenMenu] = useState<'fill' | 'stroke' | 'more' | null>(null);
  const [subMenu, setSubMenu] = useState<'position' | 'flip' | null>(null);

  const toggleMenu = (menu: 'fill' | 'stroke' | 'more') => {
    setSubMenu(null);
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const swatchPreviewStyle: React.CSSProperties =
    shape.fillMode === 'gradient'
      ? {
          background: `linear-gradient(135deg, ${shape.fillGradient[0]}, ${shape.fillGradient[1]})`,
        }
      : shape.fillColor === 'none'
        ? { backgroundColor: '#FFFFFF' }
        : { backgroundColor: shape.fillColor };

  return (
    <div className="relative z-40">
      {/* Exact 3-Button Floating Pill Toolbar (Screenshots 1, 4, 5, 6) */}
      <div className="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_3px_14px_rgba(15,23,42,0.1)]">
        {/* 1. Fill Color Circle Button */}
        <button
          type="button"
          onClick={() => toggleMenu('fill')}
          title="Fill color"
          aria-label="Shape fill color"
          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
            openMenu === 'fill' ? 'bg-[#F3F4F6]' : 'hover:bg-[#F3F4F6]'
          }`}
        >
          <span
            className="w-[18px] h-[18px] rounded-full border border-[#CBD5E1] block relative overflow-hidden"
            style={swatchPreviewStyle}
          >
            {shape.fillColor === 'none' && shape.fillMode === 'solid' && (
              <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#EF4444] to-transparent h-[2px] top-1/2 -rotate-45" />
            )}
          </span>
        </button>

        {/* 2. Border / Stroke Lines Button */}
        <button
          type="button"
          onClick={() => toggleMenu('stroke')}
          title="Border & outline"
          aria-label="Shape outline"
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-[#1F2328] transition-colors cursor-pointer ${
            openMenu === 'stroke' ? 'bg-[#F3F4F6]' : 'hover:bg-[#F3F4F6]'
          }`}
        >
          <AlignJustify className="w-4 h-4" />
        </button>

        {/* 3. More (...) Menu Button */}
        <button
          type="button"
          onClick={() => toggleMenu('more')}
          title="Transform & options"
          aria-label="More shape options"
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-[#1F2328] transition-colors cursor-pointer ${
            openMenu === 'more' ? 'bg-[#F3F4F6]' : 'hover:bg-[#F3F4F6]'
          }`}
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* ==================================================================== */}
      {/* POPOVER 1: FILL COLOR PICKER (Exact match to Screenshot 4)           */}
      {/* ==================================================================== */}
      {openMenu === 'fill' && (
        <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-[256px] rounded-xl bg-white border border-[#E5E7EB] shadow-[0_14px_38px_rgba(15,23,42,0.16)] p-3.5 space-y-3">
          {/* Caret pointer */}
          <div className="absolute -top-1.5 left-[44%] w-3 h-3 bg-white border-l border-t border-[#E5E7EB] rotate-45" />

          {/* Solid / Gradient Tabs */}
          <div className="flex items-center gap-4 border-b border-[#EEF0F4] pb-2 text-[12.5px]">
            <button
              type="button"
              onClick={() => onChange({ fillMode: 'solid' })}
              className={`pb-1 -mb-[9px] font-semibold transition-colors cursor-pointer ${
                shape.fillMode === 'solid'
                  ? 'text-[#111827] border-b-2 border-[#7C3AED]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Solid
            </button>
            <button
              type="button"
              onClick={() => onChange({ fillMode: 'gradient' })}
              className={`pb-1 -mb-[9px] font-semibold transition-colors cursor-pointer ${
                shape.fillMode === 'gradient'
                  ? 'text-[#111827] border-b-2 border-[#7C3AED]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Gradient
            </button>
          </div>

          {shape.fillMode === 'solid' ? (
            <div className="grid grid-cols-8 gap-1.5">
              {FILL_SWATCHES.map((col) => {
                const active = shape.fillColor.toUpperCase() === col.toUpperCase();
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => onChange({ fillColor: col, fillMode: 'solid' })}
                    title={col === 'none' ? 'Transparent' : col}
                    className={`w-[23px] h-[23px] rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
                      active
                        ? 'ring-2 ring-[#7C3AED] ring-offset-1'
                        : 'border border-[#CBD5E1]'
                    }`}
                    style={
                      col === 'none'
                        ? { backgroundColor: '#FFFFFF' }
                        : { backgroundColor: col }
                    }
                  >
                    {col === 'none' && <Ban className="w-3.5 h-3.5 text-[#374151]" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {GRADIENT_PRESETS.map((pair, idx) => {
                const active =
                  shape.fillGradient[0] === pair[0] && shape.fillGradient[1] === pair[1];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onChange({ fillGradient: pair, fillMode: 'gradient' })}
                    className={`h-8 rounded-lg border cursor-pointer ${
                      active ? 'ring-2 ring-[#7C3AED] ring-offset-1 border-[#7C3AED]' : 'border-[#E5E7EB]'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Bottom Hex + Opacity + Eyedropper + Custom Rainbow Plus */}
          <div className="pt-2 border-t border-[#EEF0F4] flex items-center gap-1.5">
            <span
              className="w-5 h-5 rounded-full border border-[#CBD5E1] shrink-0"
              style={swatchPreviewStyle}
            />
            <input
              type="text"
              aria-label="Fill hex color"
              value={shape.fillColor === 'none' ? '#NONE' : shape.fillColor.toUpperCase()}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) {
                  onChange({ fillColor: v, fillMode: 'solid' });
                }
              }}
              className="w-[74px] px-1.5 py-1 text-[11.5px] font-mono bg-[#F3F4F6] rounded-md text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
            />
            <div className="flex items-center bg-[#F3F4F6] rounded-md px-1.5 py-1 text-[11px] font-mono tabular-nums text-[#111827]">
              <input
                type="number"
                min={0}
                max={100}
                value={shape.fillOpacity}
                onChange={(e) =>
                  onChange({
                    fillOpacity: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                  })
                }
                className="w-8 bg-transparent focus:outline-none text-right"
              />
              <span>%</span>
            </div>
            <button
              type="button"
              onClick={() => onChange({ fillColor: '#5CE1E6', fillMode: 'solid' })}
              title="Sample cyan"
              className="p-1 rounded hover:bg-[#F3F4F6] text-[#4B5563] cursor-pointer"
            >
              <Pipette className="w-3.5 h-3.5" />
            </button>
            <label
              title="Custom color"
              className="w-6 h-6 rounded-full p-[2px] flex items-center justify-center cursor-pointer shrink-0"
              style={{
                background:
                  'conic-gradient(#EF4444, #F59E0B, #22C55E, #3B82F6, #A855F7, #EF4444)',
              }}
            >
              <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#111827]">
                <Plus className="w-3 h-3" />
              </span>
              <input
                type="color"
                value={shape.fillColor.startsWith('#') && shape.fillColor.length === 7 ? shape.fillColor : '#FAFF00'}
                onChange={(e) => onChange({ fillColor: e.target.value.toUpperCase(), fillMode: 'solid' })}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* POPOVER 2: STROKE / BORDER STYLE PICKER (Exact match to Screenshot 5)*/}
      {/* ==================================================================== */}
      {openMenu === 'stroke' && (
        <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-[262px] rounded-xl bg-white border border-[#E5E7EB] shadow-[0_14px_38px_rgba(15,23,42,0.16)] p-3.5 space-y-3">
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-[#E5E7EB] rotate-45" />

          {/* 4 Stroke Style Selector Boxes (None, Thin, Medium, Thick) */}
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'none', label: 'No outline' },
                { id: 'thin', label: 'Thin outline' },
                { id: 'medium', label: 'Medium outline' },
                { id: 'thick', label: 'Thick outline' },
              ] as const
            ).map((opt) => {
              const active = shape.strokeStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ strokeStyle: opt.id })}
                  title={opt.label}
                  className={`h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E5E7EB] border-[#CBD5E1] text-[#111827]'
                      : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {opt.id === 'none' ? (
                    <Ban className="w-4 h-4" />
                  ) : (
                    <span
                      className="font-bold text-[13px]"
                      style={
                        opt.id === 'thin'
                          ? { color: '#111827' }
                          : opt.id === 'medium'
                            ? { color: '#FFFFFF', WebkitTextStroke: '1px #111827' }
                            : { color: '#FFFFFF', WebkitTextStroke: '1.6px #111827' }
                      }
                    >
                      T
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Solid / Gradient Tabs */}
          <div className="flex items-center gap-4 border-b border-[#EEF0F4] pb-2 text-[12.5px]">
            <button
              type="button"
              onClick={() => onChange({ strokeMode: 'solid' })}
              className={`pb-1 -mb-[9px] font-semibold cursor-pointer ${
                shape.strokeMode === 'solid'
                  ? 'text-[#111827] border-b-2 border-[#7C3AED]'
                  : 'text-[#6B7280]'
              }`}
            >
              Solid
            </button>
            <button
              type="button"
              onClick={() => onChange({ strokeMode: 'gradient' })}
              className={`pb-1 -mb-[9px] font-semibold cursor-pointer ${
                shape.strokeMode === 'gradient'
                  ? 'text-[#111827] border-b-2 border-[#7C3AED]'
                  : 'text-[#6B7280]'
              }`}
            >
              Gradient
            </button>
          </div>

          {/* 2x8 Stroke Color Swatches */}
          <div className="grid grid-cols-8 gap-1.5">
            {STROKE_SWATCHES.map((col) => {
              const active = shape.strokeColor.toUpperCase() === col.toUpperCase();
              return (
                <button
                  key={col}
                  type="button"
                  onClick={() =>
                    onChange({
                      strokeColor: col,
                      strokeStyle: shape.strokeStyle === 'none' ? 'medium' : shape.strokeStyle,
                    })
                  }
                  className={`w-[23px] h-[23px] rounded-full transition-transform hover:scale-110 cursor-pointer ${
                    active ? 'ring-2 ring-[#7C3AED] ring-offset-1' : 'border border-[#CBD5E1]'
                  }`}
                  style={{ backgroundColor: col }}
                />
              );
            })}
          </div>

          {/* Bottom Hex + Opacity Row */}
          <div className="pt-2 border-t border-[#EEF0F4] flex items-center gap-1.5">
            <span
              className="w-5 h-5 rounded-full border border-[#CBD5E1] shrink-0"
              style={{ backgroundColor: shape.strokeColor }}
            />
            <input
              type="text"
              aria-label="Border hex color"
              value={shape.strokeColor.toUpperCase()}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) onChange({ strokeColor: v });
              }}
              className="w-[74px] px-1.5 py-1 text-[11.5px] font-mono bg-[#F3F4F6] rounded-md text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
            />
            <div className="flex items-center bg-[#F3F4F6] rounded-md px-1.5 py-1 text-[11px] font-mono tabular-nums text-[#111827]">
              <input
                type="number"
                min={0}
                max={100}
                value={shape.strokeOpacity}
                onChange={(e) =>
                  onChange({
                    strokeOpacity: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                  })
                }
                className="w-8 bg-transparent focus:outline-none text-right"
              />
              <span>%</span>
            </div>
            <button
              type="button"
              onClick={() => onChange({ strokeColor: '#FFFFFF', strokeStyle: 'medium' })}
              title="Reset border to white"
              className="p-1 rounded hover:bg-[#F3F4F6] text-[#4B5563] cursor-pointer"
            >
              <Pipette className="w-3.5 h-3.5" />
            </button>
            <label
              title="Custom stroke color"
              className="w-6 h-6 rounded-full p-[2px] flex items-center justify-center cursor-pointer shrink-0"
              style={{
                background:
                  'conic-gradient(#EF4444, #F59E0B, #22C55E, #3B82F6, #A855F7, #EF4444)',
              }}
            >
              <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#111827]">
                <Plus className="w-3 h-3" />
              </span>
              <input
                type="color"
                value={shape.strokeColor.length === 7 ? shape.strokeColor : '#FFFFFF'}
                onChange={(e) =>
                  onChange({
                    strokeColor: e.target.value.toUpperCase(),
                    strokeStyle: shape.strokeStyle === 'none' ? 'medium' : shape.strokeStyle,
                  })
                }
                className="sr-only"
              />
            </label>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* POPOVER 3: MORE (...) CONTEXT MENU (Exact match to Screenshot 6)     */}
      {/* ==================================================================== */}
      {openMenu === 'more' && (
        <div className="absolute right-[-72px] top-[calc(100%+8px)] w-[186px] rounded-xl bg-white border border-[#E5E7EB] shadow-[0_14px_38px_rgba(15,23,42,0.16)] py-1.5 text-[13px] text-[#1F2328]">
          {/* Order (muted when single shape) */}
          <div className="px-3 py-2 flex items-center justify-between text-[#9CA3AF] cursor-not-allowed">
            <span className="inline-flex items-center gap-2.5">
              <Layers className="w-4 h-4" />
              <span>Order</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>

          {/* Position submenu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSubMenu((s) => (s === 'position' ? null : 'position'))}
              className="w-full px-3 py-2 flex items-center justify-between hover:bg-[#F3F4F6] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                <Move className="w-4 h-4 text-[#374151]" />
                <span>Position</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
            </button>

            {subMenu === 'position' && (
              <div className="absolute left-[calc(100%+6px)] top-0 w-36 rounded-xl bg-white border border-[#E5E7EB] shadow-lg p-1 text-[12.5px]">
                {[
                  { label: 'Center', x: 0, y: 0 },
                  { label: 'Top left', x: -24, y: -14 },
                  { label: 'Top right', x: 24, y: -14 },
                  { label: 'Bottom left', x: -24, y: 14 },
                  { label: 'Bottom right', x: 24, y: 14 },
                ].map((pos) => (
                  <button
                    key={pos.label}
                    type="button"
                    onClick={() => {
                      onChange({ offsetX: pos.x, offsetY: pos.y });
                      setOpenMenu(null);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg text-left hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Rotate by 90° */}
          <button
            type="button"
            onClick={() => {
              onChange({ rotation: (shape.rotation + 90) % 360 });
              setOpenMenu(null);
            }}
            className="w-full px-3 py-2 flex items-center gap-2.5 hover:bg-[#F3F4F6] cursor-pointer"
          >
            <RotateCw className="w-4 h-4 text-[#374151]" />
            <span>Rotate by 90°</span>
          </button>

          {/* Flip submenu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSubMenu((s) => (s === 'flip' ? null : 'flip'))}
              className="w-full px-3 py-2 flex items-center justify-between hover:bg-[#F3F4F6] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                <FlipHorizontal2 className="w-4 h-4 text-[#374151]" />
                <span>Flip</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
            </button>

            {subMenu === 'flip' && (
              <div className="absolute left-[calc(100%+6px)] top-0 w-36 rounded-xl bg-white border border-[#E5E7EB] shadow-lg p-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    onChange({ flipX: !shape.flipX });
                    setOpenMenu(null);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg text-left hover:bg-[#F3F4F6] cursor-pointer"
                >
                  Flip horizontal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChange({ flipY: !shape.flipY });
                    setOpenMenu(null);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg text-left hover:bg-[#F3F4F6] cursor-pointer"
                >
                  Flip vertical
                </button>
              </div>
            )}
          </div>

          <div className="my-1 border-t border-[#EEF0F4]" />

          {/* More options */}
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              onOpenMoreOptions();
            }}
            className="w-full px-3 py-2 flex items-center gap-2.5 hover:bg-[#F3F4F6] cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4 text-[#374151]" />
            <span>More options</span>
          </button>
        </div>
      )}
    </div>
  );
}
