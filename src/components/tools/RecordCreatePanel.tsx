import React from 'react';
import {
  Mic,
  Music,
  PanelLeftClose,
  Plus,
  Search,
  Sparkles,
  Type,
  Upload,
  Video,
} from 'lucide-react';

export type RecordCreateAction =
  | 'screen-camera'
  | 'camera'
  | 'screen'
  | 'audio'
  | 'tts';

interface RecordCreatePanelProps {
  onSelectAction: (action: RecordCreateAction) => void;
  onCollapse: () => void;
}

/**
 * Exact light-mode "Record & create" left drawer matching the user's reference
 * screenshot: 4 vibrant purple/magenta gradient Record cards + 1 vivid violet-blue
 * "Text to speech" Create card with crisp tilted geometric UI art.
 */
export function RecordCreatePanel({
  onSelectAction,
  onCollapse,
}: RecordCreatePanelProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 h-[52px] border-b border-[#EEF0F4] flex items-center justify-between shrink-0">
        <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
          Record &amp; create
        </h2>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse panel"
          title="Collapse panel"
          className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Cards */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-5">
        {/* Record Group */}
        <div className="space-y-2.5">
          <h3 className="text-[13px] font-bold text-[#111827]">Record</h3>

          {/* 1. Screen and camera */}
          <button
            type="button"
            onClick={() => onSelectAction('screen-camera')}
            className="group relative w-full h-[76px] rounded-[10px] overflow-hidden text-left p-3 flex items-end transition-transform duration-150 hover:scale-[1.015] active:scale-[0.99] cursor-pointer shadow-[0_2px_8px_rgba(147,26,230,0.18)]"
            style={{
              background:
                'linear-gradient(115deg, #AA00EB 0%, #9818E8 48%, #6D52F4 100%)',
            }}
          >
            {/* Tilted screen mockup */}
            <div className="pointer-events-none absolute -right-2 -top-2 w-[92px] h-[68px] rounded-md bg-white/18 border border-white/20 -rotate-12 backdrop-blur-[1px] p-1.5 flex flex-col justify-between">
              <div className="flex items-center justify-end gap-1">
                <span className="w-2 h-0.5 bg-white/60 rounded-full" />
                <span className="w-1.5 h-1.5 border border-white/60 rounded-[1px]" />
              </div>
            </div>
            {/* Mini webcam PiP portrait */}
            <div className="pointer-events-none absolute right-2 bottom-0 w-[44px] h-[44px] rounded-t-md bg-gradient-to-b from-[#CBD5E1] to-[#64748B] border-t border-x border-white/40 overflow-hidden shadow-md flex items-end justify-center">
              <svg viewBox="0 0 44 44" className="w-full h-full">
                <rect width="44" height="44" fill="#93A3B8" />
                <circle cx="22" cy="17" r="7.5" fill="#4A2C2A" />
                <circle cx="22" cy="18.5" r="6" fill="#C68662" />
                <path d="M15 17 C15 11 29 11 29 17 C28 13.5 16 13.5 15 17 Z" fill="#2A1B19" />
                <path d="M10 44 C10 31 34 31 34 44 Z" fill="#1E293B" />
                <path d="M18 32 L22 38 L26 32 Z" fill="#E2E8F0" />
              </svg>
            </div>
            <span className="relative z-10 text-[13px] font-semibold text-white tracking-[-0.01em] drop-shadow-xs">
              Screen and camera
            </span>
          </button>

          {/* 2. Camera */}
          <button
            type="button"
            onClick={() => onSelectAction('camera')}
            className="group relative w-full h-[76px] rounded-[10px] overflow-hidden text-left p-3 flex items-end transition-transform duration-150 hover:scale-[1.015] active:scale-[0.99] cursor-pointer shadow-[0_2px_8px_rgba(147,26,230,0.18)]"
            style={{
              background:
                'linear-gradient(115deg, #AD00EC 0%, #991AE9 55%, #754CEB 100%)',
            }}
          >
            {/* Tilted camera viewfinder plate */}
            <div className="pointer-events-none absolute right-6 -top-2 w-[78px] h-[68px] rounded-md bg-white/18 border border-white/20 -rotate-12" />
            {/* Crisp portrait silhouette on right */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-[68px] overflow-hidden">
              <svg viewBox="0 0 68 76" className="w-full h-full">
                <rect x="18" y="0" width="50" height="76" fill="#6E5A4F" fillOpacity="0.25" />
                <ellipse cx="48" cy="27" rx="13" ry="15" fill="#241816" />
                <ellipse cx="47" cy="29" rx="10.5" ry="12.5" fill="#A66545" />
                <path d="M43 32 Q47 36 52 32" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                <circle cx="43.5" cy="26" r="1.3" fill="#1F1614" />
                <circle cx="50.5" cy="26" r="1.3" fill="#1F1614" />
                <path d="M26 76 C28 52 64 50 68 76 Z" fill="#475569" />
                <path d="M37 52 L47 64 L56 52 Z" fill="#334155" />
              </svg>
            </div>
            <span className="relative z-10 text-[13px] font-semibold text-white tracking-[-0.01em] drop-shadow-xs">
              Camera
            </span>
          </button>

          {/* 3. Screen */}
          <button
            type="button"
            onClick={() => onSelectAction('screen')}
            className="group relative w-full h-[76px] rounded-[10px] overflow-hidden text-left p-3 flex items-end transition-transform duration-150 hover:scale-[1.015] active:scale-[0.99] cursor-pointer shadow-[0_2px_8px_rgba(147,26,230,0.18)]"
            style={{
              background:
                'linear-gradient(115deg, #AD00EC 0%, #981AE9 52%, #7D50EE 100%)',
            }}
          >
            {/* Tilted window frame */}
            <div className="pointer-events-none absolute -right-2 -top-2 w-[92px] h-[68px] rounded-md bg-white/18 border border-white/20 -rotate-12 p-1.5 flex justify-end items-start gap-1">
              <span className="w-2 h-0.5 bg-white/60 rounded-full mt-1" />
              <span className="w-1.5 h-1.5 border border-white/60 rounded-[1px] mt-0.5" />
            </div>
            {/* Crisp white cursor arrow */}
            <svg
              viewBox="0 0 28 28"
              className="pointer-events-none absolute right-5 bottom-1.5 w-7 h-7 drop-shadow-sm transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <path
                d="M6 4 L6 22 L11.5 17.2 L15 24.5 L18.2 23 L14.7 15.8 L21.5 15.8 Z"
                fill="#FFFFFF"
                stroke="#111827"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            <span className="relative z-10 text-[13px] font-semibold text-white tracking-[-0.01em] drop-shadow-xs">
              Screen
            </span>
          </button>

          {/* 4. Audio */}
          <button
            type="button"
            onClick={() => onSelectAction('audio')}
            className="group relative w-full h-[76px] rounded-[10px] overflow-hidden text-left p-3 flex items-end transition-transform duration-150 hover:scale-[1.015] active:scale-[0.99] cursor-pointer shadow-[0_2px_8px_rgba(147,26,230,0.18)]"
            style={{
              background:
                'linear-gradient(115deg, #AA00EA 0%, #921EE8 52%, #7252F2 100%)',
            }}
          >
            {/* Tilted floating audio waveform plate */}
            <div className="pointer-events-none absolute -right-2 -top-1 w-[94px] h-[72px] rounded-md bg-white/18 border border-white/20 -rotate-12 flex items-center justify-center gap-2 px-2">
              <Mic className="w-5 h-5 text-[#2E1065]/75 shrink-0" strokeWidth={1.8} />
              <div className="flex items-center gap-[2.5px] h-7">
                {[35, 72, 100, 56, 88, 42, 76, 30].map((h, idx) => (
                  <span
                    key={idx}
                    className="w-[2.5px] rounded-full bg-white/75"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <span className="relative z-10 text-[13px] font-semibold text-white tracking-[-0.01em] drop-shadow-xs">
              Audio
            </span>
          </button>
        </div>

        {/* Create Group */}
        <div className="space-y-2.5">
          <h3 className="text-[13px] font-bold text-[#111827]">Create</h3>

          {/* 5. Text to speech */}
          <button
            type="button"
            onClick={() => onSelectAction('tts')}
            className="group relative w-full h-[76px] rounded-[10px] overflow-hidden text-left p-3 flex items-end transition-transform duration-150 hover:scale-[1.015] active:scale-[0.99] cursor-pointer shadow-[0_2px_8px_rgba(79,46,242,0.2)]"
            style={{
              background:
                'linear-gradient(115deg, #5A0CE8 0%, #4E2FF2 52%, #3D73FB 100%)',
            }}
          >
            {/* Tilted TTS glyph & waveform plate */}
            <div className="pointer-events-none absolute -right-2 -top-1 w-[96px] h-[72px] rounded-md bg-white/18 border border-white/20 -rotate-12 flex items-center justify-center gap-2 px-2">
              <span className="font-serif text-[26px] leading-none font-medium text-[#1E1B4B]/80">
                T
              </span>
              <div className="flex items-center gap-[2.5px] h-7">
                {[30, 62, 92, 50, 82, 38, 66].map((h, idx) => (
                  <span
                    key={idx}
                    className="w-[2.5px] rounded-full bg-white/75"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <span className="relative z-10 text-[13px] font-semibold text-white tracking-[-0.01em] drop-shadow-xs">
              Text to speech
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Clean matching drawers for My media, Content library, Templates, and Text  */
/* -------------------------------------------------------------------------- */

export interface MediaAssetItem {
  id: string;
  name: string;
  duration: number;
  kind: 'video' | 'image' | 'audio';
  accent: string;
  secondary: string;
  subtitle: string;
  url?: string;
}

export function MyMediaDrawer({
  assets,
  onUpload,
  onAddClip,
  onCollapse,
}: {
  assets: MediaAssetItem[];
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddClip: (asset: MediaAssetItem) => void;
  onCollapse: () => void;
}) {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-4 h-[52px] border-b border-[#EEF0F4] flex items-center justify-between shrink-0">
        <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
          Your media
        </h2>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse panel"
          className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-3 border-b border-[#EEF0F4]">
        <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[13px] font-semibold transition-colors cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>Import media</span>
          <input
            type="file"
            accept="video/*,image/*,audio/*"
            onChange={onUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#374151]">Project files</span>
          <span className="text-[11px] font-mono tabular-nums text-[#6B7280]">
            {assets.length} items
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {assets.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onAddClip(item)}
              className="group text-left rounded-lg overflow-hidden border border-[#E5E7EB] hover:border-[#7C3AED] transition-colors bg-[#FAFAFB] cursor-pointer"
            >
              <div
                className="relative aspect-[16/10] w-full flex items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${item.secondary}, ${item.accent})`,
                }}
              >
                {item.kind === 'audio' ? (
                  <Music className="w-5 h-5 text-white/90" />
                ) : (
                  <Video className="w-5 h-5 text-white/80" />
                )}
                <span className="absolute right-1.5 bottom-1.5 px-1.5 py-0.5 rounded bg-black/65 text-[10px] font-mono tabular-nums text-white">
                  0:{String(Math.round(item.duration)).padStart(2, '0')}
                </span>
                <span className="absolute left-1.5 top-1.5 w-5 h-5 rounded-md bg-white/90 text-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-xs">
                  <Plus className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-2">
                <div className="text-[11.5px] font-medium text-[#111827] truncate">
                  {item.name}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContentLibraryDrawer({
  onAddStockVideo,
  onAddStockAudio,
  onCollapse,
}: {
  onAddStockVideo: (preset: { name: string; accent: string; secondary: string; duration: number }) => void;
  onAddStockAudio: (preset: { name: string; duration: number }) => void;
  onCollapse: () => void;
}) {
  const [query, setQuery] = React.useState('');

  const stockVisuals = [
    { name: 'Golden Horizon', accent: '#F59E0B', secondary: '#1E1B4B', duration: 8 },
    { name: 'Studio Portrait', accent: '#6366F1', secondary: '#0F172A', duration: 10 },
    { name: 'Coastal Mist', accent: '#0EA5E9', secondary: '#0C4A6E', duration: 9 },
    { name: 'Velvet Dusk', accent: '#A855F7', secondary: '#2E1065', duration: 7 },
  ].filter((v) => v.name.toLowerCase().includes(query.toLowerCase()));

  const stockAudio = [
    { name: 'Warm Lo-Fi Pulse', duration: 24 },
    { name: 'Ambient Cinema Bed', duration: 30 },
    { name: 'Upbeat Creator Groove', duration: 18 },
  ].filter((a) => a.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-4 pt-3.5 pb-3 border-b border-[#EEF0F4] space-y-3 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
            Content library
          </h2>
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse panel"
            className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search visuals & audio"
            className="w-full pl-9 pr-3 py-1.5 text-[13px] rounded-lg border border-[#D1D5DB] focus:border-[#7C3AED] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        <div className="space-y-2.5">
          <h3 className="text-[13px] font-bold text-[#111827]">Stock visuals</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {stockVisuals.map((v) => (
              <button
                key={v.name}
                type="button"
                onClick={() => onAddStockVideo(v)}
                className="group text-left rounded-lg overflow-hidden border border-[#E5E7EB] hover:border-[#7C3AED] cursor-pointer"
              >
                <div
                  className="aspect-[16/10] relative flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${v.secondary}, ${v.accent})` }}
                >
                  <Sparkles className="w-4 h-4 text-white/80" />
                  <span className="absolute right-1.5 bottom-1.5 w-5 h-5 rounded-md bg-white/90 text-[#7C3AED] opacity-0 group-hover:opacity-100 flex items-center justify-center">
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="px-2 py-1.5 text-[11.5px] font-medium text-[#111827] truncate">
                  {v.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-[13px] font-bold text-[#111827]">Music &amp; SFX</h3>
          {stockAudio.map((a) => (
            <button
              key={a.name}
              type="button"
              onClick={() => onAddStockAudio(a)}
              className="w-full p-2.5 rounded-lg border border-[#E5E7EB] hover:border-[#7C3AED] hover:bg-[#FAF5FF] flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-md bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center shrink-0">
                  <Music className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-[#111827] truncate">
                    {a.name}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-[#6B7280]">
                    0:{a.duration}
                  </div>
                </div>
              </div>
              <Plus className="w-4 h-4 text-[#7C3AED] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TemplatesDrawer({
  onApplyTemplate,
  onCollapse,
}: {
  onApplyTemplate: (preset: 'youtube' | 'reel' | 'square' | 'reaction') => void;
  onCollapse: () => void;
}) {
  const templates = [
    {
      id: 'reaction' as const,
      title: 'Portrait in Widescreen (16:9)',
      desc: 'Centered vertical clip with cinematic black frame',
      grad: 'linear-gradient(135deg, #111827, #4C1D95)',
    },
    {
      id: 'youtube' as const,
      title: 'YouTube Storyboard (16:9)',
      desc: 'Widescreen intro, talking head, and callout title',
      grad: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
    },
    {
      id: 'reel' as const,
      title: 'Vertical Reel / Short (9:16)',
      desc: 'Full-bleed portrait layout with bold captions',
      grad: 'linear-gradient(135deg, #9333EA, #EC4899)',
    },
    {
      id: 'square' as const,
      title: 'Square Feed Cut (1:1)',
      desc: 'Compact social feed framing with title banner',
      grad: 'linear-gradient(135deg, #0F766E, #14B8A6)',
    },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-4 h-[52px] border-b border-[#EEF0F4] flex items-center justify-between shrink-0">
        <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
          Templates
        </h2>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse panel"
          className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {templates.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onApplyTemplate(t.id)}
            className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#7C3AED] overflow-hidden text-left transition-all hover:shadow-xs cursor-pointer"
          >
            <div className="h-16 w-full" style={{ background: t.grad }} />
            <div className="p-3 bg-white">
              <div className="text-[12.5px] font-semibold text-[#111827]">{t.title}</div>
              <div className="text-[11px] text-[#6B7280] mt-0.5">{t.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function TextDrawer({
  onAddText,
  onCollapse,
}: {
  onAddText: (preset: { text: string; fontSize: number; color: string; yPos: number }) => void;
  onCollapse: () => void;
}) {
  const styles = [
    { label: 'Plain text', text: 'Your title here', fontSize: 52, color: '#FFFFFF', yPos: 50 },
    { label: 'Lower third', text: 'Scene 01 — Reaction Cut', fontSize: 34, color: '#FFFFFF', yPos: 82 },
    { label: 'Bold headline', text: 'WAIT FOR IT', fontSize: 64, color: '#FDE047', yPos: 24 },
    { label: 'Minimal subtitle', text: 'Subscribe for part 2', fontSize: 30, color: '#E2E8F0', yPos: 86 },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-4 h-[52px] border-b border-[#EEF0F4] flex items-center justify-between shrink-0">
        <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
          Text
        </h2>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse panel"
          className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        <h3 className="text-[13px] font-bold text-[#111827]">Titles</h3>
        {styles.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onAddText(s)}
            className="w-full p-3.5 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Type className="w-4 h-4 text-[#A78BFA] shrink-0" />
              <span className="text-[13px] font-semibold truncate">{s.label}</span>
            </div>
            <Plus className="w-4 h-4 text-white/75 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
