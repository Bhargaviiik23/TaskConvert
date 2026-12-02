import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  HelpCircle,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  RotateCw,
  Search,
  X,
} from 'lucide-react';
import {
  TRANSITION_GROUPS,
  TRANSITIONS,
  type TransitionDef,
  type TransitionId,
} from './videoTransitions';

/**
 * Scenic dusk-mountain & misty-lake mini preview matching the user's reference
 * thumbnails with crisp visual masks per transition type.
 */
function TransitionThumbnail({ def }: { def: TransitionDef }) {
  const id = def.id;

  const renderArrowBadge = () => {
    if (!def.arrow) return null;
    const iconClass = 'w-3.5 h-3.5 text-white';
    let glyph: React.ReactNode = null;
    if (def.arrow === 'down') glyph = <ArrowDown className={iconClass} />;
    if (def.arrow === 'up') glyph = <ArrowUp className={iconClass} />;
    if (def.arrow === 'left') glyph = <ArrowLeft className={iconClass} />;
    if (def.arrow === 'right') glyph = <ArrowRight className={iconClass} />;
    if (def.arrow === 'diag') glyph = <ArrowDownRight className={iconClass} />;
    if (def.arrow === 'spin') glyph = <RotateCw className={iconClass} />;
    if (def.arrow === 'zoom-in') glyph = <Minimize2 className={iconClass} />;
    if (def.arrow === 'zoom-out') glyph = <Maximize2 className={iconClass} />;

    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-7 h-7 rounded-full bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center">
          {glyph}
        </div>
      </div>
    );
  };

  // Scenic mountain dusk SVG (Scene A: twilight violet sky + dark fjord mountains)
  const SceneDusk = () => (
    <svg viewBox="0 0 160 90" className="w-full h-full block" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`dusk-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B3B84" />
          <stop offset="52%" stopColor="#9E82C4" />
          <stop offset="100%" stopColor="#E6CBE4" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill={`url(#dusk-${id})`} />
      <path d="M0 64 L34 38 L66 56 L104 34 L138 48 L160 36 L160 90 L0 90 Z" fill="#2A325C" />
      <path d="M0 72 L42 54 L84 68 L128 50 L160 62 L160 90 L0 90 Z" fill="#121B3A" />
      <rect y="74" width="160" height="16" fill="#0B132B" fillOpacity="0.6" />
    </svg>
  );

  // Scenic blue misty fjord SVG (Scene B: cool misty sky + ocean-blue mountain range)
  const SceneMist = () => (
    <svg viewBox="0 0 160 90" className="w-full h-full block" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`mist-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D6DDF4" />
          <stop offset="48%" stopColor="#8AAAD9" />
          <stop offset="100%" stopColor="#2664A8" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill={`url(#mist-${id})`} />
      <path d="M0 54 L28 40 L74 52 L116 32 L160 46 L160 90 L0 90 Z" fill="#3B6DA8" fillOpacity="0.82" />
      <path d="M0 68 L52 56 L102 68 L160 52 L160 90 L0 90 Z" fill="#1E4E8C" />
    </svg>
  );

  return (
    <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden bg-[#0F172A] select-none border border-slate-200/80">
      {/* Base Scene A */}
      <div className="absolute inset-0">
        <SceneDusk />
      </div>

      {/* Transition-Specific Scene B Visual Effect */}
      {id === 'cross-fade' && (
        <div className="absolute inset-0 opacity-55">
          <SceneMist />
        </div>
      )}

      {id === 'cross-blur' && (
        <div className="absolute inset-0 blur-[2.5px] scale-105 opacity-75">
          <SceneDusk />
        </div>
      )}

      {id === 'burn' && (
        <div className="absolute inset-0 bg-gradient-to-b from-pink-200/85 via-rose-200/45 to-transparent" />
      )}

      {id === 'fade-black' && (
        <div className="absolute inset-0 bg-slate-950/45" />
      )}

      {id === 'fade-white' && (
        <div className="absolute inset-0 bg-white/55" />
      )}

      {id === 'horizontal-bands' && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(160,196,242,0.55) 0px, rgba(160,196,242,0.55) 3px, transparent 3px, transparent 6px)',
          }}
        />
      )}

      {id === 'tiles' && (
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-3">
          {[1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0].map((v, i) => (
            <div
              key={i}
              className={v ? 'bg-sky-300/35 backdrop-blur-[0.5px]' : 'bg-indigo-900/15'}
            />
          ))}
        </div>
      )}

      {id === 'hard-wipe-down' && (
        <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden">
          <div className="w-full h-[200%] -translate-y-1/2">
            <SceneMist />
          </div>
        </div>
      )}

      {id === 'hard-wipe-up' && (
        <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden">
          <div className="w-full h-[200%]">
            <SceneMist />
          </div>
        </div>
      )}

      {id === 'hard-wipe-left' && (
        <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
          <div className="w-[200%] h-full">
            <SceneMist />
          </div>
        </div>
      )}

      {id === 'hard-wipe-right' && (
        <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
          <div className="w-[200%] h-full -translate-x-1/2">
            <SceneMist />
          </div>
        </div>
      )}

      {id === 'soft-wipe-down' && (
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 25%, transparent 78%)',
            maskImage: 'linear-gradient(to bottom, black 25%, transparent 78%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'soft-wipe-up' && (
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to top, black 25%, transparent 78%)',
            maskImage: 'linear-gradient(to top, black 25%, transparent 78%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'soft-wipe-left' && (
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to left, black 25%, transparent 75%)',
            maskImage: 'linear-gradient(to left, black 25%, transparent 75%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'soft-wipe-right' && (
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, black 25%, transparent 75%)',
            maskImage: 'linear-gradient(to right, black 25%, transparent 75%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'diagonal-soft-wipe' && (
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage: 'linear-gradient(135deg, transparent 28%, black 76%)',
            maskImage: 'linear-gradient(135deg, transparent 28%, black 76%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'blinds' && (
        <div className="absolute inset-0 flex justify-evenly">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-[10%] h-full bg-sky-200/75 border-x border-sky-400/40" />
          ))}
        </div>
      )}

      {id === 'barn-doors-vertical' && (
        <>
          <div className="absolute inset-y-0 left-0 w-[26%] overflow-hidden">
            <div className="w-[380%] h-full">
              <SceneMist />
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 w-[26%] overflow-hidden">
            <div className="w-[380%] h-full -translate-x-2/3">
              <SceneMist />
            </div>
          </div>
        </>
      )}

      {id === 'barn-doors-horizontal' && (
        <>
          <div className="absolute inset-x-0 top-0 h-[28%] overflow-hidden">
            <div className="w-full h-[350%]">
              <SceneMist />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[28%] overflow-hidden">
            <div className="w-full h-[350%] -translate-y-2/3">
              <SceneMist />
            </div>
          </div>
        </>
      )}

      {id === 'circular-wipe' && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'circle(34% at 50% 50%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'close' && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(30% 0%, 62% 0%, 74% 100%, 42% 100%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'diamond-horizontal' && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 50% 50%, 100% 100%, 0% 100%, 50% 50%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'diamond-vertical' && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%, 100% 100%, 50% 50%, 100% 0%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'thirds' && (
        <>
          <div className="absolute left-0 top-0 bottom-0 w-1/3 overflow-hidden">
            <div className="w-[300%] h-full">
              <SceneMist />
            </div>
          </div>
          <div className="absolute right-0 top-0 h-1/3 w-1/3 bg-sky-200/75" />
        </>
      )}

      {id === 'bloom' && (
        <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-100/80 to-sky-400/50" />
      )}

      {id === 'collage' && (
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-px bg-slate-900/40">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="relative overflow-hidden">
              {i % 2 === 0 ? <SceneMist /> : <SceneDusk />}
            </div>
          ))}
        </div>
      )}

      {id === 'spin' && (
        <div className="absolute inset-0 rotate-6 scale-110 opacity-85">
          <SceneDusk />
        </div>
      )}

      {id === 'zoom-in' && (
        <div className="absolute inset-0 scale-125">
          <SceneDusk />
        </div>
      )}

      {id === 'zoom-out' && (
        <div className="absolute inset-0">
          <SceneMist />
        </div>
      )}

      {id === 'push-down' && (
        <div className="absolute inset-x-0 bottom-0 h-[26%] border-t border-white/50 overflow-hidden">
          <SceneMist />
        </div>
      )}

      {id === 'push-up' && (
        <div className="absolute inset-x-0 bottom-0 h-[72%] border-t border-white/50 overflow-hidden">
          <SceneMist />
        </div>
      )}

      {id === 'push-left' && (
        <div className="absolute inset-y-0 right-0 w-[38%] border-l border-white/50 overflow-hidden">
          <SceneMist />
        </div>
      )}

      {id === 'push-right' && (
        <div className="absolute inset-y-0 left-0 w-[38%] border-r border-white/50 overflow-hidden">
          <SceneMist />
        </div>
      )}

      {id === 'beams' && (
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 50%, rgba(214,221,244,0.85) 0deg 15deg, transparent 15deg 30deg)',
          }}
        />
      )}

      {id === 'heart' && (
        <svg viewBox="0 0 160 90" className="absolute inset-0 w-full h-full">
          <path
            d="M80 74 C44 50 40 20 62 18 C72 17 77 24 80 30 C83 24 88 17 98 18 C120 20 116 50 80 74 Z"
            fill="#6CA6DF"
            fillOpacity="0.88"
            stroke="#E0E7FF"
            strokeWidth="1.5"
          />
        </svg>
      )}

      {id === 'ink' && (
        <svg viewBox="0 0 160 90" className="absolute inset-0 w-full h-full">
          <circle cx="58" cy="70" r="22" fill="#2563A8" fillOpacity="0.72" />
          <circle cx="88" cy="62" r="18" fill="#3B82C4" fillOpacity="0.65" />
          <circle cx="105" cy="76" r="16" fill="#1D4ED8" fillOpacity="0.6" />
        </svg>
      )}

      {id === 'liquid-streaks' && (
        <svg viewBox="0 0 160 90" className="absolute inset-0 w-full h-full">
          <path d="M-10 35 L75 -5 L88 10 L4 52 Z" fill="#93C5FD" fillOpacity="0.75" />
          <path d="M25 65 L140 8 L154 24 L38 82 Z" fill="#60A5FA" fillOpacity="0.72" />
          <path d="M72 88 L168 38 L178 54 L84 102 Z" fill="#3B82F6" fillOpacity="0.7" />
        </svg>
      )}

      {id === 'glitch-reveal' && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(22% 0%, 72% 0%, 66% 35%, 78% 35%, 64% 68%, 34% 68%, 42% 38%, 26% 38%)',
          }}
        >
          <SceneMist />
        </div>
      )}

      {id === 'morph-glitch' && (
        <div className="absolute inset-0 opacity-40 skew-x-3 scale-105">
          <SceneMist />
        </div>
      )}

      {id === 'pixelate' && (
        <div className="absolute inset-0 grid grid-cols-10 grid-rows-6">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              style={{
                backgroundColor:
                  i < 20
                    ? `rgba(176, 174, 214, ${0.45 + (i % 4) * 0.1})`
                    : i < 40
                      ? `rgba(92, 134, 186, ${0.5 + (i % 3) * 0.12})`
                      : `rgba(30, 58, 108, ${0.6 + (i % 4) * 0.08})`,
              }}
            />
          ))}
        </div>
      )}

      {id === 'cube' && (
        <div className="absolute inset-0 bg-black flex items-center justify-center px-2 py-1.5 gap-px">
          <div className="w-1/2 h-full overflow-hidden origin-right -skew-y-3">
            <SceneDusk />
          </div>
          <div className="w-1/2 h-full overflow-hidden origin-left skew-y-3">
            <SceneMist />
          </div>
        </div>
      )}

      {id === 'exchange' && (
        <div className="absolute inset-0 bg-black flex items-center justify-between px-1 py-2 gap-2">
          <div className="w-[46%] h-full overflow-hidden">
            <SceneDusk />
          </div>
          <div className="w-[46%] h-full overflow-hidden">
            <SceneMist />
          </div>
        </div>
      )}

      {id === 'page-turn' && (
        <>
          <div className="absolute inset-0">
            <SceneMist />
          </div>
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(52% 0%, 100% 0%, 100% 100%, 74% 100%)',
            }}
          >
            <SceneDusk />
          </div>
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(42% 0%, 60% 0%, 74% 100%, 56% 100%)',
              background: 'linear-gradient(100deg, #E2E8F0, #FFFFFF 55%, #94A3B8)',
            }}
          />
        </>
      )}

      {id === 'reveal' && (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="w-[62%] h-[82%] overflow-hidden border border-slate-800">
            <SceneDusk />
          </div>
          <div className="absolute inset-y-0 left-0 w-[16%] overflow-hidden opacity-85">
            <SceneMist />
          </div>
          <div className="absolute inset-y-0 right-0 w-[16%] overflow-hidden opacity-85">
            <SceneMist />
          </div>
        </div>
      )}

      {renderArrowBadge()}
    </div>
  );
}

interface TransitionsPanelProps {
  activeTransition: TransitionId;
  selectedClipName: string | null;
  onApplyTransition: (id: Exclude<TransitionId, 'none'>) => void;
  onCollapse: () => void;
}

export function TransitionsPanel({
  activeTransition,
  selectedClipName,
  onApplyTransition,
  onCollapse,
}: TransitionsPanelProps) {
  const [query, setQuery] = useState('');
  const [showHelp, setShowHelp] = useState(false);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRANSITION_GROUPS.map((group) => ({
      group,
      items: TRANSITIONS.filter(
        (item) =>
          item.group === group &&
          (!q ||
            item.label.toLowerCase().includes(q) ||
            item.group.toLowerCase().includes(q))
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <div className="flex flex-col h-full">
      {/* Header + Search matching screenshots */}
      <div className="px-4 pt-3.5 pb-3 border-b border-[#EEF2F7] space-y-3 shrink-0 bg-white">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[16px] font-bold tracking-[-0.015em] text-[#0F172A]">
            Transitions
          </h2>
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse transitions panel"
            title="Collapse panel"
            className="p-1.5 rounded-md text-[#475569] hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transitions"
            aria-label="Search transitions"
            className="w-full pl-9 pr-8 py-2 text-[13px] rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1660F3] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear transition search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-[#94A3B8] hover:text-[#475569] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Transitions Catalog */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-5">
        {/* Add transitions header + ? help button */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-[#0F172A]">
              Add transitions
            </span>
            <button
              type="button"
              onClick={() => setShowHelp((h) => !h)}
              aria-label="How to add transitions"
              className="p-1 rounded-full text-[#475569] hover:text-[#0F172A] hover:bg-slate-100 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>

          {showHelp && (
            <div className="p-3 rounded-lg bg-[#F4F8FF] border border-[#DBEAFE] text-[11.5px] leading-relaxed text-[#334155]">
              Click any transition to apply it to{' '}
              <span className="font-semibold text-[#0F172A]">
                {selectedClipName || 'the selected video clip'}
              </span>
              , or drag a transition directly onto a clip or between two clips on track V1.
            </div>
          )}
        </div>

        {grouped.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#64748B]">
            No transitions match "{query}".
          </div>
        ) : (
          grouped.map(({ group, items }) => (
            <div key={group} className="space-y-2.5">
              <h3 className="text-[14px] font-bold text-[#0F172A] tracking-[-0.01em]">
                {group}
              </h3>

              <div className="grid grid-cols-2 gap-x-3 gap-y-3.5">
                {items.map((def) => {
                  const isActive = activeTransition === def.id;
                  return (
                    <button
                      key={def.id}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/transition-id', def.id);
                        e.dataTransfer.effectAllowed = 'copy';
                      }}
                      onClick={() => onApplyTransition(def.id)}
                      className={`group text-left rounded-lg transition-all cursor-pointer focus-visible:outline-2 ${
                        isActive ? 'ring-2 ring-[#1660F3] ring-offset-2' : ''
                      }`}
                      title={`Apply ${def.label}`}
                    >
                      <div className="transition-transform duration-150 group-hover:scale-[1.02]">
                        <TransitionThumbnail def={def} />
                      </div>
                      <div
                        className={`mt-1.5 text-[12px] leading-tight truncate ${
                          isActive
                            ? 'font-semibold text-[#1660F3]'
                            : 'font-normal text-[#334155] group-hover:text-[#0F172A]'
                        }`}
                      >
                        {def.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
