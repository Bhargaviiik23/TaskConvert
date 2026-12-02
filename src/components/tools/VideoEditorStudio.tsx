import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Captions,
  Check,
  ChevronDown,
  CloudOff,
  Contrast,
  Download,
  Film,
  Folder,
  HelpCircle,
  LayoutGrid,
  Maximize2,
  Mic,
  Minimize2,
  Music,
  Palette,
  PanelBottomClose,
  Pause,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  RotateCw,
  Scissors,
  Settings,
  Share2,
  SkipBack,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
  Users,
  Video,
  Volume2,
  VolumeX,
  Wand2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { TransitionsPanel } from './TransitionsPanel';
import {
  MyMediaDrawer,
  RecordCreatePanel,
  TemplatesDrawer,
  type MediaAssetItem,
  type RecordCreateAction,
} from './RecordCreatePanel';
import { ContentLibraryPanel } from './ContentLibraryPanel';
import { ShapeGraphicSvg, type BasicShapeDef } from './basicShapes';
import {
  ShapeFloatingToolbar,
  type ActiveShapeState,
} from './ShapeFloatingToolbar';
import {
  TextStylesPanel,
  type TextStylePreset,
} from './TextStylesPanel';
import {
  TRANSITIONS,
  TRANSITION_BY_ID,
  renderCanvasTransition,
  type TransitionId,
} from './videoTransitions';

/* -------------------------------------------------------------------------- */
/* Types & Constants                                                          */
/* -------------------------------------------------------------------------- */

type AspectRatio = '16:9' | '9:16' | '1:1' | '4:5' | '2:3';
type LeftTab =
  | 'media'
  | 'record'
  | 'content'
  | 'templates'
  | 'text'
  | 'transitions';
type RightDrawerTab =
  | 'captions'
  | 'adjust'
  | 'clip'
  | 'shape'
  | 'animate'
  | 'effects'
  | null;

interface VideoClip {
  id: string;
  track: 'video';
  name: string;
  start: number;
  duration: number;
  scene: 'portrait-studio' | 'cinematic-cut' | 'mountain-dusk' | 'uploaded';
  accent: string;
  secondary: string;
  subtitle: string;
  speed: number;
  opacity: number;
  muted: boolean;
  transition: TransitionId;
  transitionDuration: number;
  videoUrl?: string;
  imageUrl?: string;
}

interface TextClip {
  id: string;
  track: 'text';
  name: string;
  text: string;
  subtext?: string;
  variant?: TextStylePreset['variant'];
  start: number;
  duration: number;
  fontSize: number;
  color: string;
  yPos: number;
}

interface AudioClip {
  id: string;
  track: 'audio';
  name: string;
  start: number;
  duration: number;
  volume: number;
  muted: boolean;
}

interface ColorGrading {
  preset: string;
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
}

interface EditorSnapshot {
  videoClips: VideoClip[];
  textClips: TextClip[];
  audioClips: AudioClip[];
}

const ASPECT_DIMENSIONS: Record<AspectRatio, { w: number; h: number; label: string }> = {
  '16:9': { w: 1280, h: 720, label: '16:9 Widescreen' },
  '9:16': { w: 720, h: 1280, label: '9:16 Portrait' },
  '1:1': { w: 900, h: 900, label: '1:1 Square' },
  '4:5': { w: 864, h: 1080, label: '4:5 Social' },
  '2:3': { w: 720, h: 1080, label: '2:3 Vertical' },
};

const BG_SWATCHES = ['#000000', '#0F172A', '#1E1B4B', '#18181B', '#FFFFFF'];

const INITIAL_MEDIA_ASSETS: MediaAssetItem[] = [
  {
    id: 'm1',
    name: 'Reaction Cut 01.mp4',
    duration: 38,
    kind: 'video',
    accent: '#9A6B52',
    secondary: '#1B1917',
    subtitle: 'Studio portrait sequence',
  },
  {
    id: 'm2',
    name: 'Canyon B-Roll.mp4',
    duration: 34,
    kind: 'video',
    accent: '#C084FC',
    secondary: '#1E1B4B',
    subtitle: 'Atmospheric scene',
  },
  {
    id: 'm3',
    name: 'Closing Scene.mp4',
    duration: 35,
    kind: 'video',
    accent: '#38BDF8',
    secondary: '#0F172A',
    subtitle: 'Wide finale cut',
  },
  {
    id: 'm4',
    name: 'Ambient Room Tone.mp3',
    duration: 42,
    kind: 'audio',
    accent: '#7C3AED',
    secondary: '#312E81',
    subtitle: 'Audio bed',
  },
];

const INITIAL_VIDEO_CLIPS: VideoClip[] = [
  {
    id: 'v1',
    track: 'video',
    name: 'Reaction Cut 01',
    start: 0,
    duration: 38,
    scene: 'portrait-studio',
    accent: '#9A6B52',
    secondary: '#1B1917',
    subtitle: 'Portrait reaction frame',
    speed: 1,
    opacity: 100,
    muted: false,
    transition: 'none',
    transitionDuration: 1.0,
  },
  {
    id: 'v2',
    track: 'video',
    name: 'Canyon Sequence',
    start: 38,
    duration: 34,
    scene: 'cinematic-cut',
    accent: '#7C3AED',
    secondary: '#18181B',
    subtitle: 'Cinematic mid-scene',
    speed: 1,
    opacity: 100,
    muted: false,
    transition: 'cross-fade',
    transitionDuration: 1.2,
  },
  {
    id: 'v3',
    track: 'video',
    name: 'Dusk Finale',
    start: 72,
    duration: 35,
    scene: 'mountain-dusk',
    accent: '#3B82F6',
    secondary: '#0F172A',
    subtitle: 'Wide scenic outro',
    speed: 1,
    opacity: 100,
    muted: false,
    transition: 'soft-wipe-right',
    transitionDuration: 1.2,
  },
];

const INITIAL_SHAPE: ActiveShapeState = {
  id: 'shape-square-2',
  shapeId: 'square',
  name: 'Square 2',
  start: 0,
  duration: 5,
  fillMode: 'solid',
  fillColor: '#FAFF00',
  fillGradient: ['#FAFF00', '#FF8A00'],
  fillOpacity: 100,
  strokeStyle: 'none',
  strokeMode: 'solid',
  strokeColor: '#FFFFFF',
  strokeOpacity: 100,
  cornerRadius: 20,
  rotation: 0,
  scale: 1,
  flipX: false,
  flipY: false,
  offsetX: 0,
  offsetY: 0,
  animation: 'none',
  effect: 'none',
};

const INITIAL_CAPTIONS = [
  { id: 'c1', start: 0, end: 18, text: 'Wait—did you just see what happened in that scene?' },
  { id: 'c2', start: 18, end: 42, text: 'Let us slow that down and break down every frame.' },
  { id: 'c3', start: 42, end: 76, text: 'Notice the lighting shift right before the transition hits.' },
  { id: 'c4', start: 76, end: 107, text: 'Drop a comment below if you caught the detail on the first watch.' },
];

const FILTER_PRESETS = [
  { id: 'natural', label: 'Natural', brightness: 100, contrast: 100, saturation: 100, swatch: 'linear-gradient(135deg,#334155,#94A3B8)' },
  { id: 'cinema', label: 'Cinema', brightness: 96, contrast: 118, saturation: 112, swatch: 'linear-gradient(135deg,#0F172A,#6D28D9)' },
  { id: 'warm', label: 'Warm', brightness: 104, contrast: 106, saturation: 122, swatch: 'linear-gradient(135deg,#7C2D12,#F59E0B)' },
  { id: 'mono', label: 'Noir', brightness: 100, contrast: 125, saturation: 0, swatch: 'linear-gradient(135deg,#09090B,#71717A)' },
];

/* -------------------------------------------------------------------------- */
/* Custom Icons matching reference chrome                                     */
/* -------------------------------------------------------------------------- */

function StudioLayeredLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <rect x="4" y="5" width="20" height="6" rx="3" fill="#6D28D9" />
      <rect x="2.5" y="11" width="23" height="6" rx="3" fill="#8B5CF6" />
      <rect x="4" y="17" width="20" height="6" rx="3" fill="#A78BFA" />
    </svg>
  );
}

function TransitionsRailIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M5.5 7.5 L11.5 12 L5.5 16.5 Z" fill="currentColor" />
      <path d="M18.5 7.5 L12.5 12 L18.5 16.5 Z" fill="currentColor" />
    </svg>
  );
}

function ContentLibraryIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.65" />
      <path d="M13 11.5h6a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z" fill="white" stroke="currentColor" strokeWidth="1.65" />
      <path d="M15.5 17.5V14l2.5-.5v3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TextSerifIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 6.5V5h14v1.5M12 5v14M9 19h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShapeRailIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="9.5" cy="9.5" r="5" fill="currentColor" opacity="0.72" />
      <rect x="10.5" y="10.5" width="9" height="9" rx="2" fill="currentColor" />
    </svg>
  );
}

function AnimateRailIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
      <circle cx="11.5" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" opacity="0.75" />
      <circle cx="15" cy="12" r="4.8" fill="currentColor" />
    </svg>
  );
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function formatPreciseClock(sec: number): string {
  const clamped = Math.max(0, sec);
  const m = Math.floor(clamped / 60);
  const s = Math.floor(clamped % 60);
  const cs = Math.round((clamped - Math.floor(clamped)) * 100);
  const safeCs = cs >= 100 ? 99 : cs;
  return `${m}:${String(s).padStart(2, '0')}.${String(safeCs).padStart(2, '0')}`;
}

/* -------------------------------------------------------------------------- */
/* Stylized Portrait & Scenic Filmstrip Frames (Zero External URLs)           */
/* -------------------------------------------------------------------------- */

const FILMSTRIP_PALETTES = [
  { bg: '#26201D', skin: '#C48D72', hair: '#2D1D17', shirt: '#E5E7EB', pose: 0 },
  { bg: '#1F1B18', skin: '#B97F64', hair: '#251713', shirt: '#D4D4D8', pose: 1 },
  { bg: '#2C2420', skin: '#C9957B', hair: '#33221B', shirt: '#F3F4F6', pose: 2 },
  { bg: '#322922', skin: '#BE8468', hair: '#2B1D17', shirt: '#E4E4E7', pose: 3 },
  { bg: '#221E1B', skin: '#C58F73', hair: '#231612', shirt: '#CBD5E1', pose: 1 },
  { bg: '#3A2E26', skin: '#CA977E', hair: '#3B2820', shirt: '#E5E7EB', pose: 2 },
];

function FilmstripFrame({ index, scene }: { index: number; scene: VideoClip['scene'] }) {
  const p = FILMSTRIP_PALETTES[index % FILMSTRIP_PALETTES.length];
  if (scene === 'mountain-dusk') {
    return (
      <svg viewBox="0 0 64 56" className="w-[46px] h-full shrink-0 block border-r border-black/35" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`fs-m-${index}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="60%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="64" height="56" fill={`url(#fs-m-${index})`} />
        <path d={`M0 40 L${18 + (index % 3) * 4} 22 L38 35 L54 18 L64 28 L64 56 L0 56 Z`} fill="#1E1B4B" />
        <path d="M0 48 L24 38 L46 46 L64 36 L64 56 L0 56 Z" fill="#0F172A" />
      </svg>
    );
  }

  if (scene === 'cinematic-cut') {
    return (
      <svg viewBox="0 0 64 56" className="w-[46px] h-full shrink-0 block border-r border-black/35" preserveAspectRatio="none">
        <rect width="64" height="56" fill={index % 2 === 0 ? '#3E2D24' : '#2E2520'} />
        <rect x="0" y="0" width="64" height="26" fill={index % 3 === 0 ? '#8B6D5C' : '#6B5548'} fillOpacity="0.45" />
        <ellipse cx={30 + (index % 3) * 3} cy="24" rx="11" ry="13" fill={p.hair} />
        <ellipse cx={30 + (index % 3) * 3} cy="26" rx="8.5" ry="10.5" fill={p.skin} />
        <path d="M14 56 C16 40 48 40 50 56 Z" fill={index % 2 === 0 ? '#D6D3D1' : '#57534E'} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 56" className="w-[46px] h-full shrink-0 block border-r border-black/35" preserveAspectRatio="none">
      <rect width="64" height="56" fill={p.bg} />
      {/* Warm backlight */}
      <rect x="8" y="0" width="48" height="32" fill="#785A46" fillOpacity="0.28" />
      {/* Hair silhouette */}
      <path
        d={`M${17 + p.pose} 26 C${15 + p.pose} 8 ${47 + p.pose} 8 ${45 + p.pose} 26 C${43 + p.pose} 32 ${19 + p.pose} 32 ${17 + p.pose} 26 Z`}
        fill={p.hair}
      />
      {/* Face */}
      <ellipse cx={31 + p.pose} cy="25" rx="9" ry="11.5" fill={p.skin} />
      {/* Eyes & expressive mouth */}
      <circle cx={27.5 + p.pose} cy="23" r="1.2" fill="#1F1612" />
      <circle cx={34.5 + p.pose} cy="23" r="1.2" fill="#1F1612" />
      <ellipse cx={31 + p.pose} cy="30" rx={index % 2 === 0 ? 2.6 : 1.8} ry={index % 2 === 0 ? 3 : 1.6} fill="#3B1D1A" />
      {/* White crewneck tee */}
      <path d="M13 56 C15 41 47 41 49 56 Z" fill={p.shirt} />
      <path d="M25 42 Q31 48 37 42" stroke="#9CA3AF" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Studio Component                                                      */
/* -------------------------------------------------------------------------- */

export function VideoEditorStudio({
  onBackHome,
  onOpenToolList,
}: {
  onBackHome: () => void;
  onOpenToolList: () => void;
}) {
  const [projectName, setProjectName] = useState('Video Project 14');
  const [editingTitle, setEditingTitle] = useState(false);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [offlineSyncMuted, setOfflineSyncMuted] = useState(true);

  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
  const [bgMenuOpen, setBgMenuOpen] = useState(false);
  const [canvasBg, setCanvasBg] = useState('#000000');

  // Default to "Content library" open on left to showcase Featured, All content & Shapes collections
  const [leftTab, setLeftTab] = useState<LeftTab>('content');
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(true);
  const [rightDrawer, setRightDrawer] = useState<RightDrawerTab>(null);

  const [mediaAssets, setMediaAssets] = useState<MediaAssetItem[]>(INITIAL_MEDIA_ASSETS);
  const [videoClips, setVideoClips] = useState<VideoClip[]>([]);
  const [textClips, setTextClips] = useState<TextClip[]>([]);
  const [audioClips, setAudioClips] = useState<AudioClip[]>([]);
  const [activeShape, setActiveShape] = useState<ActiveShapeState | null>(INITIAL_SHAPE);
  const [shapeSelected, setShapeSelected] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [captions, setCaptions] = useState(INITIAL_CAPTIONS);

  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [dragOverClipId, setDragOverClipId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(3.15);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timelineZoom, setTimelineZoom] = useState(1);
  const [timelineCompact, setTimelineCompact] = useState(false);
  const [stageFullscreen, setStageFullscreen] = useState(false);

  const [grading, setGrading] = useState<ColorGrading>({
    preset: 'natural',
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
  });

  // Popovers & Modals
  const [recordModal, setRecordModal] = useState<RecordCreateAction | null>(null);
  const [ttsScript, setTtsScript] = useState('Welcome back to Video Project 14. Let us walk through this quick edit.');
  const [ttsVoice, setTtsVoice] = useState('Aria (Natural)');
  const [shareOpen, setShareOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportQuality, setExportQuality] = useState<'480p' | '720p' | '1080p' | '4k'>('1080p');
  const [exportProgress, setExportProgress] = useState<number | null>(null);
  const [exportDone, setExportDone] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [fpsSetting, setFpsSetting] = useState<30 | 60>(30);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Undo / Redo History
  const [history, setHistory] = useState<EditorSnapshot[]>([
    { videoClips: [], textClips: [], audioClips: [] },
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const mediaElMapRef = useRef<Map<string, HTMLVideoElement | HTMLImageElement>>(new Map());
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const isShapeOnlyMode = Boolean(
    activeShape &&
      videoClips.length === 0 &&
      textClips.length === 0 &&
      audioClips.length === 0
  );

  const totalDuration = useMemo(() => {
    if (isShapeOnlyMode && activeShape) {
      return Math.max(5, activeShape.start + activeShape.duration);
    }
    const vEnd = videoClips.reduce((m, c) => Math.max(m, c.start + c.duration), 0);
    const tEnd = textClips.reduce((m, c) => Math.max(m, c.start + c.duration), 0);
    const aEnd = audioClips.reduce((m, c) => Math.max(m, c.start + c.duration), 0);
    const sEnd = activeShape ? activeShape.start + activeShape.duration : 0;
    return Math.max(107, vEnd, tEnd, aEnd, sEnd);
  }, [isShapeOnlyMode, activeShape, videoClips, textClips, audioClips]);

  const timelineScaleDuration = isShapeOnlyMode
    ? Math.max(9.2, totalDuration + 4.2)
    : totalDuration;

  const updateActiveShape = useCallback((patch: Partial<ActiveShapeState>) => {
    setActiveShape((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const handleSelectBasicShape = useCallback(
    (def: BasicShapeDef, outlined?: boolean) => {
      setActiveShape((prev) => ({
        id: `shape-${def.id}-${Date.now()}`,
        shapeId: def.id,
        name: def.name,
        start: 0,
        duration: prev?.duration ?? 5,
        fillMode: 'solid',
        fillColor: outlined ? 'none' : prev?.fillColor && prev.fillColor !== 'none' ? prev.fillColor : '#FAFF00',
        fillGradient: prev?.fillGradient ?? ['#FAFF00', '#FF8A00'],
        fillOpacity: 100,
        strokeStyle: outlined ? 'medium' : prev?.strokeStyle ?? 'none',
        strokeMode: 'solid',
        strokeColor: prev?.strokeColor ?? '#FFFFFF',
        strokeOpacity: 100,
        cornerRadius: def.defaultCornerRadius ?? 0,
        rotation: 0,
        scale: 1,
        flipX: false,
        flipY: false,
        offsetX: 0,
        offsetY: 0,
        animation: 'none',
        effect: 'none',
      }));
      setShapeSelected(true);
      setSelectedClipId(null);
      setCurrentTime(3.15);
      showToast(`Added "${def.name}" shape to stage`);
    },
    [showToast]
  );

  const commitHistory = useCallback(
    (nextV: VideoClip[], nextT: TextClip[], nextA: AudioClip[]) => {
      setVideoClips(nextV);
      setTextClips(nextT);
      setAudioClips(nextA);
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        return [...sliced, { videoClips: nextV, textClips: nextT, audioClips: nextA }];
      });
      setHistoryIndex((idx) => idx + 1);
    },
    [historyIndex]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const prev = history[historyIndex - 1];
    setVideoClips(prev.videoClips);
    setTextClips(prev.textClips);
    setAudioClips(prev.audioClips);
    setHistoryIndex((i) => i - 1);
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const next = history[historyIndex + 1];
    setVideoClips(next.videoClips);
    setTextClips(next.textClips);
    setAudioClips(next.audioClips);
    setHistoryIndex((i) => i + 1);
  }, [history, historyIndex]);

  const selectedVideoClip = useMemo(
    () => videoClips.find((c) => c.id === selectedClipId) ?? null,
    [videoClips, selectedClipId]
  );

  const selectedTextClip = useMemo(
    () => textClips.find((c) => c.id === selectedClipId) ?? null,
    [textClips, selectedClipId]
  );

  /* ------------------------------------------------------------------------ */
  /* Playback Loop                                                            */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, totalDuration]);

  /* ------------------------------------------------------------------------ */
  /* Keyboard Shortcuts                                                       */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => {
          if (!p && currentTime >= totalDuration - 0.1) setCurrentTime(0);
          return !p;
        });
      } else if (e.key === 'ArrowLeft') {
        setCurrentTime((t) => Math.max(0, t - 5));
      } else if (e.key === 'ArrowRight') {
        setCurrentTime((t) => Math.min(totalDuration, t + 5));
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentTime, totalDuration, handleUndo, handleRedo]);

  /* ------------------------------------------------------------------------ */
  /* Canvas Preview Renderer                                                  */
  /* ------------------------------------------------------------------------ */

  const drawSceneToCtx = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      clip: VideoClip,
      localTime: number,
      w: number,
      h: number
    ) => {
      ctx.save();
      ctx.fillStyle = canvasBg;
      ctx.fillRect(0, 0, w, h);

      if (clip.scene === 'uploaded') {
        const el = mediaElMapRef.current.get(clip.id);
        if (el) {
          const naturalW =
            el instanceof HTMLVideoElement ? el.videoWidth : el.naturalWidth;
          const naturalH =
            el instanceof HTMLVideoElement ? el.videoHeight : el.naturalHeight;
          if (naturalW && naturalH) {
            const scale = Math.min(w / naturalW, h / naturalH);
            const dw = naturalW * scale;
            const dh = naturalH * scale;
            ctx.drawImage(el, (w - dw) / 2, (h - dh) / 2, dw, dh);
            ctx.restore();
            return;
          }
        }
      }

      if (clip.scene === 'portrait-studio') {
        // Matches the screenshot's vertical portrait centered inside a sleek 16:9 black cinema frame
        const frameW = Math.min(w * 0.34, h * 0.62);
        const frameX = (w - frameW) / 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(frameX, 0, frameW, h);
        ctx.clip();

        // Warm interior backdrop
        const bgGrad = ctx.createLinearGradient(frameX, 0, frameX + frameW, h);
        bgGrad.addColorStop(0, '#44372E');
        bgGrad.addColorStop(0.5, '#2E2520');
        bgGrad.addColorStop(1, '#1A1614');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(frameX, 0, frameW, h);

        // Soft sunlit wall glow on left edge of portrait frame
        const glow = ctx.createRadialGradient(
          frameX + frameW * 0.25,
          h * 0.22,
          10,
          frameX + frameW * 0.25,
          h * 0.22,
          frameW * 0.75
        );
        glow.addColorStop(0, 'rgba(214, 179, 146, 0.32)');
        glow.addColorStop(1, 'rgba(214, 179, 146, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(frameX, 0, frameW, h);

        const cx = frameX + frameW / 2;
        const bob = Math.sin(localTime * 1.4) * 3.5;

        // Shoulders & crisp light crewneck t-shirt
        ctx.fillStyle = '#D6D9DF';
        ctx.beginPath();
        ctx.ellipse(cx, h * 1.03 + bob, frameW * 0.56, h * 0.33, 0, Math.PI, 0, false);
        ctx.fill();

        // Subtle collar shadow
        ctx.strokeStyle = '#9CA3AF';
        ctx.lineWidth = Math.max(2, h * 0.01);
        ctx.beginPath();
        ctx.arc(cx, h * 0.72 + bob, frameW * 0.16, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        // Neck
        ctx.fillStyle = '#AD785E';
        ctx.fillRect(cx - frameW * 0.11, h * 0.54 + bob, frameW * 0.22, h * 0.21);

        // Back wavy hair volume
        ctx.fillStyle = '#2A1B16';
        ctx.beginPath();
        ctx.ellipse(cx, h * 0.35 + bob, frameW * 0.37, h * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Face oval with soft directional studio shading
        const faceGrad = ctx.createLinearGradient(cx - frameW * 0.24, h * 0.2, cx + frameW * 0.24, h * 0.56);
        faceGrad.addColorStop(0, '#CE9A80');
        faceGrad.addColorStop(0.65, '#B67E63');
        faceGrad.addColorStop(1, '#8F5E48');
        ctx.fillStyle = faceGrad;
        ctx.beginPath();
        ctx.ellipse(cx, h * 0.4 + bob, frameW * 0.24, h * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Parted curtain hair strands
        ctx.fillStyle = '#211511';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14 + bob);
        ctx.quadraticCurveTo(cx - frameW * 0.26, h * 0.14 + bob, cx - frameW * 0.31, h * 0.42 + bob);
        ctx.quadraticCurveTo(cx - frameW * 0.2, h * 0.26 + bob, cx - frameW * 0.04, h * 0.24 + bob);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14 + bob);
        ctx.quadraticCurveTo(cx + frameW * 0.28, h * 0.14 + bob, cx + frameW * 0.32, h * 0.43 + bob);
        ctx.quadraticCurveTo(cx + frameW * 0.2, h * 0.26 + bob, cx + frameW * 0.04, h * 0.24 + bob);
        ctx.closePath();
        ctx.fill();

        // Eyebrows
        ctx.strokeStyle = '#1E120F';
        ctx.lineWidth = Math.max(3, h * 0.012);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - frameW * 0.15, h * 0.33 + bob);
        ctx.quadraticCurveTo(cx - frameW * 0.09, h * 0.31 + bob, cx - frameW * 0.03, h * 0.335 + bob);
        ctx.moveTo(cx + frameW * 0.03, h * 0.335 + bob);
        ctx.quadraticCurveTo(cx + frameW * 0.09, h * 0.31 + bob, cx + frameW * 0.15, h * 0.33 + bob);
        ctx.stroke();

        // Eyes
        const eyeY = h * 0.385 + bob;
        const eyeOffset = frameW * 0.095;
        for (const dir of [-1, 1]) {
          ctx.fillStyle = '#F8FAFC';
          ctx.beginPath();
          ctx.ellipse(cx + dir * eyeOffset, eyeY, frameW * 0.046, h * 0.022, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#241814';
          ctx.beginPath();
          ctx.arc(cx + dir * eyeOffset, eyeY, frameW * 0.024, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(cx + dir * eyeOffset - 2, eyeY - 2, Math.max(1.5, frameW * 0.007), 0, Math.PI * 2);
          ctx.fill();
        }

        // Nose bridge highlight
        ctx.strokeStyle = 'rgba(72, 42, 31, 0.45)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.39 + bob);
        ctx.lineTo(cx - 2, h * 0.46 + bob);
        ctx.quadraticCurveTo(cx, h * 0.475 + bob, cx + 6, h * 0.465 + bob);
        ctx.stroke();

        // Surprised expression mouth
        ctx.fillStyle = '#381B18';
        ctx.beginPath();
        ctx.ellipse(cx, h * 0.535 + bob, frameW * 0.052, h * 0.036, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9D6153';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.restore();
      } else if (clip.scene === 'cinematic-cut') {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#18181B');
        g.addColorStop(0.5, '#3B1D60');
        g.addColorStop(1, '#111827');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        // Soft animated light ribbon
        const shift = (localTime * 48) % w;
        const orb = ctx.createRadialGradient(
          (w * 0.3 + shift) % w,
          h * 0.4,
          10,
          (w * 0.3 + shift) % w,
          h * 0.4,
          w * 0.45
        );
        orb.addColorStop(0, 'rgba(167, 139, 250, 0.45)');
        orb.addColorStop(1, 'rgba(167, 139, 250, 0)');
        ctx.fillStyle = orb;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.font = `700 ${Math.round(h * 0.06)}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(clip.name, w / 2, h * 0.5);
        ctx.fillStyle = 'rgba(226,232,240,0.75)';
        ctx.font = `500 ${Math.round(h * 0.032)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(clip.subtitle, w / 2, h * 0.58);
      } else {
        // Mountain dusk vista matching transition preview artwork
        const sky = ctx.createLinearGradient(0, 0, w, h);
        sky.addColorStop(0, '#312E81');
        sky.addColorStop(0.52, '#8B7EC8');
        sky.addColorStop(1, '#CBD5F5');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        const drift = Math.sin(localTime * 0.5) * 18;
        ctx.fillStyle = '#2A325C';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.72);
        ctx.lineTo(w * 0.22 + drift, h * 0.44);
        ctx.lineTo(w * 0.45, h * 0.62);
        ctx.lineTo(w * 0.68 - drift, h * 0.38);
        ctx.lineTo(w, h * 0.58);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#111834';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.82);
        ctx.lineTo(w * 0.3, h * 0.62);
        ctx.lineTo(w * 0.6, h * 0.78);
        ctx.lineTo(w * 0.85, h * 0.58);
        ctx.lineTo(w, h * 0.7);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    },
    [canvasBg]
  );

  const renderFrame = useCallback(
    (time: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dims = ASPECT_DIMENSIONS[aspectRatio];
      if (canvas.width !== dims.w || canvas.height !== dims.h) {
        canvas.width = dims.w;
        canvas.height = dims.h;
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = canvasBg;
      ctx.fillRect(0, 0, w, h);

      const sorted = [...videoClips].sort((a, b) => a.start - b.start);
      const activeIndex = sorted.findIndex(
        (c) => time >= c.start && time <= c.start + c.duration
      );
      const activeClip = activeIndex >= 0 ? sorted[activeIndex] : sorted[sorted.length - 1];

      if (activeClip) {
        ctx.save();
        ctx.filter = `brightness(${grading.brightness}%) contrast(${grading.contrast}%) saturate(${grading.saturation}%) blur(${grading.blur}px)`;

        const localTime = Math.max(0, time - activeClip.start);
        const transDur = activeClip.transitionDuration || 1.0;

        if (
          activeClip.transition !== 'none' &&
          localTime < transDur &&
          activeIndex > 0
        ) {
          const prevClip = sorted[activeIndex - 1];
          const progress = Math.max(0, Math.min(1, localTime / transDur));

          renderCanvasTransition(
            ctx,
            w,
            h,
            activeClip.transition,
            progress,
            (c) => drawSceneToCtx(c, prevClip, prevClip.duration, w, h),
            (c) => drawSceneToCtx(c, activeClip, localTime, w, h)
          );
        } else {
          drawSceneToCtx(ctx, activeClip, localTime, w, h);
        }
        ctx.restore();
      }

      // Render active styled text overlays
      textClips
        .filter((t) => time >= t.start && time <= t.start + t.duration)
        .forEach((t) => {
          ctx.save();
          const v = t.variant || 'plain';
          const yPx = (t.yPos / 100) * h;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          if (v === 'button') {
            ctx.font = `700 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            const tw = ctx.measureText(t.text).width;
            const bw = tw + 72;
            const bh = t.fontSize * 1.65;
            ctx.shadowColor = 'rgba(0,0,0,0.32)';
            ctx.shadowBlur = 18;
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.roundRect(w / 2 - bw / 2, yPx - bh / 2, bw, bh, bh / 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#111827';
            ctx.fillText(t.text, w / 2, yPx);
          } else if (v === 'pride') {
            ctx.font = `900 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            const colors = ['#F43F5E', '#FB923C', '#FACC15', '#4ADE80', '#60A5FA'];
            colors.forEach((col, i) => {
              const off = (colors.length - i) * 3.5;
              ctx.fillStyle = col;
              ctx.fillText(t.text, w / 2 - off, yPx + off);
            });
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#1E293B';
            ctx.lineWidth = 3;
            ctx.strokeText(t.text, w / 2, yPx);
            ctx.fillText(t.text, w / 2, yPx);
          } else if (v === 'outline' || v === 'bubble') {
            ctx.font = `900 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.lineJoin = 'round';
            ctx.lineWidth = 8;
            ctx.strokeStyle = v === 'bubble' ? '#365314' : '#111827';
            ctx.strokeText(t.text, w / 2, yPx);
            ctx.fillStyle = v === 'bubble' ? '#B5F44A' : t.color;
            ctx.fillText(t.text, w / 2, yPx);
          } else if (v === 'glow') {
            ctx.font = `900 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.shadowColor = '#EF4444';
            ctx.shadowBlur = 24;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 3;
            ctx.strokeText(t.text, w / 2, yPx);
            ctx.shadowBlur = 10;
            ctx.strokeText(t.text, w / 2, yPx);
          } else if (v === 'retro') {
            ctx.font = `900 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            ['#2563EB', '#EF4444', '#FB923C', '#FACC15'].forEach((col, i) => {
              ctx.fillStyle = col;
              ctx.fillText(t.text, w / 2, yPx + (4 - i) * 5);
            });
            ctx.fillStyle = '#18181B';
            ctx.fillText(t.text, w / 2, yPx);
          } else if (v === 'framed') {
            ctx.font = `700 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            const tw = ctx.measureText(t.text).width;
            const bw = tw + 64;
            const bh = t.fontSize * 1.85;
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.fillRect(w / 2 - bw / 2, yPx - bh / 2, bw, bh);
            ctx.strokeStyle = '#F49797';
            ctx.lineWidth = 4;
            ctx.strokeRect(w / 2 - bw / 2, yPx - bh / 2, bw, bh);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(t.text, w / 2, yPx);
          } else if (v === 'rapid' || v === 'blue-banner') {
            ctx.font = `800 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            const bh = t.fontSize * 1.75;
            ctx.fillStyle = '#3B82F6';
            ctx.fillRect(0, yPx - bh / 2, w, bh);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(t.text, w / 2, yPx);
          } else if (v === 'lower-min' || v === 'plunging-left' || v === 'lower-split' || v === 'lower-teal') {
            ctx.textAlign = 'left';
            const lx = w * 0.08;
            ctx.font = `700 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            const tw = ctx.measureText(t.text).width;
            const barColor =
              v === 'lower-min'
                ? '#FACC15'
                : v === 'lower-split'
                  ? '#6D4AFF'
                  : v === 'lower-teal'
                    ? '#228B7A'
                    : '#3B82F6';
            ctx.fillStyle = v === 'lower-teal' ? '#228B7A' : 'rgba(15, 23, 42, 0.85)';
            ctx.fillRect(lx, yPx - t.fontSize * 0.9, tw + 44, t.fontSize * 1.9);
            ctx.fillStyle = barColor;
            ctx.fillRect(lx, yPx - t.fontSize * 0.9, 8, t.fontSize * 1.9);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(t.text, lx + 22, yPx - (t.subtext ? t.fontSize * 0.25 : 0));
            if (t.subtext) {
              ctx.font = `500 ${Math.round(t.fontSize * 0.55)}px "Plus Jakarta Sans", sans-serif`;
              ctx.fillStyle = v === 'lower-min' ? '#FACC15' : 'rgba(255,255,255,0.8)';
              ctx.fillText(t.subtext, lx + 22, yPx + t.fontSize * 0.48);
            }
          } else if (v === 'meme') {
            ctx.font = `900 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.fillStyle = 'rgba(0,0,0,0.82)';
            ctx.fillRect(0, 0, w, t.fontSize * 1.8);
            ctx.fillRect(0, h - t.fontSize * 1.8, w, t.fontSize * 1.8);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(t.text.toUpperCase(), w / 2, t.fontSize * 0.9);
            ctx.fillText((t.subtext || 'TEXT').toUpperCase(), w / 2, h - t.fontSize * 0.9);
          } else if (v === 'rating') {
            ctx.font = `700 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(t.text, w / 2, yPx - t.fontSize * 0.6);
            ctx.font = `700 ${t.fontSize}px sans-serif`;
            ctx.fillStyle = '#F59E0B';
            ctx.fillText('★★★★☆', w / 2, yPx + t.fontSize * 0.35);
          } else if (v === 'mirror' || v === 'intro-mirror' || v === 'bouncing' || v === 'funky' || v === 'modern' || v === 'quote') {
            ctx.font = `800 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(t.text, w / 2, yPx - (t.subtext ? t.fontSize * 0.45 : 0));
            if (v === 'mirror' || v === 'intro-mirror') {
              ctx.fillStyle = v === 'mirror' ? '#F59E0B' : 'rgba(255,255,255,0.5)';
              ctx.fillRect(w / 2 - 140, yPx + 4, 280, 5);
            }
            if (t.subtext) {
              ctx.font = `600 ${Math.round(t.fontSize * 0.56)}px "Plus Jakarta Sans", sans-serif`;
              ctx.fillStyle = v === 'bouncing' ? '#F59E0B' : 'rgba(255,255,255,0.88)';
              ctx.fillText(t.subtext, w / 2, yPx + t.fontSize * 0.55);
            }
          } else {
            ctx.font =
              v === 'typewriter' || v === 'timer'
                ? `600 ${t.fontSize}px "JetBrains Mono", monospace`
                : `700 ${t.fontSize}px "Plus Jakarta Sans", sans-serif`;
            const metrics = ctx.measureText(t.text);
            const padX = 24;
            const boxH = t.fontSize * 1.45;
            if (v === 'box') {
              ctx.fillStyle = '#000000';
              ctx.fillRect(
                w / 2 - metrics.width / 2 - padX,
                yPx - boxH / 2,
                metrics.width + padX * 2,
                boxH
              );
            } else {
              ctx.fillStyle = 'rgba(0,0,0,0.45)';
              ctx.beginPath();
              ctx.roundRect(
                w / 2 - metrics.width / 2 - padX,
                yPx - boxH / 2,
                metrics.width + padX * 2,
                boxH,
                10
              );
              ctx.fill();
            }
            ctx.fillStyle = t.color;
            ctx.fillText(t.text, w / 2, yPx);
          }

          ctx.restore();
        });

      // Render live captions if toggled on
      if (captionsEnabled) {
        const cap = captions.find((c) => time >= c.start && time <= c.end);
        if (cap) {
          ctx.save();
          const fontSize = Math.round(h * 0.036);
          ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const textW = ctx.measureText(cap.text).width;
          const padX = 20;
          const boxH = fontSize * 1.7;
          const cy = h * 0.89;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
          ctx.beginPath();
          ctx.roundRect(w / 2 - textW / 2 - padX, cy - boxH / 2, textW + padX * 2, boxH, 8);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(cap.text, w / 2, cy);
          ctx.restore();
        }
      }
    },
    [aspectRatio, canvasBg, videoClips, textClips, captionsEnabled, captions, grading, drawSceneToCtx]
  );

  useEffect(() => {
    renderFrame(currentTime);
  }, [currentTime, renderFrame]);

  /* ------------------------------------------------------------------------ */
  /* Editing Actions                                                          */
  /* ------------------------------------------------------------------------ */

  const handleUploadMedia = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const kind: MediaAssetItem['kind'] = file.type.startsWith('audio')
      ? 'audio'
      : file.type.startsWith('image')
        ? 'image'
        : 'video';
    const id = `up-${Date.now()}`;
    const newAsset: MediaAssetItem = {
      id,
      name: file.name,
      duration: 12,
      kind,
      accent: '#7C3AED',
      secondary: '#1E1B4B',
      subtitle: 'Imported file',
      url,
    };
    setMediaAssets((prev) => [newAsset, ...prev]);

    if (kind === 'image') {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        mediaElMapRef.current.set(id, img);
        renderFrame(currentTime);
      };
    } else if (kind === 'video') {
      const vid = document.createElement('video');
      vid.src = url;
      vid.muted = true;
      vid.playsInline = true;
      mediaElMapRef.current.set(id, vid);
    }

    showToast(`Imported ${file.name}`);
    e.target.value = '';
  };

  const handleAddMediaClip = (asset: MediaAssetItem) => {
    if (asset.kind === 'audio') {
      const start = audioClips.reduce((m, c) => Math.max(m, c.start + c.duration), 0);
      const next: AudioClip = {
        id: `a-${Date.now()}`,
        track: 'audio',
        name: asset.name,
        start,
        duration: asset.duration,
        volume: 85,
        muted: false,
      };
      commitHistory(videoClips, textClips, [...audioClips, next]);
      showToast(`Added "${asset.name}" to audio track`);
      return;
    }

    const start = videoClips.reduce((m, c) => Math.max(m, c.start + c.duration), 0);
    const id = asset.url ? asset.id : `v-${Date.now()}`;
    const next: VideoClip = {
      id,
      track: 'video',
      name: asset.name.replace(/\.\w+$/, ''),
      start,
      duration: asset.duration,
      scene: asset.url ? 'uploaded' : 'cinematic-cut',
      accent: asset.accent,
      secondary: asset.secondary,
      subtitle: asset.subtitle,
      speed: 1,
      opacity: 100,
      muted: false,
      transition: 'cross-fade',
      transitionDuration: 1.0,
      videoUrl: asset.kind === 'video' ? asset.url : undefined,
      imageUrl: asset.kind === 'image' ? asset.url : undefined,
    };
    commitHistory([...videoClips, next], textClips, audioClips);
    setSelectedClipId(next.id);
    showToast(`Added "${next.name}" to timeline`);
  };

  const handleAddTextClip = (preset?: Partial<TextStylePreset>) => {
    const start = Math.min(currentTime, Math.max(0, totalDuration - 12));
    const next: TextClip = {
      id: `t-${Date.now()}`,
      track: 'text',
      name: preset?.label || preset?.text || 'Title overlay',
      text: preset?.text || 'Your title here',
      subtext: preset?.subtext,
      variant: preset?.variant || 'plain',
      start,
      duration: 14,
      fontSize: preset?.fontSize ?? 48,
      color: preset?.color ?? '#FFFFFF',
      yPos: preset?.yPos ?? 50,
    };
    commitHistory(videoClips, [...textClips, next], audioClips);
    setSelectedClipId(next.id);
    setCurrentTime(start + 1);
    setRightDrawer('clip');
    showToast(`Added "${next.name}" to timeline`);
  };

  const handleAddAudioClip = (preset?: { name: string; duration: number }) => {
    const start = audioClips.reduce((m, c) => Math.max(m, c.start + c.duration), 0);
    const next: AudioClip = {
      id: `a-${Date.now()}`,
      track: 'audio',
      name: preset?.name || 'Background Track',
      start,
      duration: preset?.duration ?? 24,
      volume: 80,
      muted: false,
    };
    commitHistory(videoClips, textClips, [...audioClips, next]);
    setSelectedClipId(next.id);
    showToast(`Added "${next.name}"`);
  };

  const handleSplitAtPlayhead = () => {
    const target = videoClips.find(
      (c) => currentTime > c.start + 1 && currentTime < c.start + c.duration - 1
    );
    if (!target) {
      showToast('Move playhead inside a clip to split');
      return;
    }
    const leftDur = Number((currentTime - target.start).toFixed(2));
    const rightDur = Number((target.duration - leftDur).toFixed(2));
    const first: VideoClip = { ...target, duration: leftDur };
    const second: VideoClip = {
      ...target,
      id: `v-${Date.now()}`,
      name: `${target.name} (Part 2)`,
      start: currentTime,
      duration: rightDur,
      transition: 'none',
    };
    const next = videoClips
      .flatMap((c) => (c.id === target.id ? [first, second] : [c]))
      .sort((a, b) => a.start - b.start);
    commitHistory(next, textClips, audioClips);
    setSelectedClipId(second.id);
    showToast(`Split clip at ${formatClock(currentTime)}`);
  };

  const handleDeleteSelected = () => {
    if (shapeSelected && activeShape) {
      setActiveShape(null);
      setShapeSelected(false);
      if (rightDrawer === 'shape' || rightDrawer === 'animate' || rightDrawer === 'effects') {
        setRightDrawer(null);
      }
      showToast('Removed shape from timeline');
      return;
    }
    if (!selectedClipId) return;
    if (videoClips.some((c) => c.id === selectedClipId)) {
      if (videoClips.length <= 1) {
        commitHistory([], textClips, audioClips);
        setSelectedClipId(null);
        showToast('Removed video clip');
        return;
      }
      const remaining = videoClips.filter((c) => c.id !== selectedClipId);
      let cursor = 0;
      const compacted = remaining.map((c) => {
        const updated = { ...c, start: cursor };
        cursor += c.duration;
        return updated;
      });
      commitHistory(compacted, textClips, audioClips);
      setSelectedClipId(compacted[0]?.id ?? null);
      showToast('Deleted video clip');
      return;
    }
    if (textClips.some((c) => c.id === selectedClipId)) {
      commitHistory(
        videoClips,
        textClips.filter((c) => c.id !== selectedClipId),
        audioClips
      );
      setSelectedClipId(null);
      showToast('Deleted text clip');
      return;
    }
    if (audioClips.some((c) => c.id === selectedClipId)) {
      commitHistory(
        videoClips,
        textClips,
        audioClips.filter((c) => c.id !== selectedClipId)
      );
      setSelectedClipId(null);
      showToast('Deleted audio clip');
    }
  };

  const applyTransitionToClip = (
    transitionId: Exclude<TransitionId, 'none'>,
    explicitClipId?: string
  ) => {
    const sorted = [...videoClips].sort((a, b) => a.start - b.start);
    const targetId =
      explicitClipId ||
      (selectedVideoClip && sorted.findIndex((c) => c.id === selectedVideoClip.id) > 0
        ? selectedVideoClip.id
        : sorted[1]?.id || sorted[0]?.id);
    if (!targetId) return;

    const next = videoClips.map((c) =>
      c.id === targetId ? { ...c, transition: transitionId } : c
    );
    commitHistory(next, textClips, audioClips);
    setSelectedClipId(targetId);

    const updatedClip = next.find((c) => c.id === targetId);
    if (updatedClip) {
      setCurrentTime(Math.min(totalDuration, updatedClip.start + 0.45));
    }
    const label = TRANSITION_BY_ID[transitionId]?.label || transitionId;
    showToast(`Applied "${label}" transition`);
  };

  const handleToggleClipMute = (clipId: string) => {
    const next = videoClips.map((c) =>
      c.id === clipId ? { ...c, muted: !c.muted } : c
    );
    commitHistory(next, textClips, audioClips);
  };

  const handleApplyTemplate = (preset: 'youtube' | 'reel' | 'square' | 'reaction') => {
    if (preset === 'reel') setAspectRatio('9:16');
    else if (preset === 'square') setAspectRatio('1:1');
    else setAspectRatio('16:9');
    setCurrentTime(preset === 'reaction' ? 107 : 0);
    showToast(`Applied ${preset} layout template`);
  };

  const handleCompleteRecordAction = () => {
    if (!recordModal) return;
    if (recordModal === 'tts') {
      handleAddAudioClip({ name: `AI Voiceover (${ttsVoice.split(' ')[0]})`, duration: 16 });
    } else if (recordModal === 'audio') {
      handleAddAudioClip({ name: 'Voice Recording 01', duration: 14 });
    } else {
      const labelMap: Record<Exclude<RecordCreateAction, 'tts' | 'audio'>, string> = {
        'screen-camera': 'Screen & Camera Take',
        camera: 'Webcam Recording',
        screen: 'Screen Capture',
      };
      handleAddMediaClip({
        id: `rec-${Date.now()}`,
        name: labelMap[recordModal],
        duration: 18,
        kind: 'video',
        accent: '#8B5CF6',
        secondary: '#1E1B4B',
        subtitle: 'Recorded capture',
      });
    }
    setRecordModal(null);
  };

  const handleRunExport = () => {
    setExportDone(false);
    setExportProgress(12);
    const step = window.setInterval(() => {
      setExportProgress((prev) => {
        if (prev === null) return null;
        if (prev >= 100) {
          window.clearInterval(step);
          setExportDone(true);
          return 100;
        }
        return Math.min(100, prev + 22);
      });
    }, 240);
  };

  /* ------------------------------------------------------------------------ */
  /* Timeline Scrubbing & Ruler Ticks                                         */
  /* ------------------------------------------------------------------------ */

  const handleTimelineScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nextSec = Math.min(totalDuration, ratio * timelineScaleDuration);
    setCurrentTime(Number(nextSec.toFixed(2)));
  };

  const rulerTicks = useMemo(() => {
    if (isShapeOnlyMode) {
      return [0, 2, 4, 6, 8];
    }
    const step = 15;
    const ticks: number[] = [];
    for (let t = 0; t <= Math.ceil(timelineScaleDuration / step) * step; t += step) {
      if (t <= timelineScaleDuration + 2) ticks.push(t);
    }
    return ticks;
  }, [isShapeOnlyMode, timelineScaleDuration]);

  const playheadPct = Math.max(
    0,
    Math.min(100, (currentTime / timelineScaleDuration) * 100)
  );

  const LEFT_RAIL_TABS: {
    id: LeftTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'media', label: 'My media', icon: Folder },
    { id: 'record', label: 'Record & create', icon: Video },
    { id: 'content', label: 'Content library', icon: ContentLibraryIcon },
    { id: 'templates', label: 'Templates', icon: LayoutGrid },
    { id: 'text', label: 'Text', icon: TextSerifIcon },
    { id: 'transitions', label: 'Transitions', icon: TransitionsRailIcon },
  ];

  const sortedVideoClips = useMemo(
    () => [...videoClips].sort((a, b) => a.start - b.start),
    [videoClips]
  );

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F5F5F7] text-[#1F2328] select-none">
      {/* ==================================================================== */}
      {/* TOP BAR (Exact Clipchamp-style light chrome)                         */}
      {/* ==================================================================== */}
      <header className="h-[52px] shrink-0 px-3 flex items-center justify-between gap-4 bg-[#F5F5F7]">
        {/* Left: App launcher + Brand + Project title dropdown + Offline badge */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            title="Back to TaskConvert Home"
            aria-label="Back to TaskConvert Home"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#374151] hover:bg-[#E5E7EB]/80 transition-colors shrink-0 cursor-pointer"
          >
            <LayoutGrid className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
          >
            <StudioLayeredLogo className="w-5 h-5 shrink-0" />
            <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-[#111827]">
              TaskConvert
            </span>
          </button>

          {/* Project Title Dropdown Pill */}
          <div className="relative flex items-center ml-1">
            {editingTitle ? (
              <input
                type="text"
                autoFocus
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                onBlur={() => setEditingTitle(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setEditingTitle(false);
                }}
                className="w-40 px-2.5 py-1 text-[13px] font-medium bg-white border border-[#7C3AED] rounded-md text-[#111827] focus:outline-none"
              />
            ) : (
              <button
                type="button"
                onClick={() => setProjectMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#EAECEF] hover:bg-[#E1E4E8] text-[13px] font-medium text-[#1F2328] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="max-w-[150px] truncate">{projectName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#4B5563]" />
              </button>
            )}

            {projectMenuOpen && (
              <div className="absolute left-0 top-[calc(100%+6px)] z-40 w-48 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_12px_32px_rgba(15,23,42,0.12)] p-1.5 text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    setProjectMenuOpen(false);
                    setEditingTitle(true);
                  }}
                  className="w-full px-3 py-2 rounded-lg text-left hover:bg-[#F3F4F6] text-[#111827] cursor-pointer"
                >
                  Rename project
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProjectMenuOpen(false);
                    setProjectName(`${projectName} Copy`);
                    showToast('Duplicated project');
                  }}
                  className="w-full px-3 py-2 rounded-lg text-left hover:bg-[#F3F4F6] text-[#111827] cursor-pointer"
                >
                  Make a copy
                </button>
                <div className="my-1 border-t border-[#F1F5F9]" />
                <button
                  type="button"
                  onClick={() => {
                    setProjectMenuOpen(false);
                    onOpenToolList();
                  }}
                  className="w-full px-3 py-2 rounded-lg text-left hover:bg-[#F3F4F6] text-[#4B5563] cursor-pointer"
                >
                  All video tools
                </button>
              </div>
            )}
          </div>

          {/* Local Mode / Cloud Off Icon Button */}
          <button
            type="button"
            onClick={() => {
              setOfflineSyncMuted((v) => !v);
              showToast(
                offlineSyncMuted
                  ? 'Local autosave enabled in browser'
                  : 'Working in local frontend-only mode'
              );
            }}
            title="Local frontend mode"
            aria-label="Local mode indicator"
            className="w-8 h-8 rounded-md bg-[#EAECEF] hover:bg-[#E1E4E8] flex items-center justify-center text-[#374151] transition-colors shrink-0 cursor-pointer"
          >
            <CloudOff className="w-4 h-4" />
          </button>
        </div>

        {/* Right Utility Icons matching screenshot */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenToolList}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-[#1F2328] hover:bg-[#E5E7EB]/75 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#4B5563]" />
            <span>Explore Tools</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            title="Editor settings"
            aria-label="Editor settings"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4B5563] hover:text-[#111827] hover:bg-[#E5E7EB]/75 transition-colors cursor-pointer"
          >
            <Settings className="w-[17px] h-[17px]" />
          </button>

          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            title="Keyboard shortcuts & help"
            aria-label="Help"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4B5563] hover:text-[#111827] hover:bg-[#E5E7EB]/75 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-[17px] h-[17px]" />
          </button>

          <button
            type="button"
            onClick={() => showToast('Signed in as MK (Local Workspace)')}
            title="Workspace profile"
            className="w-8 h-8 rounded-full bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#1F2328] text-[12px] font-semibold flex items-center justify-center ml-1 cursor-pointer"
          >
            MK
          </button>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MAIN STUDIO BODY (4-Zone Layout)                                     */}
      {/* ==================================================================== */}
      <div className="flex-1 min-h-0 flex gap-2.5 px-2.5 pb-2.5 overflow-hidden">
        {/* ------------------------------------------------------------------ */}
        {/* ZONE 1: Far-Left Vertical Icon Rail                                */}
        {/* ------------------------------------------------------------------ */}
        <nav
          aria-label="Editor panels"
          className="w-[68px] shrink-0 flex flex-col items-center py-1 gap-1.5"
        >
          {LEFT_RAIL_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = leftDrawerOpen && leftTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (leftTab === tab.id && leftDrawerOpen) {
                    setLeftDrawerOpen(false);
                  } else {
                    setLeftTab(tab.id);
                    setLeftDrawerOpen(true);
                  }
                }}
                className={`relative w-[64px] py-2.5 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/60 hover:text-[#111827]'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#7C3AED]" />
                )}
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="text-[10.5px] font-medium leading-[1.15] text-center">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ------------------------------------------------------------------ */}
        {/* ZONE 2: Left Collapsible White Tool Drawer                         */}
        {/* ------------------------------------------------------------------ */}
        {leftDrawerOpen && (
          <aside className="w-[258px] shrink-0 bg-white rounded-2xl border border-[#E6E8EC] shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col overflow-hidden">
            {leftTab === 'record' && (
              <RecordCreatePanel
                onSelectAction={(action) => setRecordModal(action)}
                onCollapse={() => setLeftDrawerOpen(false)}
              />
            )}

            {leftTab === 'transitions' && (
              <TransitionsPanel
                activeTransition={selectedVideoClip?.transition ?? 'none'}
                selectedClipName={selectedVideoClip?.name ?? null}
                onApplyTransition={(id) => applyTransitionToClip(id)}
                onCollapse={() => setLeftDrawerOpen(false)}
              />
            )}

            {leftTab === 'media' && (
              <MyMediaDrawer
                assets={mediaAssets}
                onUpload={handleUploadMedia}
                onAddClip={handleAddMediaClip}
                onCollapse={() => setLeftDrawerOpen(false)}
              />
            )}

            {leftTab === 'content' && (
              <ContentLibraryPanel
                onSelectShape={handleSelectBasicShape}
                onAddVisual={(v) =>
                  handleAddMediaClip({
                    id: `st-${Date.now()}`,
                    name: v.name,
                    duration: v.duration,
                    kind: 'video',
                    accent: v.accent,
                    secondary: v.secondary,
                    subtitle: v.subtitle || 'Content library visual',
                  })
                }
                onAddAudio={(a) => handleAddAudioClip(a)}
                onCollapse={() => setLeftDrawerOpen(false)}
              />
            )}

            {leftTab === 'templates' && (
              <TemplatesDrawer
                onApplyTemplate={handleApplyTemplate}
                onCollapse={() => setLeftDrawerOpen(false)}
              />
            )}

            {leftTab === 'text' && (
              <TextStylesPanel
                onAddText={(preset) => handleAddTextClip(preset)}
                onCollapse={() => setLeftDrawerOpen(false)}
              />
            )}
          </aside>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ZONE 3: Center Rounded White Canvas & Timeline Workspace           */}
        {/* ------------------------------------------------------------------ */}
        <main className="flex-1 min-w-0 bg-white rounded-2xl border border-[#E6E8EC] shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col overflow-hidden relative">
          {/* Top Workspace Action Row */}
          <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-3 shrink-0 relative z-30">
            {/* Left: Undo / Redo */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                title="Undo (Ctrl+Z)"
                aria-label="Undo"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] disabled:opacity-35 transition-colors cursor-pointer"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1}
                title="Redo (Ctrl+Shift+Z)"
                aria-label="Redo"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] disabled:opacity-35 transition-colors cursor-pointer"
              >
                <Redo2 className="w-4 h-4" />
              </button>
            </div>

            {/* Center: Contextual Shape Toolbar (Fill / Stroke / More) OR Canvas Size/Bg/CC Pill */}
            {shapeSelected && activeShape ? (
              <ShapeFloatingToolbar
                shape={activeShape}
                onChange={updateActiveShape}
                onOpenMoreOptions={() => setRightDrawer('shape')}
              />
            ) : (
              <div className="relative flex items-center gap-1 px-2 py-1 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_2px_10px_rgba(15,23,42,0.07)]">
                {/* Size Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setSizeMenuOpen((v) => !v);
                      setBgMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-[#F3F4F6] text-[13px] font-medium text-[#1F2328] whitespace-nowrap cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#374151]" />
                    <span>Size</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
                  </button>

                  {sizeMenuOpen && (
                    <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-44 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_12px_32px_rgba(15,23,42,0.12)] p-1.5">
                      {(Object.keys(ASPECT_DIMENSIONS) as AspectRatio[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setAspectRatio(r);
                            setSizeMenuOpen(false);
                            showToast(`Canvas size set to ${r}`);
                          }}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12.5px] flex items-center justify-between cursor-pointer ${
                            aspectRatio === r
                              ? 'bg-[#F5F3FF] text-[#6D28D9] font-semibold'
                              : 'text-[#374151] hover:bg-[#F3F4F6]'
                          }`}
                        >
                          <span>{ASPECT_DIMENSIONS[r].label}</span>
                          {aspectRatio === r && <Check className="w-3.5 h-3.5" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Background Color Picker */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setBgMenuOpen((v) => !v);
                      setSizeMenuOpen(false);
                    }}
                    title="Background color"
                    aria-label="Background color"
                    className="w-8 h-7 rounded-lg hover:bg-[#F3F4F6] flex items-center justify-center text-[#1F2328] cursor-pointer"
                  >
                    <Palette className="w-4 h-4" />
                  </button>

                  {bgMenuOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+8px)] z-40 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_12px_32px_rgba(15,23,42,0.12)] p-2.5 flex items-center gap-2">
                      {BG_SWATCHES.map((swatch) => (
                        <button
                          key={swatch}
                          type="button"
                          onClick={() => {
                            setCanvasBg(swatch);
                            setBgMenuOpen(false);
                          }}
                          aria-label={`Set background ${swatch}`}
                          className={`w-6 h-6 rounded-full border cursor-pointer ${
                            canvasBg === swatch
                              ? 'ring-2 ring-[#7C3AED] ring-offset-1 border-[#7C3AED]'
                              : 'border-[#CBD5E1]'
                          }`}
                          style={{ backgroundColor: swatch }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Captions Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    setCaptionsEnabled((v) => !v);
                    setRightDrawer('captions');
                  }}
                  title="Toggle captions"
                  aria-label="Toggle captions"
                  className={`w-8 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    captionsEnabled
                      ? 'bg-[#F3E8FF] text-[#7C3AED]'
                      : 'text-[#1F2328] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <Captions className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Right: Share + Purple Export Button */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShareOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[13px] font-medium text-[#1F2328] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5 text-[#374151]" />
                  <span>Share</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
                </button>

                {shareOpen && (
                  <div className="absolute right-0 top-[calc(100%+8px)] z-40 w-64 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_12px_32px_rgba(15,23,42,0.12)] p-3.5 space-y-2.5">
                    <div className="text-[13px] font-semibold text-[#111827]">
                      Share preview
                    </div>
                    <p className="text-[11.5px] text-[#6B7280] leading-relaxed">
                      Copy a shareable UI link for &ldquo;{projectName}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href).catch(() => {});
                        setShareCopied(true);
                        setTimeout(() => {
                          setShareCopied(false);
                          setShareOpen(false);
                        }, 1200);
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-[#1F2328] hover:bg-black text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {shareCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                      <span>{shareCopied ? 'Link copied' : 'Copy project link'}</span>
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setExportDone(false);
                  setExportProgress(null);
                  setExportOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Center Preview Stage */}
          <div className="flex-1 min-h-0 flex items-center justify-center px-6 py-2 relative z-10">
            <div
              onClick={() => setShapeSelected(false)}
              className="relative rounded-[4px] bg-black shadow-[0_2px_16px_rgba(15,23,42,0.1)] flex items-center justify-center transition-all"
              style={{
                height: stageFullscreen ? '92%' : '100%',
                maxHeight: stageFullscreen ? '480px' : '270px',
                aspectRatio:
                  aspectRatio === '16:9'
                    ? '16 / 9'
                    : aspectRatio === '9:16'
                      ? '9 / 16'
                      : aspectRatio === '1:1'
                        ? '1 / 1'
                        : aspectRatio === '4:5'
                          ? '4 / 5'
                          : '2 / 3',
              }}
            >
              <canvas
                ref={canvasRef}
                className="w-full h-full object-contain block rounded-[4px]"
              />

              {/* Interactive Selected Vector Shape Overlay on Stage */}
              {activeShape &&
                currentTime >= activeShape.start &&
                currentTime <= activeShape.start + activeShape.duration && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setShapeSelected(true);
                      setSelectedClipId(null);
                    }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <div
                      className={`relative pointer-events-auto cursor-pointer select-none transition-transform duration-150 ${
                        activeShape.animation === 'pop'
                          ? 'animate-bounce'
                          : activeShape.animation === 'fade'
                            ? 'animate-pulse'
                            : activeShape.animation === 'spin'
                              ? 'animate-spin'
                              : ''
                      }`}
                      style={{
                        width: '44%',
                        height: '76%',
                        transform: `translate(${activeShape.offsetX}%, ${activeShape.offsetY}%) rotate(${activeShape.rotation}deg) scale(${
                          activeShape.scale * (activeShape.flipX ? -1 : 1)
                        }, ${activeShape.scale * (activeShape.flipY ? -1 : 1)})`,
                      }}
                    >
                      {/* Rendered Shape SVG */}
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{
                          opacity: activeShape.fillOpacity / 100,
                          filter: [
                            `brightness(${grading.brightness}%)`,
                            `contrast(${grading.contrast}%)`,
                            `saturate(${grading.saturation}%)`,
                            grading.blur > 0 ? `blur(${grading.blur}px)` : '',
                            activeShape.effect === 'shadow'
                              ? 'drop-shadow(0 12px 18px rgba(0,0,0,0.55))'
                              : activeShape.effect === 'glow'
                                ? `drop-shadow(0 0 18px ${activeShape.fillColor === 'none' ? '#7C3AED' : activeShape.fillColor})`
                                : activeShape.effect === 'blur'
                                  ? 'blur(2.5px)'
                                  : '',
                          ]
                            .filter(Boolean)
                            .join(' '),
                        }}
                      >
                        <ShapeGraphicSvg
                          shapeId={activeShape.shapeId}
                          fill={activeShape.fillColor === 'none' ? 'transparent' : activeShape.fillColor}
                          gradientId={activeShape.fillMode === 'gradient' ? 'stage-shape-grad' : undefined}
                          gradientColors={activeShape.fillMode === 'gradient' ? activeShape.fillGradient : undefined}
                          stroke={activeShape.strokeColor}
                          strokeWidth={
                            activeShape.strokeStyle === 'none'
                              ? 0
                              : activeShape.strokeStyle === 'thin'
                                ? 2.5
                                : activeShape.strokeStyle === 'medium'
                                  ? 5
                                  : 8.5
                          }
                          cornerRadius={activeShape.cornerRadius}
                          className="w-full h-full"
                        />
                      </div>

                      {/* Purple Selection Bounding Box + 8 Handles + Bottom Rotate Button */}
                      {shapeSelected && (
                        <>
                          <div className="pointer-events-none absolute inset-[8%] border-[1.5px] border-[#8B5CF6]">
                            {/* 4 Corner Circular Handles */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateActiveShape({
                                  scale: activeShape.scale >= 1.15 ? 0.85 : Number((activeShape.scale + 0.15).toFixed(2)),
                                });
                              }}
                              title="Resize shape"
                              aria-label="Resize top left"
                              className="pointer-events-auto absolute -top-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border border-[#4B5563] shadow-xs cursor-nwse-resize"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateActiveShape({
                                  scale: activeShape.scale >= 1.15 ? 0.85 : Number((activeShape.scale + 0.15).toFixed(2)),
                                });
                              }}
                              title="Resize shape"
                              aria-label="Resize top right"
                              className="pointer-events-auto absolute -top-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border border-[#4B5563] shadow-xs cursor-nesw-resize"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateActiveShape({
                                  scale: activeShape.scale <= 0.7 ? 1 : Number((activeShape.scale - 0.15).toFixed(2)),
                                });
                              }}
                              title="Resize shape"
                              aria-label="Resize bottom left"
                              className="pointer-events-auto absolute -bottom-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border border-[#4B5563] shadow-xs cursor-nesw-resize"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateActiveShape({
                                  scale: activeShape.scale >= 1.15 ? 0.85 : Number((activeShape.scale + 0.15).toFixed(2)),
                                });
                              }}
                              title="Resize shape"
                              aria-label="Resize bottom right"
                              className="pointer-events-auto absolute -bottom-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border border-[#4B5563] shadow-xs cursor-nwse-resize"
                            />

                            {/* 4 Mid-Side Pill Handles */}
                            <span className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-3 h-[4px] rounded-full bg-white border border-[#6B7280]" />
                            <span className="absolute -bottom-[2.5px] left-1/2 -translate-x-1/2 w-3 h-[4px] rounded-full bg-white border border-[#6B7280]" />
                            <span className="absolute top-1/2 -left-[2.5px] -translate-y-1/2 w-[4px] h-3 rounded-full bg-white border border-[#6B7280]" />
                            <span className="absolute top-1/2 -right-[2.5px] -translate-y-1/2 w-[4px] h-3 rounded-full bg-white border border-[#6B7280]" />

                            {/* Bottom-Center Floating Rotate Button */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateActiveShape({
                                  rotation: e.shiftKey ? 0 : (activeShape.rotation + 15) % 360,
                                });
                              }}
                              title="Rotate +15° (Shift+Click to reset)"
                              aria-label="Rotate shape"
                              className="pointer-events-auto absolute left-1/2 -translate-x-1/2 -bottom-[26px] w-6 h-6 rounded-full bg-white hover:bg-[#F3F4F6] text-[#1F2328] border border-[#D1D5DB] shadow-md flex items-center justify-center cursor-pointer"
                            >
                              <RotateCw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
            </div>

            {/* Bottom-right Stage Fullscreen Toggle (exact position from screenshot) */}
            <button
              type="button"
              onClick={() => setStageFullscreen((v) => !v)}
              title={stageFullscreen ? 'Exit expanded stage' : 'Expand preview'}
              aria-label="Toggle expanded preview"
              className="absolute right-4 bottom-2 w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
            >
              {stageFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Transport Controls Strip */}
          <div className="px-4 py-1.5 flex items-center justify-between gap-4 shrink-0">
            {/* Left Edit Tools: Sparkles + Split Scissors + Delete */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'adjust' ? null : 'adjust'))}
                title="Adjust colors & effects"
                aria-label="Adjust colors and effects"
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  rightDrawer === 'adjust'
                    ? 'bg-[#F3E8FF] text-[#7C3AED]'
                    : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleSplitAtPlayhead}
                title="Split clip at playhead"
                aria-label="Split clip"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              >
                <Scissors className="w-4 h-4" />
              </button>

              {(selectedClipId || (shapeSelected && activeShape)) && (
                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  title="Delete selected item"
                  aria-label="Delete selected item"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Center Playback Controls + Timecode */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCurrentTime(0)}
                title="Jump to start"
                aria-label="Jump to start"
                className="w-7 h-7 rounded-md flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setCurrentTime((t) => Math.max(0, t - 5))}
                title="Rewind 5 seconds"
                aria-label="Rewind 5 seconds"
                className="relative w-7 h-7 rounded-md flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="absolute text-[7.5px] font-bold leading-none mt-0.5">5</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentTime((t) => Math.min(totalDuration, t + 5))}
                title="Forward 5 seconds"
                aria-label="Forward 5 seconds"
                className="relative w-7 h-7 rounded-md flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
                <span className="absolute text-[7.5px] font-bold leading-none mt-0.5">5</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isPlaying && currentTime >= totalDuration - 0.1) {
                    setCurrentTime(0);
                  }
                  setIsPlaying((p) => !p);
                }}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-9 h-9 rounded-full bg-[#1F2328] hover:bg-black text-white flex items-center justify-center shadow-xs transition-transform active:scale-95 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>

              <div className="ml-1 text-[12px] font-mono tabular-nums whitespace-nowrap">
                <span className="font-bold text-[#111827]">
                  {isShapeOnlyMode ? formatPreciseClock(currentTime) : formatClock(currentTime)}
                </span>
                <span className="text-[#6B7280]">
                  {' '}
                  / {isShapeOnlyMode ? formatPreciseClock(totalDuration) : formatClock(totalDuration)}
                </span>
              </div>
            </div>

            {/* Right balance spacer */}
            <div className="w-20 shrink-0" />
          </div>

          {/* ================================================================ */}
          {/* TIMELINE WORKSPACE                                               */}
          {/* ================================================================ */}
          {!timelineCompact && (
            <div className="h-[224px] shrink-0 px-4 pt-1 pb-3 flex flex-col justify-between relative">
              <div
                ref={timelineRef}
                className="flex-1 overflow-x-auto overflow-y-hidden relative"
              >
                <div
                  className="relative h-full flex flex-col justify-between pb-1"
                  style={{ width: `${Math.max(100, timelineZoom * 100)}%`, minWidth: '100%' }}
                >
                  {/* Time Ruler with Lavender Active Duration Highlight */}
                  <div
                    onClick={handleTimelineScrub}
                    className="h-7 relative flex items-center cursor-pointer"
                  >
                    {activeShape && shapeSelected && (
                      <div
                        className="absolute inset-y-0.5 rounded-md bg-[#F3E8FF]/90 pointer-events-none flex items-center justify-center"
                        style={{
                          left: `${(activeShape.start / timelineScaleDuration) * 100}%`,
                          width: `${(activeShape.duration / timelineScaleDuration) * 100}%`,
                        }}
                      >
                        <span className="px-2 py-0.5 rounded-md bg-[#EDE9FE] text-[#7C3AED] text-[10.5px] font-mono font-semibold tabular-nums shadow-2xs">
                          {activeShape.duration.toFixed(2).padStart(5, '0')}s
                        </span>
                      </div>
                    )}

                    {rulerTicks.map((tick, idx) => {
                      const pct = (tick / timelineScaleDuration) * 100;
                      const nextTick = rulerTicks[idx + 1] ?? tick + (isShapeOnlyMode ? 2 : 15);
                      const midPct = ((tick + nextTick) / 2 / timelineScaleDuration) * 100;
                      return (
                        <React.Fragment key={tick}>
                          <span
                            className="relative z-10 absolute text-[10.5px] font-mono tabular-nums text-[#6B7280] -translate-x-1/2 first:translate-x-0"
                            style={{ left: `${pct}%` }}
                          >
                            {tick === 0 ? '0' : formatClock(tick)}
                          </span>
                          {midPct < 98 && (
                            <span
                              className="relative z-10 absolute w-[3px] h-[3px] rounded-full bg-[#CBD5E1]"
                              style={{ left: `${midPct}%` }}
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Tracks Stack */}
                  <div className="flex flex-col gap-2">
                    {/* Track A: Active Shape Graphic Track (Exact match to Square 2 bar in Screenshots 1, 4, 5, 6) */}
                    {activeShape && (
                      <div className="h-[34px] relative rounded-lg bg-[#F5F5F7]">
                        <div
                          onClick={() => {
                            setShapeSelected(true);
                            setSelectedClipId(null);
                          }}
                          style={{
                            left: `${(activeShape.start / timelineScaleDuration) * 100}%`,
                            width: `${Math.max(10, (activeShape.duration / timelineScaleDuration) * 100)}%`,
                          }}
                          className={`absolute inset-y-0 rounded-lg flex items-center cursor-pointer transition-all ${
                            shapeSelected
                              ? 'bg-[#8B5CF6] p-[2.5px] shadow-[0_2px_8px_rgba(124,58,237,0.28)]'
                              : 'bg-[#60D5FF] border border-[#38BDF8]'
                          }`}
                        >
                          {/* Left purple trim handle */}
                          {shapeSelected && (
                            <div className="w-[10px] h-full flex items-center justify-center shrink-0">
                              <span className="w-[2px] h-3.5 rounded-full bg-white/90" />
                            </div>
                          )}

                          {/* Inner sky-blue Square 2 graphic bar */}
                          <div className="flex-1 h-full rounded-[5px] bg-[#66D2FF] px-2 flex items-center gap-1.5 min-w-0">
                            <span className="w-3.5 h-3.5 rounded-[3px] bg-[#0B556B] shrink-0" />
                            <span className="text-[11px] font-semibold text-[#0F172A] truncate">
                              {activeShape.name}
                            </span>
                          </div>

                          {/* Right purple trim handle */}
                          {shapeSelected && (
                            <div className="w-[10px] h-full flex items-center justify-center shrink-0">
                              <span className="w-[2px] h-3.5 rounded-full bg-white/90" />
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Track 1: Dashed "+ Add text" Lane (shown when video clips exist or text clips added) */}
                    {!isShapeOnlyMode && (
                      <div className="h-[34px] relative rounded-lg border border-dashed border-[#D5D9E0] bg-[#FAFAFB] hover:border-[#9CA3AF] transition-colors flex items-center">
                        <button
                          type="button"
                          onClick={() => handleAddTextClip()}
                          className="inline-flex items-center gap-2 px-3 h-full text-[12px] font-medium text-[#6B7280] hover:text-[#111827] cursor-pointer"
                        >
                          <span className="font-serif text-[14px] leading-none text-[#6B7280]">T</span>
                          <span>+ Add text</span>
                        </button>

                        {textClips.map((clip) => {
                          const left = (clip.start / timelineScaleDuration) * 100;
                          const width = Math.max(6, (clip.duration / timelineScaleDuration) * 100);
                          const active = selectedClipId === clip.id;
                          return (
                            <button
                              key={clip.id}
                              type="button"
                              onClick={() => {
                                setSelectedClipId(clip.id);
                                setShapeSelected(false);
                                setRightDrawer('clip');
                              }}
                              style={{ left: `${left}%`, width: `${width}%` }}
                              className={`absolute top-1 bottom-1 rounded-md px-2 text-left text-[11px] font-semibold truncate transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#7C3AED] text-white ring-2 ring-[#7C3AED]/35'
                                  : 'bg-[#EDE9FE] text-[#5B21B6] border border-[#DDD6FE] hover:bg-[#DDD6FE]'
                              }`}
                            >
                              {clip.text}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Track 2: Dashed "+ Add video" Lane (when empty) OR Filmstrip Video Track */}
                    {videoClips.length === 0 ? (
                      <div className="h-[52px] relative rounded-lg border border-dashed border-[#D5D9E0] bg-[#FAFAFB] hover:border-[#9CA3AF] transition-colors flex items-center overflow-hidden">
                        {/* Subtle faded cityscape filmstrip silhouette matching Screenshot 1 */}
                        <svg
                          viewBox="0 0 900 52"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
                          aria-hidden="true"
                        >
                          {Array.from({ length: 14 }).map((_, i) => (
                            <g key={i} transform={`translate(${i * 66}, 0)`}>
                              <rect x="4" y="28" width="10" height="24" fill="#CBD5E1" />
                              <rect x="16" y="18" width="12" height="34" fill="#CBD5E1" />
                              <rect x="30" y="24" width="9" height="28" fill="#CBD5E1" />
                              <rect x="41" y="14" width="14" height="38" fill="#CBD5E1" />
                              <rect x="57" y="30" width="7" height="22" fill="#CBD5E1" />
                            </g>
                          ))}
                        </svg>
                        <button
                          type="button"
                          onClick={() => {
                            commitHistory(INITIAL_VIDEO_CLIPS, textClips, audioClips);
                            setSelectedClipId(INITIAL_VIDEO_CLIPS[0].id);
                            setShapeSelected(false);
                            showToast('Added sample video clips to timeline');
                          }}
                          className="relative z-10 inline-flex items-center gap-2 px-3.5 h-full text-[12px] font-medium text-[#6B7280] hover:text-[#111827] cursor-pointer"
                        >
                          <Film className="w-3.5 h-3.5 text-[#6B7280]" />
                          <span>+ Add video</span>
                        </button>
                      </div>
                    ) : (
                      <div className="h-[56px] relative rounded-[8px] bg-[#18181B]">
                        {sortedVideoClips.map((clip, idx) => {
                          const left = (clip.start / timelineScaleDuration) * 100;
                          const width = (clip.duration / timelineScaleDuration) * 100;
                          const isSelected = selectedClipId === clip.id;
                          const isDragOver = dragOverClipId === clip.id;
                          const frameCount = Math.max(4, Math.round(clip.duration / 2.2));

                          return (
                            <React.Fragment key={clip.id}>
                              {idx > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedClipId(clip.id);
                                    setShapeSelected(false);
                                    setLeftTab('transitions');
                                    setLeftDrawerOpen(true);
                                  }}
                                  onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragOverClipId(clip.id);
                                  }}
                                  onDragLeave={() => setDragOverClipId(null)}
                                  onDrop={(e) => {
                                    e.preventDefault();
                                    setDragOverClipId(null);
                                    const tid = e.dataTransfer.getData('text/transition-id') as Exclude<
                                      TransitionId,
                                      'none'
                                    >;
                                    if (tid) applyTransitionToClip(tid, clip.id);
                                  }}
                                  style={{ left: `${left}%` }}
                                  title={
                                    clip.transition !== 'none'
                                      ? `Transition: ${TRANSITION_BY_ID[clip.transition]?.label}`
                                      : 'Add transition'
                                  }
                                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-md flex items-center justify-center shadow-sm transition-transform hover:scale-110 cursor-pointer ${
                                    clip.transition !== 'none'
                                      ? 'bg-[#7C3AED] text-white ring-2 ring-white'
                                      : 'bg-white text-[#4B5563] border border-[#CBD5E1] hover:border-[#7C3AED] hover:text-[#7C3AED]'
                                  }`}
                                >
                                  {clip.transition !== 'none' ? (
                                    <TransitionsRailIcon className="w-3.5 h-3.5" />
                                  ) : (
                                    <Plus className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              )}

                              <div
                                onClick={() => {
                                  setSelectedClipId(clip.id);
                                  setShapeSelected(false);
                                }}
                                onDragOver={(e) => {
                                  e.preventDefault();
                                  setDragOverClipId(clip.id);
                                }}
                                onDragLeave={() => setDragOverClipId(null)}
                                onDrop={(e) => {
                                  e.preventDefault();
                                  setDragOverClipId(null);
                                  const tid = e.dataTransfer.getData('text/transition-id') as Exclude<
                                    TransitionId,
                                    'none'
                                  >;
                                  if (tid) applyTransitionToClip(tid, clip.id);
                                }}
                                style={{ left: `${left}%`, width: `${width}%` }}
                                className={`absolute inset-y-0 rounded-[7px] overflow-hidden flex cursor-pointer transition-shadow ${
                                  isDragOver
                                    ? 'ring-2 ring-[#7C3AED] z-10'
                                    : isSelected
                                      ? 'ring-2 ring-[#7C3AED] z-10'
                                      : 'ring-1 ring-black/25'
                                }`}
                              >
                                <div className="flex w-full h-full overflow-hidden">
                                  {Array.from({ length: frameCount }).map((_, fIdx) => (
                                    <FilmstripFrame key={fIdx} index={idx * 7 + fIdx} scene={clip.scene} />
                                  ))}
                                </div>

                                {idx === 0 && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleToggleClipMute(clip.id);
                                    }}
                                    title={clip.muted ? 'Unmute clip audio' : 'Mute clip audio'}
                                    aria-label={clip.muted ? 'Unmute clip' : 'Mute clip'}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded bg-white/90 hover:bg-white text-[#1F2328] flex items-center justify-center shadow-sm cursor-pointer"
                                  >
                                    {clip.muted ? (
                                      <VolumeX className="w-3.5 h-3.5 text-[#DC2626]" />
                                    ) : (
                                      <Volume2 className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                )}
                              </div>
                            </React.Fragment>
                          );
                        })}
                      </div>
                    )}

                    {/* Track 3: Dashed "+ Add audio" Lane (shown when video/audio mode active) */}
                    {!isShapeOnlyMode && (
                      <div className="h-[34px] relative rounded-lg border border-dashed border-[#D5D9E0] bg-[#FAFAFB] hover:border-[#9CA3AF] transition-colors flex items-center overflow-hidden">
                        <svg
                          viewBox="0 0 800 32"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
                          aria-hidden="true"
                        >
                          <line x1="0" y1="16" x2="800" y2="16" stroke="#CBD5E1" strokeWidth="1" />
                          {Array.from({ length: 120 }).map((_, i) => {
                            const x = 90 + i * 6;
                            const amp =
                              2 +
                              Math.abs(Math.sin(i * 0.45) * 8) +
                              Math.abs(Math.cos(i * 1.1) * 5);
                            return (
                              <line
                                key={i}
                                x1={x}
                                y1={16 - amp}
                                x2={x}
                                y2={16 + amp}
                                stroke="#C4C9D4"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            );
                          })}
                        </svg>

                        <button
                          type="button"
                          onClick={() => handleAddAudioClip()}
                          className="relative z-10 inline-flex items-center gap-2 px-3 h-full text-[12px] font-medium text-[#6B7280] hover:text-[#111827] bg-[#FAFAFB]/85 cursor-pointer"
                        >
                          <Music className="w-3.5 h-3.5 text-[#6B7280]" />
                          <span>+ Add audio</span>
                        </button>

                        {audioClips.map((clip) => {
                          const left = (clip.start / timelineScaleDuration) * 100;
                          const width = Math.max(8, (clip.duration / timelineScaleDuration) * 100);
                          const active = selectedClipId === clip.id;
                          return (
                            <button
                              key={clip.id}
                              type="button"
                              onClick={() => {
                                setSelectedClipId(clip.id);
                                setShapeSelected(false);
                              }}
                              style={{ left: `${left}%`, width: `${width}%` }}
                              className={`absolute top-1 bottom-1 z-10 rounded-md px-2 text-left text-[11px] font-semibold truncate cursor-pointer ${
                                active
                                  ? 'bg-[#0D9488] text-white ring-2 ring-[#0D9488]/30'
                                  : 'bg-[#CCFBF1] text-[#115E59] border border-[#99F6E4]'
                              }`}
                            >
                              {clip.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Vertical Dark Playhead Scrubber Line */}
                  <div
                    className="pointer-events-none absolute top-0 bottom-0 z-30 -translate-x-1/2"
                    style={{ left: `${playheadPct}%` }}
                  >
                    <div className="w-[7px] h-[18px] rounded-full bg-[#1F2328] mx-auto shadow-xs" />
                    <div className="w-[1.5px] h-full bg-[#1F2328] mx-auto" />
                  </div>
                </div>
              </div>

              {/* Floating Bottom-Right Zoom Pill (exact match to screenshot) */}
              <div className="absolute right-4 bottom-4 z-30 flex items-center gap-0.5 px-1.5 py-1 rounded-xl bg-white border border-[#E5E7EB] shadow-[0_3px_12px_rgba(15,23,42,0.1)]">
                <button
                  type="button"
                  onClick={() => setTimelineZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  title="Zoom out timeline"
                  aria-label="Zoom out"
                  className="w-7 h-7 rounded-lg hover:bg-[#F3F4F6] text-[#374151] flex items-center justify-center cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTimelineZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                  title="Zoom in timeline"
                  aria-label="Zoom in"
                  className="w-7 h-7 rounded-lg hover:bg-[#F3F4F6] text-[#374151] flex items-center justify-center cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTimelineZoom(1)}
                  title="Fit timeline to screen"
                  aria-label="Fit timeline"
                  className="w-7 h-7 rounded-lg hover:bg-[#F3F4F6] text-[#374151] flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setTimelineCompact(true)}
                  title="Collapse timeline"
                  aria-label="Collapse timeline"
                  className="w-7 h-7 rounded-lg hover:bg-[#F3F4F6] text-[#374151] flex items-center justify-center cursor-pointer"
                >
                  <PanelBottomClose className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Scrollbar Accent Rail */}
              <div className="h-[5px] w-full rounded-full bg-transparent mt-1 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#9CA3AF]/75"
                  style={{ width: `${Math.min(100, 68 / timelineZoom)}%` }}
                />
              </div>
            </div>
          )}

          {timelineCompact && (
            <div className="px-4 py-2 border-t border-[#EEF0F4] flex items-center justify-between text-xs text-[#6B7280]">
              <span>Timeline collapsed</span>
              <button
                type="button"
                onClick={() => setTimelineCompact(false)}
                className="font-semibold text-[#7C3AED] hover:underline cursor-pointer"
              >
                Expand timeline
              </button>
            </div>
          )}
        </main>

        {/* ------------------------------------------------------------------ */}
        {/* OPTIONAL RIGHT SLIDE-OVER PROPERTY DRAWER                          */}
        {/* ------------------------------------------------------------------ */}
        {rightDrawer && (
          <aside className="w-[254px] shrink-0 bg-white rounded-2xl border border-[#E6E8EC] shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col overflow-hidden">
            <div className="px-4 h-[52px] border-b border-[#EEF0F4] flex items-center justify-between shrink-0">
              <h2 className="text-[15px] font-bold text-[#111827]">
                {rightDrawer === 'captions'
                  ? 'Captions'
                  : rightDrawer === 'adjust'
                    ? 'Adjust colors'
                    : rightDrawer === 'shape'
                      ? 'Shape'
                      : rightDrawer === 'animate'
                        ? 'Animate'
                        : rightDrawer === 'effects'
                          ? 'Effects'
                          : 'Clip properties'}
              </h2>
              <button
                type="button"
                onClick={() => setRightDrawer(null)}
                aria-label="Close panel"
                className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {rightDrawer === 'shape' && activeShape && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#4B5563] font-medium">Corner roundness</span>
                      <span className="font-mono tabular-nums text-[#111827]">
                        {activeShape.cornerRadius}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={32}
                      value={activeShape.cornerRadius}
                      onChange={(e) =>
                        updateActiveShape({ cornerRadius: Number(e.target.value) })
                      }
                      className="w-full accent-[#7C3AED] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#4B5563] font-medium">Scale</span>
                      <span className="font-mono tabular-nums text-[#111827]">
                        {Math.round(activeShape.scale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={40}
                      max={150}
                      value={Math.round(activeShape.scale * 100)}
                      onChange={(e) =>
                        updateActiveShape({ scale: Number(e.target.value) / 100 })
                      }
                      className="w-full accent-[#7C3AED] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#4B5563] font-medium">Rotation</span>
                      <span className="font-mono tabular-nums text-[#111827]">
                        {activeShape.rotation}°
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      value={activeShape.rotation}
                      onChange={(e) =>
                        updateActiveShape({ rotation: Number(e.target.value) })
                      }
                      className="w-full accent-[#7C3AED] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#4B5563] font-medium">Duration</span>
                      <span className="font-mono tabular-nums text-[#111827]">
                        {activeShape.duration.toFixed(1)}s
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={9}
                      step={0.5}
                      value={activeShape.duration}
                      onChange={(e) =>
                        updateActiveShape({ duration: Number(e.target.value) })
                      }
                      className="w-full accent-[#7C3AED] cursor-pointer"
                    />
                  </div>

                  <div className="pt-2 border-t border-[#EEF0F4] grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateActiveShape({ flipX: !activeShape.flipX })}
                      className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F3F4F6] text-[12px] font-medium text-[#1F2328] cursor-pointer"
                    >
                      Flip H
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveShape({ flipY: !activeShape.flipY })}
                      className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F3F4F6] text-[12px] font-medium text-[#1F2328] cursor-pointer"
                    >
                      Flip V
                    </button>
                  </div>
                </div>
              )}

              {rightDrawer === 'animate' && activeShape && (
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'none', label: 'None' },
                      { id: 'fade', label: 'Fade pulse' },
                      { id: 'pop', label: 'Pop bounce' },
                      { id: 'spin', label: 'Slow spin' },
                    ] as const
                  ).map((anim) => (
                    <button
                      key={anim.id}
                      type="button"
                      onClick={() => updateActiveShape({ animation: anim.id })}
                      className={`p-3 rounded-xl border text-left text-[12px] font-semibold transition-colors cursor-pointer ${
                        activeShape.animation === anim.id
                          ? 'border-[#7C3AED] bg-[#FAF5FF] text-[#6D28D9]'
                          : 'border-[#E5E7EB] hover:bg-[#F9FAFB] text-[#1F2328]'
                      }`}
                    >
                      {anim.label}
                    </button>
                  ))}
                </div>
              )}

              {rightDrawer === 'effects' && activeShape && (
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'none', label: 'Original' },
                      { id: 'shadow', label: 'Drop shadow' },
                      { id: 'glow', label: 'Neon glow' },
                      { id: 'blur', label: 'Soft blur' },
                    ] as const
                  ).map((eff) => (
                    <button
                      key={eff.id}
                      type="button"
                      onClick={() => updateActiveShape({ effect: eff.id })}
                      className={`p-3 rounded-xl border text-left text-[12px] font-semibold transition-colors cursor-pointer ${
                        activeShape.effect === eff.id
                          ? 'border-[#7C3AED] bg-[#FAF5FF] text-[#6D28D9]'
                          : 'border-[#E5E7EB] hover:bg-[#F9FAFB] text-[#1F2328]'
                      }`}
                    >
                      {eff.label}
                    </button>
                  ))}
                </div>
              )}
              {rightDrawer === 'captions' && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#111827]">
                      Show captions
                    </span>
                    <button
                      type="button"
                      onClick={() => setCaptionsEnabled((v) => !v)}
                      className={`w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer ${
                        captionsEnabled ? 'bg-[#7C3AED]' : 'bg-[#D1D5DB]'
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                          captionsEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {captions.map((cap, i) => (
                      <div
                        key={cap.id}
                        className="p-2.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFB] space-y-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => setCurrentTime(cap.start + 0.5)}
                          className="text-[11px] font-mono tabular-nums text-[#7C3AED] font-semibold cursor-pointer"
                        >
                          {formatClock(cap.start)} – {formatClock(cap.end)}
                        </button>
                        <textarea
                          rows={2}
                          value={cap.text}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCaptions((prev) =>
                              prev.map((c, idx) => (idx === i ? { ...c, text: val } : c))
                            );
                          }}
                          className="w-full text-[12px] text-[#111827] bg-white border border-[#E5E7EB] rounded-lg p-1.5 focus:border-[#7C3AED] focus:outline-none resize-none"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {rightDrawer === 'adjust' && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    {FILTER_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() =>
                          setGrading({
                            ...grading,
                            preset: p.id,
                            brightness: p.brightness,
                            contrast: p.contrast,
                            saturation: p.saturation,
                          })
                        }
                        className={`p-2 rounded-xl border text-left cursor-pointer ${
                          grading.preset === p.id
                            ? 'border-[#7C3AED] bg-[#FAF5FF]'
                            : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div className="h-9 rounded-md mb-1.5" style={{ background: p.swatch }} />
                        <div className="text-[11.5px] font-semibold text-[#111827]">{p.label}</div>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#EEF0F4]">
                    {[
                      { label: 'Exposure', key: 'brightness' as const, min: 60, max: 140, unit: '%' },
                      { label: 'Contrast', key: 'contrast' as const, min: 60, max: 150, unit: '%' },
                      { label: 'Saturation', key: 'saturation' as const, min: 0, max: 180, unit: '%' },
                      { label: 'Blur', key: 'blur' as const, min: 0, max: 8, unit: 'px' },
                    ].map((s) => (
                      <div key={s.key} className="space-y-1">
                        <div className="flex justify-between text-[12px]">
                          <span className="text-[#4B5563] font-medium">{s.label}</span>
                          <span className="font-mono tabular-nums text-[#111827]">
                            {grading[s.key]}
                            {s.unit}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={s.min}
                          max={s.max}
                          value={grading[s.key]}
                          onChange={(e) =>
                            setGrading((prev) => ({
                              ...prev,
                              [s.key]: Number(e.target.value),
                            }))
                          }
                          className="w-full accent-[#7C3AED] cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {rightDrawer === 'clip' && selectedVideoClip && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[12px] font-medium text-[#4B5563] block mb-1">
                      Clip name
                    </label>
                    <input
                      type="text"
                      value={selectedVideoClip.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setVideoClips((prev) =>
                          prev.map((c) =>
                            c.id === selectedVideoClip.id ? { ...c, name: val } : c
                          )
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-[12.5px] rounded-lg border border-[#D1D5DB] focus:border-[#7C3AED] focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[12px] font-medium text-[#4B5563]">
                        Transition
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setLeftTab('transitions');
                          setLeftDrawerOpen(true);
                        }}
                        className="text-[11px] font-semibold text-[#7C3AED] hover:underline cursor-pointer"
                      >
                        Browse all 44
                      </button>
                    </div>
                    <select
                      value={selectedVideoClip.transition}
                      onChange={(e) => {
                        const val = e.target.value as TransitionId;
                        setVideoClips((prev) =>
                          prev.map((c) =>
                            c.id === selectedVideoClip.id ? { ...c, transition: val } : c
                          )
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-[12.5px] rounded-lg border border-[#D1D5DB] bg-white focus:border-[#7C3AED] focus:outline-none"
                    >
                      <option value="none">None</option>
                      {TRANSITIONS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#4B5563] font-medium">Transition duration</span>
                      <span className="font-mono tabular-nums text-[#111827]">
                        {selectedVideoClip.transitionDuration.toFixed(1)}s
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.2}
                      max={2.0}
                      step={0.1}
                      value={selectedVideoClip.transitionDuration}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setVideoClips((prev) =>
                          prev.map((c) =>
                            c.id === selectedVideoClip.id
                              ? { ...c, transitionDuration: val }
                              : c
                          )
                        );
                      }}
                      className="w-full accent-[#7C3AED] cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {rightDrawer === 'clip' && selectedTextClip && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[12px] font-medium text-[#4B5563] block mb-1">
                      Title text
                    </label>
                    <input
                      type="text"
                      value={selectedTextClip.text}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTextClips((prev) =>
                          prev.map((c) =>
                            c.id === selectedTextClip.id ? { ...c, text: val } : c
                          )
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-[12.5px] rounded-lg border border-[#D1D5DB] focus:border-[#7C3AED] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#4B5563] font-medium">Font size</span>
                      <span className="font-mono tabular-nums">{selectedTextClip.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={22}
                      max={86}
                      value={selectedTextClip.fontSize}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setTextClips((prev) =>
                          prev.map((c) =>
                            c.id === selectedTextClip.id ? { ...c, fontSize: val } : c
                          )
                        );
                      }}
                      className="w-full accent-[#7C3AED] cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* ZONE 4: Far-Right Slim Rail (Contextual Shape 4-item OR Default)   */}
        {/* ------------------------------------------------------------------ */}
        <aside
          aria-label="Property panels"
          className="w-[62px] shrink-0 flex flex-col items-center py-1 gap-1.5"
        >
          {shapeSelected && activeShape ? (
            <>
              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'shape' ? null : 'shape'))}
                className={`w-[58px] py-2.5 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'shape'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <ShapeRailIcon className="w-[18px] h-[18px]" />
                <span className="text-[10.5px] font-medium leading-tight">Shape</span>
              </button>

              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'animate' ? null : 'animate'))}
                className={`w-[58px] py-2.5 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'animate'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <AnimateRailIcon className="w-[18px] h-[18px]" />
                <span className="text-[10.5px] font-medium leading-tight">Animate</span>
              </button>

              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'effects' ? null : 'effects'))}
                className={`w-[58px] py-2.5 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'effects'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <Wand2 className="w-[17px] h-[17px]" />
                <span className="text-[10.5px] font-medium leading-tight">Effects</span>
              </button>

              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'adjust' ? null : 'adjust'))}
                className={`w-[58px] py-2.5 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'adjust'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <Contrast className="w-[18px] h-[18px]" />
                <span className="text-[10px] font-medium leading-[1.15] text-center">
                  Adjust colors
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'captions' ? null : 'captions'))}
                className={`w-[58px] py-2.5 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'captions'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <Captions className="w-[18px] h-[18px]" />
                <span className="text-[10.5px] font-medium leading-tight">Captions</span>
              </button>

              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'adjust' ? null : 'adjust'))}
                className={`w-[58px] py-2.5 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'adjust'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <SlidersHorizontal className="w-[17px] h-[17px]" />
                <span className="text-[10.5px] font-medium leading-tight">Adjust</span>
              </button>

              <button
                type="button"
                onClick={() => setRightDrawer((r) => (r === 'clip' ? null : 'clip'))}
                className={`w-[58px] py-2.5 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  rightDrawer === 'clip'
                    ? 'bg-white text-[#111827] shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                    : 'text-[#4B5563] hover:bg-white/65 hover:text-[#111827]'
                }`}
              >
                <Film className="w-[17px] h-[17px]" />
                <span className="text-[10.5px] font-medium leading-tight">Clip</span>
              </button>
            </>
          )}
        </aside>
      </div>

      {/* ==================================================================== */}
      {/* RECORD & CREATE MODAL                                                */}
      {/* ==================================================================== */}
      {recordModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setRecordModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white border border-[#E5E7EB] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#EEF0F4] flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-[#111827]">
                {recordModal === 'screen-camera' && 'Screen and camera'}
                {recordModal === 'camera' && 'Camera recorder'}
                {recordModal === 'screen' && 'Screen recorder'}
                {recordModal === 'audio' && 'Audio recorder'}
                {recordModal === 'tts' && 'Text to speech'}
              </h3>
              <button
                type="button"
                onClick={() => setRecordModal(null)}
                className="p-1 rounded-md text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {recordModal === 'tts' ? (
                <>
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1">
                      Voice
                    </label>
                    <select
                      value={ttsVoice}
                      onChange={(e) => setTtsVoice(e.target.value)}
                      className="w-full px-3 py-2 text-[13px] rounded-lg border border-[#D1D5DB] bg-white focus:border-[#7C3AED] focus:outline-none"
                    >
                      <option>Aria (Natural)</option>
                      <option>Guy (Studio Narrator)</option>
                      <option>Jenny (Conversational)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1">
                      Script
                    </label>
                    <textarea
                      rows={4}
                      value={ttsScript}
                      onChange={(e) => setTtsScript(e.target.value)}
                      className="w-full px-3 py-2 text-[13px] rounded-lg border border-[#D1D5DB] focus:border-[#7C3AED] focus:outline-none resize-none"
                    />
                  </div>
                </>
              ) : (
                <div className="rounded-xl bg-[#111827] h-44 flex flex-col items-center justify-center gap-2 text-white/90">
                  {recordModal === 'audio' ? (
                    <Mic className="w-9 h-9 text-[#A78BFA]" />
                  ) : (
                    <Video className="w-9 h-9 text-[#A78BFA]" />
                  )}
                  <span className="text-xs text-white/75">
                    Frontend capture preview ready
                  </span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRecordModal(null)}
                  className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4B5563] hover:bg-[#F3F4F6] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCompleteRecordAction}
                  className="px-4 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[13px] font-semibold cursor-pointer"
                >
                  {recordModal === 'tts' ? 'Save to timeline' : 'Add sample take'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* EXPORT MODAL                                                         */}
      {/* ==================================================================== */}
      {exportOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setExportOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white border border-[#E5E7EB] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#EEF0F4] flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-[#111827]">Export video</h3>
              <button
                type="button"
                onClick={() => setExportOpen(false)}
                className="p-1 rounded-md text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-2">
                {(['480p', '720p', '1080p', '4k'] as const).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setExportQuality(q)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                      exportQuality === q
                        ? 'border-[#7C3AED] bg-[#FAF5FF]'
                        : 'border-[#E5E7EB] hover:bg-[#FAFAFB]'
                    }`}
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-[#111827]">
                        {q.toUpperCase()} Video Quality
                      </div>
                      <div className="text-[11px] text-[#6B7280]">
                        {q === '480p' && 'For drafts & quick previews'}
                        {q === '720p' && 'For social media & web'}
                        {q === '1080p' && 'Full HD · Recommended'}
                        {q === '4k' && 'Ultra HD · Cinema clarity'}
                      </div>
                    </div>
                    {exportQuality === q && <Check className="w-4 h-4 text-[#7C3AED]" />}
                  </button>
                ))}
              </div>

              {exportProgress !== null && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono tabular-nums text-[#374151]">
                    <span>{exportDone ? 'Export complete' : 'Rendering preview...'}</span>
                    <span>{exportProgress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full bg-[#7C3AED] transition-all duration-200"
                      style={{ width: `${exportProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleRunExport}
                className="w-full py-2.5 px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{exportDone ? 'Export again' : `Export ${exportQuality.toUpperCase()}`}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* SETTINGS POPOVER & HELP MODAL                                        */}
      {/* ==================================================================== */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/25 flex items-start justify-end p-14"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-64 rounded-2xl bg-white border border-[#E5E7EB] shadow-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-bold text-[#111827]">Editor settings</span>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1 text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="text-[#4B5563]">Frame rate</span>
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#F3F4F6]">
                {([30, 60] as const).map((fps) => (
                  <button
                    key={fps}
                    type="button"
                    onClick={() => setFpsSetting(fps)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      fpsSetting === fps ? 'bg-white text-[#111827] shadow-xs' : 'text-[#6B7280]'
                    }`}
                  >
                    {fps} fps
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {helpOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setHelpOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white border border-[#E5E7EB] shadow-2xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-[#111827]">Keyboard shortcuts</h3>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="p-1 rounded-md text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-[12.5px]">
              {[
                ['Space', 'Play / Pause'],
                ['← / →', 'Jump backward / forward 5s'],
                ['Ctrl + Z', 'Undo'],
                ['Ctrl + Shift + Z', 'Redo'],
              ].map(([k, desc]) => (
                <div key={k} className="flex items-center justify-between py-1 border-b border-[#F3F4F6] last:border-0">
                  <span className="text-[#4B5563]">{desc}</span>
                  <kbd className="px-2 py-0.5 rounded bg-[#F3F4F6] font-mono text-[11px] text-[#111827]">
                    {k}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Transient Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[#1F2328] text-white text-[12.5px] font-medium shadow-lg pointer-events-none">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
