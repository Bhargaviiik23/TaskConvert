import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Gem,
  ListFilter,
  Music,
  PanelLeftClose,
  Plus,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import {
  BASIC_SHAPES,
  ShapeGraphicSvg,
  type BasicShapeDef,
} from './basicShapes';

export interface ContentVisualAsset {
  name: string;
  accent: string;
  secondary: string;
  duration: number;
  subtitle?: string;
}

export interface ContentAudioAsset {
  name: string;
  duration: number;
}

interface ContentLibraryPanelProps {
  onAddVisual: (asset: ContentVisualAsset) => void;
  onAddAudio: (asset: ContentAudioAsset) => void;
  onSelectShape?: (shape: BasicShapeDef, outlined?: boolean) => void;
  onCollapse: () => void;
}

type CategoryFilter =
  | 'all'
  | 'shapes'
  | 'pink'
  | 'orange'
  | 'music'
  | 'annotations'
  | 'videos'
  | 'stickers'
  | 'backgrounds'
  | 'images'
  | 'frames'
  | 'sfx'
  | 'overlays'
  | 'giphy';

const CHECKER_STYLE: React.CSSProperties = {
  backgroundColor: '#E5E7EB',
  backgroundImage:
    'linear-gradient(45deg, #D5D9E2 25%, transparent 25%), linear-gradient(-45deg, #D5D9E2 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #D5D9E2 75%), linear-gradient(-45deg, transparent 75%, #D5D9E2 75%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0px',
};

const CATEGORY_LABELS: Record<Exclude<CategoryFilter, 'all'>, string> = {
  shapes: 'Shapes',
  pink: 'Pink',
  orange: 'Orange',
  music: 'Music',
  annotations: 'Annotations',
  videos: 'Videos',
  stickers: 'Stickers',
  backgrounds: 'Backgrounds',
  images: 'Images',
  frames: 'Frames & borders',
  sfx: 'Sound effects',
  overlays: 'Overlays',
  giphy: 'GIPHY',
};

/* -------------------------------------------------------------------------- */
/* Reusable Vector Shape Preview Grids (Exact match to Screenshots 1 & 6–9)   */
/* -------------------------------------------------------------------------- */

const SHAPE_FILL = '#808295';

function BasicShapesGrid({ outline = false }: { outline?: boolean }) {
  const props = outline
    ? { fill: 'none', stroke: SHAPE_FILL, strokeWidth: 2 }
    : { fill: SHAPE_FILL };

  return (
    <div className="grid grid-cols-4 gap-2 pt-1">
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect x="4" y="4" width="32" height="32" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect x="2" y="10" width="36" height="20" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <circle cx="20" cy="20" r="16" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <polygon points="20,4 37,35 3,35" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <polygon points="35,5 35,35 5,35" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <polygon points="20,3 37,20 20,37 3,20" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <polygon points="20,3 37,16 30,36 10,36 3,16" {...props} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" {...props} />
      </svg>
    </div>
  );
}

function RoundedShapesGrid() {
  return (
    <div className="grid grid-cols-4 gap-2 pt-1">
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect x="4" y="4" width="32" height="32" rx="5" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect x="4" y="4" width="32" height="32" rx="10" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect x="2" y="10" width="36" height="20" rx="6" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect x="3" y="6" width="34" height="28" rx="12" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path
          d="M17.5 6.5 Q20 2.5 22.5 6.5 L36 30.5 Q38 34.5 33.5 34.5 L6.5 34.5 Q2 34.5 4 30.5 Z"
          fill={SHAPE_FILL}
        />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path
          d="M31 6 Q35 2.5 35 8 L35 31 Q35 35 31 35 L8 35 Q2.5 35 6 31 Z"
          fill={SHAPE_FILL}
        />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <rect
          x="10"
          y="10"
          width="20"
          height="20"
          rx="5"
          transform="rotate(45 20 20)"
          fill={SHAPE_FILL}
        />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path
          d="M20 4 C23 4 36 13 36 16 C36 20 32 35 28 35 L12 35 C8 35 4 20 4 16 C4 13 17 4 20 4 Z"
          fill={SHAPE_FILL}
        />
      </svg>
    </div>
  );
}

function CalloutsShapesGrid() {
  return (
    <div className="grid grid-cols-4 gap-2 pt-1">
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M2 16 H24 V9 L38 20 L24 31 V24 H2 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M3 13 H19 V5 L38 20 L19 35 V27 H3 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path
          d="M3 20 H34 M26 12 L35 20 L26 28"
          fill="none"
          stroke={SHAPE_FILL}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path
          d="M3 20 H34 M27 13 L35 20 L27 27"
          fill="none"
          stroke={SHAPE_FILL}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M3 14 H31 L37 20 L31 26 H3 L8 20 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M3 14 H32 L38 20 L32 26 H3 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M3 14 H33 L38 20 L33 26 H3 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M4 6 H36 V30 H24 L20 36 L16 30 H4 Z" fill={SHAPE_FILL} />
      </svg>
    </div>
  );
}

function GeometricShapesGrid() {
  return (
    <div className="grid grid-cols-4 gap-2 pt-1">
      {/* 1. Scallop seal */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 12 }).map((_, i) => (
          <circle
            key={i}
            cx={20 + Math.cos((i * Math.PI) / 6) * 11}
            cy={20 + Math.sin((i * Math.PI) / 6) * 11}
            r="5.5"
            fill={SHAPE_FILL}
          />
        ))}
        <circle cx="20" cy="20" r="11" fill={SHAPE_FILL} />
      </svg>
      {/* 2. 12-petal burst */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="17.5"
            y="3"
            width="5"
            height="34"
            rx="2.5"
            transform={`rotate(${i * 15} 20 20)`}
            fill={SHAPE_FILL}
          />
        ))}
      </svg>
      {/* 3. 8-petal flower */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 4 }).map((_, i) => (
          <rect
            key={i}
            x="16.5"
            y="3"
            width="7"
            height="34"
            rx="3.5"
            transform={`rotate(${i * 45} 20 20)`}
            fill={SHAPE_FILL}
          />
        ))}
      </svg>
      {/* 4. 8-spoke asterisk */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 4 }).map((_, i) => (
          <rect
            key={i}
            x="18"
            y="4"
            width="4"
            height="32"
            rx="2"
            transform={`rotate(${i * 45} 20 20)`}
            fill={SHAPE_FILL}
          />
        ))}
      </svg>
      {/* 5. Pinwheel daisy */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 8 }).map((_, i) => (
          <ellipse
            key={i}
            cx="20"
            cy="9"
            rx="3.5"
            ry="8"
            transform={`rotate(${i * 45} 20 20)`}
            fill={SHAPE_FILL}
          />
        ))}
        <circle cx="20" cy="20" r="3" fill="white" />
      </svg>
      {/* 6. Soft cloud bloom */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 8 }).map((_, i) => (
          <circle
            key={i}
            cx={20 + Math.cos((i * Math.PI) / 4) * 9.5}
            cy={20 + Math.sin((i * Math.PI) / 4) * 9.5}
            r="7"
            fill={SHAPE_FILL}
          />
        ))}
        <circle cx="20" cy="20" r="10" fill={SHAPE_FILL} />
      </svg>
      {/* 7. Donut blossom */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        {Array.from({ length: 7 }).map((_, i) => (
          <circle
            key={i}
            cx={20 + Math.cos((i * Math.PI * 2) / 7) * 10}
            cy={20 + Math.sin((i * Math.PI * 2) / 7) * 10}
            r="6.5"
            fill={SHAPE_FILL}
          />
        ))}
        <circle cx="20" cy="20" r="9" fill={SHAPE_FILL} />
        <circle cx="20" cy="20" r="4.5" fill="white" />
      </svg>
      {/* 8. 4-leaf clover */}
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <circle cx="13" cy="13" r="8.5" fill={SHAPE_FILL} />
        <circle cx="27" cy="13" r="8.5" fill={SHAPE_FILL} />
        <circle cx="13" cy="27" r="8.5" fill={SHAPE_FILL} />
        <circle cx="27" cy="27" r="8.5" fill={SHAPE_FILL} />
        <circle cx="20" cy="20" r="4.5" fill="white" />
      </svg>
    </div>
  );
}

function OrganicShapesGrid() {
  return (
    <div className="grid grid-cols-4 gap-2 pt-1">
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M18 4 C31 4 37 11 35 23 C33 34 21 38 11 34 C2 30 3 15 10 8 C13 5 15 4 18 4 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M27 5 C34 5 35 19 33 30 C32 36 22 36 12 33 C4 30 3 23 11 14 C18 7 23 5 27 5 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path
          d="M20 4 C31 4 36 10 36 21 C36 32 30 36 19 36 C8 36 4 30 4 19 C4 8 10 4 20 4 Z"
          fill={SHAPE_FILL}
        />
        <circle cx="20" cy="20" r="6" fill="white" />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M19 4 C24 3 34 14 36 19 C37 24 25 35 19 36 C14 37 5 25 4 19 C3 14 14 5 19 4 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M20 3 C23 12 28 17 37 20 C28 23 23 28 20 37 C17 28 12 23 3 20 C12 17 17 12 20 3 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M16 5 C24 3 29 10 33 17 C37 24 34 34 25 35 C16 36 6 32 6 23 C6 15 10 7 16 5 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M21 5 C31 5 35 10 34 21 C33 32 27 36 17 35 C7 34 4 28 5 18 C6 9 11 5 21 5 Z" fill={SHAPE_FILL} />
      </svg>
      <svg viewBox="0 0 40 40" className="w-full aspect-square">
        <path d="M18 4 C25 4 27 12 31 18 C35 24 33 34 24 35 C15 36 8 33 9 24 C10 17 11 4 18 4 Z" fill={SHAPE_FILL} />
      </svg>
    </div>
  );
}

function HandDrawnShapesGrid() {
  return (
    <div className="grid grid-cols-4 gap-2 pt-1">
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <ellipse cx="22" cy="16" rx="18" ry="11" fill="none" stroke={SHAPE_FILL} strokeWidth="1.6" />
        <path d="M10 8 C20 4 34 6 39 14" fill="none" stroke={SHAPE_FILL} strokeWidth="1.3" />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <ellipse cx="22" cy="17" rx="17" ry="10" fill="none" stroke={SHAPE_FILL} strokeWidth="1.8" />
        <path d="M14 7 C25 5 37 11 38 19" fill="none" stroke={SHAPE_FILL} strokeWidth="1.4" />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <path
          d="M3 16 Q9 11 15 16 T27 16 T41 16"
          fill="none"
          stroke={SHAPE_FILL}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <path
          d="M3 16 L8 12 L13 18 L18 12 L23 18 L28 12 L33 18 L38 12 L42 16"
          fill="none"
          stroke={SHAPE_FILL}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <path
          d="M4 23 L14 7 L10 25 L22 7 L18 26 L30 8 L26 25 L38 10 L35 23"
          fill="none"
          stroke={SHAPE_FILL}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <path
          d="M4 20 L10 11 L11 22 L17 11 L18 22 L24 11 L25 21 L31 12 L33 21 L39 13"
          fill="none"
          stroke={SHAPE_FILL}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <path d="M4 18 Q22 14 40 17" fill="none" stroke={SHAPE_FILL} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 44 32" className="w-full aspect-[4/3]">
        <path d="M4 20 Q22 12 40 16" fill="none" stroke={SHAPE_FILL} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function PatternShapesGrid() {
  return (
    <div className="grid grid-cols-3 gap-2.5 pt-1 pr-6">
      {/* Checkerboard */}
      <svg viewBox="0 0 42 42" className="w-full aspect-square">
        {Array.from({ length: 36 }).map((_, idx) => {
          const r = Math.floor(idx / 6);
          const c = idx % 6;
          if ((r + c) % 2 !== 0) return null;
          return <rect key={idx} x={c * 7} y={r * 7} width="7" height="7" fill={SHAPE_FILL} />;
        })}
      </svg>
      {/* Diamond pattern */}
      <svg viewBox="0 0 42 42" className="w-full aspect-square">
        {Array.from({ length: 16 }).map((_, idx) => {
          const r = Math.floor(idx / 4);
          const c = idx % 4;
          const cx = c * 10.5 + 5.25;
          const cy = r * 10.5 + 5.25;
          return (
            <polygon
              key={idx}
              points={`${cx},${cy - 4.5} ${cx + 4.5},${cy} ${cx},${cy + 4.5} ${cx - 4.5},${cy}`}
              fill={SHAPE_FILL}
            />
          );
        })}
      </svg>
      {/* Wireframe grid */}
      <svg viewBox="0 0 42 42" className="w-full aspect-square">
        {[4, 11, 18, 25, 32, 39].map((pos) => (
          <React.Fragment key={pos}>
            <line x1={pos} y1="2" x2={pos} y2="40" stroke={SHAPE_FILL} strokeWidth="1.2" />
            <line x1="2" y1={pos} x2="40" y2={pos} stroke={SHAPE_FILL} strokeWidth="1.2" />
          </React.Fragment>
        ))}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Category Card Artwork (Screenshots 1–5)                                    */
/* -------------------------------------------------------------------------- */

function GiphyMark() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" aria-hidden="true">
      <rect x="3" y="2" width="10" height="3" fill="#4ADE80" />
      <rect x="3" y="2" width="3" height="16" fill="#22C55E" />
      <rect x="3" y="15" width="14" height="3" fill="#38BDF8" />
      <rect x="14" y="8" width="3" height="10" fill="#A855F7" />
      <rect x="11" y="5" width="3" height="3" fill="#FACC15" />
      <rect x="14" y="5" width="3" height="3" fill="#FB7185" />
    </svg>
  );
}

function AudioWavePreview({
  variant,
}: {
  variant: 'music-warm' | 'music-cool' | 'sfx-mint' | 'sfx-coral';
}) {
  const isSfx = variant.startsWith('sfx');
  const styles = {
    'music-warm': {
      bg: 'linear-gradient(90deg, #FDE8D7 0%, #D9E9DA 55%, #F6DFC9 100%)',
      border: '#E9C5A8',
      iconColor: '#B46934',
      barColor: '#6D8D66',
    },
    'music-cool': {
      bg: 'linear-gradient(90deg, #E2E6FD 0%, #D3EEFD 55%, #EAE0FD 100%)',
      border: '#C4C9F7',
      iconColor: '#5B67CA',
      barColor: '#8B9AE6',
    },
    'sfx-mint': {
      bg: 'linear-gradient(90deg, #D5EDE0 0%, #E7ECEF 52%, #F6DCEF 100%)',
      border: '#B8D9C7',
      iconColor: '#2E7D5A',
      barColor: '#3E6D5A',
    },
    'sfx-coral': {
      bg: 'linear-gradient(90deg, #FDE1CC 0%, #F8DBD9 52%, #DFECD2 100%)',
      border: '#F0BEA2',
      iconColor: '#EA6B34',
      barColor: '#E85E33',
    },
  }[variant];

  const bars = isSfx
    ? [12, 18, 86, 48, 22, 14, 12, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]
    : [35, 62, 85, 92, 68, 95, 72, 80, 48, 28, 36, 52, 74, 88, 76, 60, 44, 30];

  return (
    <div
      className="h-[46px] rounded-lg border px-2 flex items-center gap-2 overflow-hidden"
      style={{ background: styles.bg, borderColor: styles.border }}
    >
      {isSfx ? (
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: styles.iconColor }}
        >
          <Volume2 className="w-3.5 h-3.5" />
        </div>
      ) : (
        <Music className="w-4 h-4 shrink-0" style={{ color: styles.iconColor }} />
      )}
      <div className="flex items-center gap-[2px] flex-1 h-7">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-full"
            style={{
              height: `${h}%`,
              backgroundColor: styles.barColor,
              opacity: isSfx && i > 4 ? 0.35 : 0.8,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main ContentLibraryPanel Component                                         */
/* -------------------------------------------------------------------------- */

export function ContentLibraryPanel({
  onAddVisual,
  onAddAudio,
  onSelectShape,
  onCollapse,
}: ContentLibraryPanelProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('shapes');
  const [activeShapeSub, setActiveShapeSub] = useState<string | null>('basic');
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);
  const [visualsMenuOpen, setVisualsMenuOpen] = useState(false);
  const [sortAsc, setSortAsc] = useState(false);

  const openCategory = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    setActiveShapeSub(null);
    setAudioMenuOpen(false);
    setVisualsMenuOpen(false);
  };

  const filteredBasicShapes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? BASIC_SHAPES.filter((s) => s.name.toLowerCase().includes(q))
      : BASIC_SHAPES;
    return sortAsc ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [query, sortAsc]);

  const shapeCollections = useMemo(() => {
    const list = [
      { id: 'basic', title: 'Basic', count: '42 items', render: <BasicShapesGrid /> },
      { id: 'outline', title: 'Outline', count: '61 items', render: <BasicShapesGrid outline /> },
      { id: 'rounded', title: 'Rounded', count: '19 items', render: <RoundedShapesGrid /> },
      { id: 'callouts', title: 'Callouts', count: '21 items', render: <CalloutsShapesGrid /> },
      { id: 'geometric', title: 'Geometric', count: '27 items', render: <GeometricShapesGrid /> },
      { id: 'organic', title: 'Organic', count: '30 items', render: <OrganicShapesGrid /> },
      { id: 'hand-drawn', title: 'Hand drawn', count: '24 items', render: <HandDrawnShapesGrid /> },
      { id: 'pattern', title: 'Pattern', count: '3 items', render: <PatternShapesGrid /> },
    ];
    const q = query.trim().toLowerCase();
    const filtered = q ? list.filter((c) => c.title.toLowerCase().includes(q)) : list;
    return sortAsc ? [...filtered].sort((a, b) => a.title.localeCompare(b.title)) : filtered;
  }, [query, sortAsc]);

  const matchesSearch = (label: string) =>
    !query.trim() || label.toLowerCase().includes(query.trim().toLowerCase());

  const searchPlaceholder =
    activeCategory === 'all'
      ? 'Search'
      : `Search ${CATEGORY_LABELS[activeCategory].toLowerCase()}`;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header + Search + Filter Bar (Matches all 9 screenshots) */}
      <div className="px-4 pt-3.5 pb-3 border-b border-[#EEF0F4] space-y-2.5 shrink-0 bg-white">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
            Content library
          </h2>
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse content library"
            title="Collapse panel"
            className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input + Filter Sort Square Button */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full pl-8 pr-7 py-1.5 text-[13px] rounded-lg border border-[#D1D5DB] bg-white text-[#111827] placeholder:text-[#6B7280] focus:border-[#7C3AED] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4B5563] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSortAsc((s) => !s)}
            title="Toggle A–Z sort"
            aria-label="Filter and sort"
            className={`w-9 h-[34px] rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              sortAsc
                ? 'bg-[#EDE9FE] text-[#7C3AED]'
                : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB]'
            }`}
          >
            <ListFilter className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Chips Row: All | Audio v | Visuals v  OR  All | Shapes x */}
        {activeCategory === 'all' ? (
          <div className="relative flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openCategory('all')}
              className="px-2.5 py-1 rounded-md bg-[#7C3AED] text-white text-[12px] font-semibold whitespace-nowrap cursor-pointer"
            >
              All
            </button>

            {/* Audio dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAudioMenuOpen((v) => !v);
                  setVisualsMenuOpen(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[12px] font-medium text-[#1F2328] whitespace-nowrap cursor-pointer"
              >
                <span>Audio</span>
                <ChevronDown className="w-3 h-3 text-[#6B7280]" />
              </button>
              {audioMenuOpen && (
                <div className="absolute left-0 top-[calc(100%+6px)] z-40 w-36 rounded-xl bg-white border border-[#E5E7EB] shadow-lg p-1 text-[12.5px]">
                  <button
                    type="button"
                    onClick={() => openCategory('music')}
                    className="w-full px-2.5 py-1.5 rounded-lg text-left hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    Music
                  </button>
                  <button
                    type="button"
                    onClick={() => openCategory('sfx')}
                    className="w-full px-2.5 py-1.5 rounded-lg text-left hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    Sound effects
                  </button>
                </div>
              )}
            </div>

            {/* Visuals dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setVisualsMenuOpen((v) => !v);
                  setAudioMenuOpen(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[12px] font-medium text-[#1F2328] whitespace-nowrap cursor-pointer"
              >
                <span>Visuals</span>
                <ChevronDown className="w-3 h-3 text-[#6B7280]" />
              </button>
              {visualsMenuOpen && (
                <div className="absolute right-0 top-[calc(100%+6px)] z-40 w-40 rounded-xl bg-white border border-[#E5E7EB] shadow-lg p-1 text-[12.5px]">
                  {(
                    [
                      'shapes',
                      'annotations',
                      'videos',
                      'stickers',
                      'backgrounds',
                      'images',
                      'frames',
                      'overlays',
                      'giphy',
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => openCategory(cat)}
                      className="w-full px-2.5 py-1.5 rounded-lg text-left hover:bg-[#F3F4F6] cursor-pointer"
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => openCategory('all')}
                className="px-1.5 py-1 text-[12.5px] font-medium text-[#374151] hover:text-[#111827] cursor-pointer"
              >
                All
              </button>
              <button
                type="button"
                onClick={() => openCategory('all')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[12px] font-semibold cursor-pointer"
              >
                <span>{CATEGORY_LABELS[activeCategory]}</span>
                <X className="w-3.5 h-3.5" />
              </button>
              {activeCategory === 'shapes' && activeShapeSub && (
                <button
                  type="button"
                  onClick={() => setActiveShapeSub(null)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[12px] font-semibold cursor-pointer"
                >
                  <span>
                    {shapeCollections.find((c) => c.id === activeShapeSub)?.title || 'Basic'}
                  </span>
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {activeCategory === 'shapes' && activeShapeSub && (
              <div className="text-[12px] text-[#6B7280] tabular-nums">
                {filteredBasicShapes.length} items
              </div>
            )}
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* SCROLLABLE BODY                                                      */}
      {/* ==================================================================== */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
        {activeCategory === 'shapes' && activeShapeSub ? (
          /* ---------------------------------------------------------------- */
          /* 42-ITEM BASIC SHAPES 3-COLUMN GRID (Screenshots 1, 2, 3)         */
          /* ---------------------------------------------------------------- */
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-x-3 gap-y-4">
              {filteredBasicShapes.map((shape) => {
                const isOutline = activeShapeSub === 'outline';
                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => {
                      if (onSelectShape) {
                        onSelectShape(shape, isOutline);
                      } else {
                        onAddVisual({
                          name: shape.name,
                          accent: '#FAFF00',
                          secondary: '#000000',
                          duration: 5,
                        });
                      }
                    }}
                    title={`Add ${shape.name}`}
                    className="group relative aspect-square w-full p-1 rounded-lg hover:bg-[#F3F4F6] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ShapeGraphicSvg
                      shapeId={shape.id}
                      fill={isOutline ? 'none' : SHAPE_FILL}
                      stroke={isOutline ? SHAPE_FILL : 'none'}
                      strokeWidth={isOutline ? 4 : 0}
                      className="w-full h-full transition-transform duration-150 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>

            <div className="pt-3 pb-4 text-center text-[12.5px] font-medium text-[#6B7280]">
              End of results
            </div>
          </div>
        ) : activeCategory === 'shapes' ? (
          /* ---------------------------------------------------------------- */
          /* SHAPES COLLECTIONS VIEW                                          */
          /* ---------------------------------------------------------------- */
          <div className="space-y-3">
            <h3 className="text-[14px] font-semibold text-[#111827]">Collections</h3>

            {shapeCollections.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveShapeSub(col.id)}
                className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[14px] font-medium text-[#111827] leading-tight">
                      {col.title}
                    </div>
                    <div className="text-[11.5px] text-[#6B7280] mt-0.5 tabular-nums">
                      {col.count}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                </div>
                {col.render}
              </button>
            ))}
          </div>
        ) : activeCategory !== 'all' ? (
          /* ---------------------------------------------------------------- */
          /* DRILL-DOWN VIEW FOR ANY OTHER CATEGORY                           */
          /* ---------------------------------------------------------------- */
          <div className="space-y-3">
            <h3 className="text-[14px] font-semibold text-[#111827]">
              {CATEGORY_LABELS[activeCategory]}
            </h3>

            {activeCategory === 'music' || activeCategory === 'sfx' ? (
              <div className="space-y-2.5">
                {(activeCategory === 'music'
                  ? [
                      { name: 'Warm Sunset Acoustic', duration: 32 },
                      { name: 'Chill Lo-Fi Studio', duration: 28 },
                      { name: 'Upbeat Creator Pop', duration: 24 },
                      { name: 'Cinematic Piano Rise', duration: 36 },
                    ]
                  : [
                      { name: 'Whoosh Transition Swell', duration: 3 },
                      { name: 'Crisp UI Pop Click', duration: 2 },
                      { name: 'Camera Shutter Snap', duration: 2 },
                      { name: 'Sub Bass Impact Drop', duration: 4 },
                    ]
                ).map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onAddAudio(item)}
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] hover:border-[#7C3AED] bg-white text-left space-y-2 cursor-pointer"
                  >
                    <AudioWavePreview
                      variant={
                        activeCategory === 'music'
                          ? idx % 2 === 0
                            ? 'music-warm'
                            : 'music-cool'
                          : idx % 2 === 0
                            ? 'sfx-mint'
                            : 'sfx-coral'
                      }
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold text-[#111827] truncate">
                        {item.name}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums text-[#6B7280]">
                        0:{String(item.duration).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { name: `${CATEGORY_LABELS[activeCategory]} 01`, accent: '#F472B6', secondary: '#312E81', duration: 10 },
                  { name: `${CATEGORY_LABELS[activeCategory]} 02`, accent: '#FB923C', secondary: '#1F2937', duration: 12 },
                  { name: `${CATEGORY_LABELS[activeCategory]} 03`, accent: '#38BDF8', secondary: '#0F172A', duration: 9 },
                  { name: `${CATEGORY_LABELS[activeCategory]} 04`, accent: '#A78BFA', secondary: '#1E1B4B', duration: 11 },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onAddVisual(item)}
                    className="group rounded-xl overflow-hidden border border-[#E5E7EB] hover:border-[#7C3AED] text-left cursor-pointer"
                  >
                    <div
                      className="aspect-[16/10] relative flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${item.secondary}, ${item.accent})`,
                      }}
                    >
                      <span className="w-6 h-6 rounded-md bg-white/90 text-[#7C3AED] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-2 text-[11.5px] font-medium text-[#111827] truncate">
                      {item.name}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* ---------------------------------------------------------------- */
          /* MAIN "ALL" OVERVIEW (Screenshots 1, 2, 3, 4, 5)                  */
          /* ---------------------------------------------------------------- */
          <>
            {/* FEATURED SECTION */}
            <div className="space-y-3 pb-3 border-b border-[#EEF0F4]">
              <h3 className="text-[14px] font-semibold text-[#111827]">Featured</h3>

              {/* 1. Shapes (227 items) */}
              {matchesSearch('Shapes') && (
                <button
                  type="button"
                  onClick={() => openCategory('shapes')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[14px] font-medium text-[#111827] leading-tight">
                        Shapes
                      </div>
                      <div className="text-[11.5px] text-[#6B7280] mt-0.5 tabular-nums">
                        227 items
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <BasicShapesGrid />
                </button>
              )}

              {/* 2. Pink (53 items) */}
              {matchesSearch('Pink') && (
                <button
                  type="button"
                  onClick={() => openCategory('pink')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[14px] font-medium text-[#111827] leading-tight">
                        Pink
                      </div>
                      <div className="text-[11.5px] text-[#6B7280] mt-0.5 tabular-nums">
                        53 items
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Pastel pink sunset clouds */}
                    <div className="aspect-[16/10] rounded-md overflow-hidden">
                      <svg viewBox="0 0 120 75" className="w-full h-full block" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="pink-sky" x1="0" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#FDE68A" />
                            <stop offset="45%" stopColor="#F9A8D4" />
                            <stop offset="100%" stopColor="#6366F1" />
                          </linearGradient>
                        </defs>
                        <rect width="120" height="75" fill="url(#pink-sky)" />
                        <path d="M0 35 Q45 10 95 28 T120 20 L120 75 L0 75 Z" fill="#EC4899" fillOpacity="0.22" />
                        <path d="M0 55 Q50 38 120 48 L120 75 L0 75 Z" fill="#FDE047" fillOpacity="0.28" />
                      </svg>
                    </div>
                    {/* Cherry blossom on teal */}
                    <div className="aspect-[16/10] rounded-md overflow-hidden bg-[#14B8A6]">
                      <svg viewBox="0 0 120 75" className="w-full h-full block">
                        <rect width="120" height="75" fill="#17A89A" />
                        <path d="M0 75 Q35 45 78 38 M20 12 Q35 40 46 60" stroke="#5C4033" strokeWidth="2.5" fill="none" />
                        {[
                          [22, 18], [32, 26], [26, 36], [42, 34], [52, 24],
                          [62, 38], [72, 34], [38, 50], [20, 56], [48, 44],
                        ].map(([cx, cy], idx) => (
                          <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#FBCFE8" stroke="#F472B6" strokeWidth="0.8" />
                        ))}
                      </svg>
                    </div>
                  </div>
                </button>
              )}

              {/* 3. Orange (49 items) */}
              {matchesSearch('Orange') && (
                <button
                  type="button"
                  onClick={() => openCategory('orange')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[14px] font-medium text-[#111827] leading-tight">
                        Orange
                      </div>
                      <div className="text-[11.5px] text-[#6B7280] mt-0.5 tabular-nums">
                        49 items
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Autumn pumpkin & candles */}
                    <div className="aspect-[16/10] rounded-md overflow-hidden bg-[#0F0C0A]">
                      <svg viewBox="0 0 120 75" className="w-full h-full block">
                        <rect width="120" height="75" fill="#120E0B" />
                        <rect y="58" width="120" height="17" fill="#2A1E15" />
                        <ellipse cx="68" cy="45" rx="22" ry="18" fill="#C2410C" />
                        <ellipse cx="68" cy="45" rx="14" ry="18" fill="#EA580C" />
                        <rect x="66" y="20" width="4" height="9" rx="1.5" fill="#4D3B22" />
                        <ellipse cx="38" cy="56" rx="10" ry="8" fill="#D97706" />
                        <rect x="52" y="54" width="6" height="10" rx="1" fill="#FDE68A" />
                        <circle cx="55" cy="51" r="2.5" fill="#F59E0B" />
                      </svg>
                    </div>
                    {/* Neon orange/magenta wave ribbons */}
                    <div className="aspect-[16/10] rounded-md overflow-hidden bg-[#090524]">
                      <svg viewBox="0 0 120 75" className="w-full h-full block">
                        <rect width="120" height="75" fill="#0A0626" />
                        <path d="M0 44 Q30 22 60 40 T120 32" fill="none" stroke="#EC4899" strokeWidth="6" strokeOpacity="0.6" />
                        <path d="M0 48 Q35 28 65 44 T120 28" fill="none" stroke="#F97316" strokeWidth="3.5" />
                        <path d="M0 42 Q40 52 75 26 T120 42" fill="none" stroke="#FACC15" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* ALL CONTENT SECTION */}
            <div className="space-y-3 pb-2">
              <h3 className="text-[14px] font-semibold text-[#111827]">All content</h3>

              {/* 1. Music */}
              {matchesSearch('Music') && (
                <button
                  type="button"
                  onClick={() => openCategory('music')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Music</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <AudioWavePreview variant="music-warm" />
                    <AudioWavePreview variant="music-cool" />
                  </div>
                </button>
              )}

              {/* 2. Annotations */}
              {matchesSearch('Annotations') && (
                <button
                  type="button"
                  onClick={() => openCategory('annotations')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Annotations</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center p-1">
                      <svg viewBox="0 0 100 75" className="w-full h-full">
                        <ellipse cx="50" cy="39" rx="42" ry="30" fill="none" stroke="#09090B" strokeWidth="5.5" transform="rotate(-5 50 39)" />
                      </svg>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center p-1">
                      <svg viewBox="0 0 100 75" className="w-full h-full">
                        <path d="M12 37 Q48 28 88 37" stroke="#EF4444" strokeWidth="11" strokeLinecap="round" strokeOpacity="0.85" />
                        {[
                          [22, 26], [35, 48], [52, 24], [64, 49], [78, 28], [44, 52], [28, 45], [70, 25],
                        ].map(([cx, cy], idx) => (
                          <circle key={idx} cx={cx} cy={cy} r="2" fill="#EF4444" />
                        ))}
                      </svg>
                    </div>
                  </div>
                </button>
              )}

              {/* 3. Videos */}
              {matchesSearch('Videos') && (
                <button
                  type="button"
                  onClick={() => openCategory('videos')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Videos</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center">
                      <div className="w-full h-[76%] bg-[#B46E44] flex items-center justify-center overflow-hidden">
                        <svg viewBox="0 0 100 60" className="w-full h-full">
                          {[
                            [28, 30, 12], [44, 24, 14], [58, 34, 13], [36, 44, 12],
                            [52, 46, 12], [68, 22, 12], [72, 42, 12], [22, 42, 10],
                          ].map(([cx, cy, r], i) => (
                            <g key={i}>
                              <circle cx={cx} cy={cy} r={r} fill="#FACC15" stroke="#CA8A04" strokeWidth="1" />
                              <circle cx={cx - 3} cy={cy - 2} r="1.4" fill="#1F2937" />
                              <circle cx={cx + 3} cy={cy - 2} r="1.4" fill="#1F2937" />
                              <path d={`M${cx - 4} ${cy + 3} Q${cx} ${cy + 7} ${cx + 4} ${cy + 3}`} stroke="#1F2937" strokeWidth="1.2" fill="none" />
                            </g>
                          ))}
                        </svg>
                      </div>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center">
                      <div className="w-[54%] h-full bg-gradient-to-br from-[#F3F4F6] via-[#D1D5DB] to-[#9CA3AF] relative overflow-hidden">
                        <div className="absolute -right-4 top-2 w-14 h-24 rounded-full bg-white/45 blur-[1px]" />
                      </div>
                    </div>
                  </div>
                </button>
              )}

              {/* 4. Stickers */}
              {matchesSearch('Stickers') && (
                <button
                  type="button"
                  onClick={() => openCategory('stickers')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Stickers</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center">
                      <svg viewBox="0 0 100 75" className="w-full h-full">
                        <ellipse cx="52" cy="40" rx="26" ry="18" fill="#A68C79" stroke="#3E2B22" strokeWidth="2.5" />
                        <path d="M30 46 L24 58 L32 58 L36 48" fill="#8C7362" stroke="#3E2B22" strokeWidth="2" />
                        <circle cx="63" cy="36" r="2" fill="#3E2B22" />
                        <circle cx="71" cy="38" r="2" fill="#3E2B22" />
                        <circle cx="76" cy="22" r="3" fill="#7DD3FC" />
                        <circle cx="78" cy="54" r="3" fill="#7DD3FC" />
                      </svg>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center">
                      <svg viewBox="0 0 100 75" className="w-full h-full">
                        <rect x="34" y="10" width="32" height="20" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                        <path d="M38 24 L48 16 L54 20 L62 14" fill="none" stroke="#F43F5E" strokeWidth="1.5" />
                        <circle cx="30" cy="44" r="10" fill="#FACC15" stroke="#4F46E5" strokeWidth="2" />
                        <circle cx="52" cy="42" r="10" fill="#FACC15" stroke="#4F46E5" strokeWidth="2" />
                        <circle cx="72" cy="46" r="10" fill="#FACC15" stroke="#4F46E5" strokeWidth="2" />
                        <rect x="20" y="54" width="60" height="8" rx="4" fill="#E2E8F0" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}

              {/* 5. Backgrounds */}
              {matchesSearch('Backgrounds') && (
                <button
                  type="button"
                  onClick={() => openCategory('backgrounds')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Backgrounds</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="aspect-[16/10] rounded-md overflow-hidden">
                      <svg viewBox="0 0 120 75" className="w-full h-full block" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="bg-torii" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#FDBA74" />
                            <stop offset="50%" stopColor="#F472B6" />
                            <stop offset="100%" stopColor="#A855F7" />
                          </linearGradient>
                        </defs>
                        <rect width="120" height="75" fill="url(#bg-torii)" />
                        <circle cx="52" cy="18" r="5" fill="#FEF08A" />
                        <rect x="14" y="28" width="32" height="4" fill="#581C87" />
                        <rect x="20" y="32" width="4" height="22" fill="#581C87" />
                        <rect x="36" y="32" width="4" height="22" fill="#581C87" />
                        <path d="M8 54 Q30 46 56 56 L42 66 L16 64 Z" fill="#3B0764" />
                      </svg>
                    </div>
                    <div className="aspect-[16/10] rounded-md overflow-hidden bg-[#E5E7EB]">
                      <svg viewBox="0 0 120 75" className="w-full h-full block">
                        <rect width="120" height="75" fill="#E6E7EA" />
                        <g stroke="#9CA3AF" strokeWidth="4.5" strokeLinecap="round" opacity="0.65">
                          <line x1="20" y1="72" x2="90" y2="5" />
                          <line x1="35" y1="56" x2="10" y2="28" />
                          <line x1="48" y1="44" x2="22" y2="12" />
                          <line x1="60" y1="32" x2="40" y2="4" />
                          <line x1="56" y1="40" x2="96" y2="44" />
                          <line x1="45" y1="52" x2="88" y2="62" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </button>
              )}

              {/* 6. Images */}
              {matchesSearch('Images') && (
                <button
                  type="button"
                  onClick={() => openCategory('images')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Images</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="aspect-[16/11] rounded-md overflow-hidden bg-[#EAECEF] p-1">
                      <svg viewBox="0 0 100 68" className="w-full h-full">
                        <rect width="100" height="68" fill="#F1F3F5" />
                        <circle cx="24" cy="24" r="14" fill="#E2E6EC" />
                        <circle cx="62" cy="36" r="18" fill="#DCE1E8" />
                        <circle cx="42" cy="52" r="12" fill="#E5E9F0" />
                        <circle cx="82" cy="18" r="11" fill="#E2E6EC" />
                      </svg>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/11] rounded-md overflow-hidden flex items-center">
                      <div className="w-full h-[80%] bg-gradient-to-r from-[#2B2016] via-[#1C242B] to-[#3B4248] flex items-center justify-center">
                        <svg viewBox="0 0 100 60" className="w-full h-full">
                          <circle cx="56" cy="22" r="9" fill="#6F4B37" />
                          <path d="M36 60 C38 36 74 36 76 60 Z" fill="#111827" />
                          <circle cx="22" cy="16" r="5" fill="#F59E0B" fillOpacity="0.6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              )}

              {/* 7. Frames & borders */}
              {matchesSearch('Frames & borders') && (
                <button
                  type="button"
                  onClick={() => openCategory('frames')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Frames &amp; borders</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden relative flex items-center justify-center">
                      <div className="w-full h-[76%] bg-gradient-to-r from-[#F9A8D4] via-[#FDE2E4] to-[#E5A9A9] flex items-center justify-center p-2">
                        <div className="w-[62%] h-[78%] border-[2.5px] border-[#334155] rounded-[3px]" style={CHECKER_STYLE} />
                      </div>
                      <span className="absolute right-1 top-1 w-5 h-5 rounded bg-[#F59E0B] text-[#111827] flex items-center justify-center shadow-xs">
                        <Gem className="w-3 h-3" />
                      </span>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center p-2">
                      <div className="w-[62%] h-[88%] border-[3px] border-b-[9px] border-white shadow-xs" />
                    </div>
                  </div>
                </button>
              )}

              {/* 8. Sound effects */}
              {matchesSearch('Sound effects') && (
                <button
                  type="button"
                  onClick={() => openCategory('sfx')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Sound effects</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <AudioWavePreview variant="sfx-mint" />
                    <AudioWavePreview variant="sfx-coral" />
                  </div>
                </button>
              )}

              {/* 9. Overlays */}
              {matchesSearch('Overlays') && (
                <button
                  type="button"
                  onClick={() => openCategory('overlays')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111827]">Overlays</span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div style={CHECKER_STYLE} className="aspect-[16/10] rounded-md overflow-hidden flex justify-between">
                      <div className="w-3 h-full bg-black flex flex-col justify-around items-center py-1">
                        {[0, 1, 2, 3].map((i) => (
                          <span key={i} className="w-1.5 h-1.5 bg-white/25 rounded-[1px]" />
                        ))}
                      </div>
                      <div className="w-3 h-full bg-black flex flex-col justify-around items-center py-1">
                        {[0, 1, 2, 3].map((i) => (
                          <span key={i} className="w-1.5 h-1.5 bg-white/25 rounded-[1px]" />
                        ))}
                      </div>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/10] rounded-md overflow-hidden relative flex items-center justify-center">
                      <svg viewBox="0 0 120 75" className="w-full h-full">
                        <g stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round">
                          <path d="M60 38 L20 14 L5 10" />
                          <path d="M60 38 L100 12 L116 6" />
                          <path d="M60 38 L22 58 L6 66" />
                          <path d="M60 38 L98 54 L115 62" />
                          <path d="M60 38 L66 12 L76 4" />
                        </g>
                        <circle cx="60" cy="38" r="7" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="4" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}

              {/* 10. GIPHY */}
              {matchesSearch('GIPHY') && (
                <button
                  type="button"
                  onClick={() => openCategory('giphy')}
                  className="w-full rounded-xl border border-[#E5E7EB] hover:border-[#C4B5FD] bg-white p-3 text-left transition-colors space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111827]">
                      <GiphyMark />
                      <span>GIPHY</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#4B5563]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center">
                      <div className="w-[78%] h-full bg-[#1E3A8A] relative overflow-hidden">
                        <svg viewBox="0 0 80 70" className="w-full h-full">
                          <rect width="80" height="70" fill="#1E293B" />
                          <circle cx="44" cy="24" r="10" fill="#78350F" />
                          <path d="M30 70 L36 36 L68 38 L74 70 Z" fill="#DC2626" />
                          <circle cx="34" cy="56" r="9" fill="#B45309" />
                        </svg>
                      </div>
                    </div>
                    <div style={CHECKER_STYLE} className="aspect-[16/12] rounded-md overflow-hidden flex items-center justify-center">
                      <div className="w-[78%] h-full bg-[#E5E7EB] relative overflow-hidden">
                        <svg viewBox="0 0 80 70" className="w-full h-full">
                          <rect width="80" height="70" fill="#E2E8F0" />
                          <ellipse cx="40" cy="30" rx="28" ry="22" fill="#18181B" />
                          <ellipse cx="40" cy="36" rx="11" ry="12" fill="#D6B5A5" />
                          <circle cx="36" cy="34" r="1.8" fill="#18181B" />
                          <circle cx="44" cy="34" r="1.8" fill="#18181B" />
                          <path d="M26 70 L30 50 L50 50 L54 70 Z" fill="#C4B5FD" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
