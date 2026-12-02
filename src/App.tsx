import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  CATEGORY_BY_ID,
  CATEGORY_CARDS,
  TOOL_BY_ID,
  TOOLS,
  type ToolCategory,
  type ToolId,
} from './types/tools';
import { CommandPalette } from './components/CommandPalette';
import { DirectoryHome } from './components/DirectoryHome';
import { TaskConvertLogo, ToolIcon } from './components/ui/ToolPrimitives';
import {
  CompressPdfTool,
  MergePdfTool,
  PdfToWordTool,
  SplitPdfTool,
} from './components/tools/PdfTools';
import {
  CsvConverterTool,
  DocumentConverterTool,
  ImageStudioTool,
  MediaAudioTool,
} from './components/tools/MediaTools';
import {
  Base64UrlTool,
  JsonFormatterTool,
  JwtInspectorTool,
  RegexTesterTool,
} from './components/tools/DeveloperTools';
import {
  ColorContrastTool,
  CssShadowTool,
  GradientBuilderTool,
} from './components/tools/DesignTools';
import {
  TextDiffTool,
  TextTransformTool,
  WordCounterTool,
} from './components/tools/WritingTools';
import {
  PasswordGeneratorTool,
  UnitTimestampTool,
} from './components/tools/ConverterTools';
import { VideoEditorStudio } from './components/tools/VideoEditorStudio';

type NavMenuKey = 'tools' | 'pdf' | 'image' | 'video' | 'audio' | 'document' | 'developer';

const NAV_DROPDOWNS: { key: NavMenuKey; label: string }[] = [
  { key: 'tools', label: 'Tools' },
  { key: 'pdf', label: 'PDF' },
  { key: 'image', label: 'Image' },
  { key: 'video', label: 'Video' },
  { key: 'audio', label: 'Audio' },
  { key: 'document', label: 'Document' },
  { key: 'developer', label: 'Developer' },
];

function renderToolWorkspace(toolId: ToolId) {
  switch (toolId) {
    case 'pdf-to-word':
      return <PdfToWordTool />;
    case 'compress-pdf':
      return <CompressPdfTool />;
    case 'merge-pdf':
      return <MergePdfTool />;
    case 'split-pdf':
      return <SplitPdfTool />;
    case 'image-compressor':
      return <ImageStudioTool initialMode="compress" />;
    case 'image-converter':
      return <ImageStudioTool initialMode="convert" />;
    case 'image-resizer':
      return <ImageStudioTool initialMode="resize" />;
    case 'mp4-to-mp3':
      return <MediaAudioTool mode="extract" />;
    case 'video-frame-extractor':
      return <MediaAudioTool mode="frames" />;
    case 'audio-trimmer':
      return <MediaAudioTool mode="trim" />;
    case 'document-converter':
      return <DocumentConverterTool />;
    case 'csv-to-json':
      return <CsvConverterTool />;
    case 'text-transform':
      return <TextTransformTool />;
    case 'word-counter':
      return <WordCounterTool />;
    case 'text-diff':
      return <TextDiffTool />;
    case 'json-formatter':
      return <JsonFormatterTool />;
    case 'base64-url':
      return <Base64UrlTool />;
    case 'regex-tester':
      return <RegexTesterTool />;
    case 'jwt-inspector':
      return <JwtInspectorTool />;
    case 'color-contrast':
      return <ColorContrastTool />;
    case 'css-shadow':
      return <CssShadowTool />;
    case 'gradient-builder':
      return <GradientBuilderTool />;
    case 'password-gen':
      return <PasswordGeneratorTool />;
    case 'unit-timestamp':
      return <UnitTimestampTool />;
    default:
      return null;
  }
}

export default function App() {
  const [activeToolId, setActiveToolId] = useState<ToolId | null>('video-editor');
  const [activeCategory, setActiveCategory] = useState<ToolCategory | null>('video');
  const [openDropdown, setOpenDropdown] = useState<NavMenuKey | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const goHome = () => {
    setActiveToolId(null);
    setActiveCategory(null);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategory = (cat: ToolCategory) => {
    setActiveToolId(null);
    setActiveCategory(cat);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTool = (id: ToolId) => {
    setActiveToolId(id);
    setActiveCategory(TOOL_BY_ID[id].category);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTool = activeToolId ? TOOL_BY_ID[activeToolId] : null;
  const activeCategoryDef = activeCategory ? CATEGORY_BY_ID[activeCategory] : null;
  const categoryTools = activeCategory
    ? TOOLS.filter((t) => t.category === activeCategory)
    : [];

  if (activeToolId === 'video-editor') {
    return (
      <>
        <VideoEditorStudio
          onBackHome={goHome}
          onOpenToolList={() => openCategory('video')}
        />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectTool={openTool}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0F172A]">
      {/* Exact TaskConvert Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-[72px] bg-white border-b border-[#EEF2F7]">
        <div
          ref={navRef}
          className="max-w-[1260px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-6"
        >
          {/* Left: TaskConvert Brand Logo & Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#334155] hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={goHome}
              className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <TaskConvertLogo className="w-8 h-8 shrink-0" />
              <span className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#0F172A]">
                TaskConvert
              </span>
            </button>
          </div>

          {/* Center: 7 Dropdown Navigation Links */}
          <nav
            aria-label="Primary tool categories"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_DROPDOWNS.map((item) => {
              const isOpen = openDropdown === item.key;
              const dropdownTools =
                item.key === 'tools'
                  ? null
                  : TOOLS.filter((t) => t.category === item.key);

              return (
                <div key={item.key} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.key ? null : item.key))
                    }
                    className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isOpen
                        ? 'text-[#1660F3]'
                        : 'text-[#1E293B] hover:text-[#1660F3]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#64748B] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1660F3]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute top-[calc(100%+10px)] z-40 rounded-2xl bg-white border border-[#EAEFF6] shadow-[0_16px_44px_rgba(15,23,42,0.1)] p-2.5 ${
                        item.key === 'tools'
                          ? 'left-1/2 -translate-x-1/2 w-[540px]'
                          : 'left-0 w-[300px]'
                      }`}
                    >
                      {item.key === 'tools' ? (
                        <div className="grid grid-cols-2 gap-1.5">
                          {CATEGORY_CARDS.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => openCategory(cat.id)}
                              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F8FAFD] transition-colors text-left cursor-pointer"
                            >
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${cat.iconBgClass} ${cat.iconColorClass}`}
                              >
                                <ToolIcon name={cat.iconName} className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#0F172A] truncate">
                                  {cat.title}
                                </div>
                                <div className="text-xs text-[#64748B] truncate">
                                  {cat.description}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-1">
                          {dropdownTools?.map((tool) => (
                            <button
                              key={tool.id}
                              type="button"
                              onClick={() => openTool(tool.id)}
                              className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F8FAFD] transition-colors text-left cursor-pointer"
                            >
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${tool.iconBgClass} ${tool.iconColorClass}`}
                              >
                                <ToolIcon name={tool.iconName} className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#0F172A] truncate">
                                  {tool.name}
                                </div>
                                <div className="text-xs text-[#64748B] truncate">
                                  {tool.description}
                                </div>
                              </div>
                            </button>
                          ))}
                          <div className="pt-1.5 mt-1.5 border-t border-[#F1F5F9]">
                            <button
                              type="button"
                              onClick={() => openCategory(item.key as ToolCategory)}
                              className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-[#1660F3] hover:bg-[#F4F8FF] rounded-lg cursor-pointer"
                            >
                              <span>View all {item.label} tools</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Rounded Square Search Icon Button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search tools"
              title="Search tools (⌘K)"
              className="w-10 h-10 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] hover:border-[#CBD5E1] shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex items-center justify-center text-[#1E293B] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>

        {/* Mobile Category Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-[#EEF2F7] bg-white shadow-lg px-5 py-4">
            <div className="grid grid-cols-2 gap-2">
              {CATEGORY_CARDS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => openCategory(cat.id)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#EEF2F7] hover:bg-[#F8FAFD] text-left cursor-pointer"
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cat.iconBgClass} ${cat.iconColorClass}`}
                  >
                    <ToolIcon name={cat.iconName} className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#0F172A] truncate">
                    {cat.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTool ? (
          /* Active Interactive Tool Studio */
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-8 pb-20 space-y-6">
            {/* Breadcrumb & Back */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
              >
                <button
                  type="button"
                  onClick={goHome}
                  className="hover:text-[#0F172A] cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                <button
                  type="button"
                  onClick={() => openCategory(activeTool.category)}
                  className="hover:text-[#0F172A] cursor-pointer"
                >
                  {activeTool.categoryLabel}
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                <span className="text-[#0F172A]">{activeTool.name}</span>
              </nav>

              <button
                type="button"
                onClick={() => openCategory(activeTool.category)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#1660F3] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All {activeTool.categoryLabel}</span>
              </button>
            </div>

            {/* Tool Header Card */}
            <div className="rounded-[20px] bg-white border border-[#EAEFF6] shadow-[0_4px_20px_rgba(15,23,42,0.035)] p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-4 pb-6 border-b border-[#EEF2F7]">
                <div
                  className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 ${activeTool.iconBgClass} ${activeTool.iconColorClass}`}
                >
                  <ToolIcon name={activeTool.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F172A]">
                    {activeTool.name}
                  </h1>
                  <p className="text-sm text-[#475569] mt-1">{activeTool.description}</p>
                </div>
              </div>

              <div>{renderToolWorkspace(activeTool.id)}</div>
            </div>
          </div>
        ) : activeCategoryDef ? (
          /* Category Dedicated Directory View */
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={goHome}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#1660F3] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Categories</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${activeCategoryDef.iconBgClass} ${activeCategoryDef.iconColorClass}`}
              >
                <ToolIcon name={activeCategoryDef.iconName} className="w-7 h-7" />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
                  {activeCategoryDef.title}
                </h1>
                <p className="text-sm text-[#475569] mt-1">{activeCategoryDef.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {categoryTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => openTool(tool.id)}
                  className="group flex flex-col justify-between p-5 rounded-[18px] bg-white border border-[#EAEFF6] shadow-[0_4px_20px_rgba(15,23,42,0.035)] hover:border-[#BFDBFE] hover:shadow-[0_10px_28px_rgba(15,23,42,0.065)] hover:-translate-y-0.5 transition-all duration-150 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 ${tool.iconBgClass} ${tool.iconColorClass}`}
                    >
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-base font-bold text-[#0F172A] group-hover:text-[#1660F3] transition-colors">
                        {tool.name}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {tool.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#1660F3]">
                    <span>Open Tool</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Default Home Landing View matching reference UI exactly */
          <DirectoryHome onOpenCategory={openCategory} onOpenTool={openTool} />
        )}
      </main>

      {/* Quick Search Modal */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectTool={openTool}
      />
    </div>
  );
}
