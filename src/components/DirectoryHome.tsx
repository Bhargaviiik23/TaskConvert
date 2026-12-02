import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  CATEGORY_CARDS,
  POPULAR_TOOL_IDS,
  TOOL_BY_ID,
  TOOLS,
  type ToolCategory,
  type ToolId,
} from '../types/tools';
import { ToolIcon } from './ui/ToolPrimitives';

interface DirectoryHomeProps {
  onOpenCategory: (category: ToolCategory) => void;
  onOpenTool: (id: ToolId) => void;
}

export function DirectoryHome({ onOpenCategory, onOpenTool }: DirectoryHomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const liveMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q))
    );
  }, [searchQuery]);

  const submittedMatches = useMemo(() => {
    const q = submittedQuery.trim().toLowerCase();
    if (!q) return null;
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q))
    );
  }, [submittedQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSubmittedQuery('');
      return;
    }
    if (liveMatches.length === 1) {
      onOpenTool(liveMatches[0].id);
      return;
    }
    setSubmittedQuery(trimmed);
    setSearchFocused(false);
  };

  const popularTools = POPULAR_TOOL_IDS.map((id) => TOOL_BY_ID[id]).filter(Boolean);

  return (
    <div className="w-full max-w-[1220px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20">
      {/* Centered Hero Section matching TaskConvert mockup */}
      <section className="text-center max-w-3xl mx-auto">
        <h1
          className="font-display text-[34px] sm:text-[44px] md:text-[48px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.12]"
          style={{ textWrap: 'balance' }}
        >
          Online Tools for Everyday Tasks
        </h1>
        <p className="mt-3.5 text-[16px] sm:text-[18px] text-[#475569] font-normal leading-relaxed">
          Convert, edit, compress, and manage your files in seconds.
        </p>

        {/* Centered Rounded Search Bar with Primary Blue Search Button */}
        <form
          onSubmit={handleSearchSubmit}
          className="mt-8 max-w-[660px] mx-auto relative"
        >
          <div className="flex items-center gap-2.5 p-1.5 pl-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_6px_24px_rgba(15,23,42,0.05)] focus-within:border-[#1660F3] focus-within:ring-2 focus-within:ring-[#1660F3]/15 transition-all">
            <Search className="w-5 h-5 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 160)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!e.target.value.trim()) setSubmittedQuery('');
              }}
              placeholder="Search tools... (e.g. PDF to Word, Image Compressor)"
              aria-label="Search tools"
              className="flex-1 min-w-0 py-2 bg-transparent text-[15px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery('');
                  setSubmittedQuery('');
                }}
                className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="px-6 sm:px-7 py-2.5 rounded-xl bg-[#1660F3] hover:bg-[#1252D6] text-white text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Search
            </button>
          </div>

          {/* Instant Live Suggestions Dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_14px_36px_rgba(15,23,42,0.1)] overflow-hidden text-left">
              {liveMatches.length === 0 ? (
                <div className="px-5 py-4 text-sm text-[#64748B]">
                  No tools found for "{searchQuery}".
                </div>
              ) : (
                <div className="max-h-[300px] overflow-y-auto divide-y divide-[#F1F5F9]">
                  {liveMatches.slice(0, 6).map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onOpenTool(tool.id);
                      }}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F8FAFD] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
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
                            {tool.categoryLabel} · {tool.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </form>
      </section>

      {/* Submitted Search Results Strip (only when user submits a search query) */}
      {submittedMatches !== null && (
        <section className="mt-10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Search Results for "{submittedQuery}" ({submittedMatches.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSubmittedQuery('');
              }}
              className="text-xs font-medium text-[#1660F3] hover:underline cursor-pointer"
            >
              Clear Search
            </button>
          </div>

          {submittedMatches.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white border border-[#EAEFF6] text-center text-sm text-[#64748B]">
              No matching tools found. Try searching for PDF, Image, MP4, JSON, or Text.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {submittedMatches.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onOpenTool(tool.id)}
                  className="group flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#EAEFF6] shadow-[0_3px_14px_rgba(15,23,42,0.03)] hover:border-[#BFDBFE] transition-all text-left cursor-pointer"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tool.iconBgClass} ${tool.iconColorClass}`}
                  >
                    <ToolIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#1660F3] transition-colors">
                      {tool.name}
                    </div>
                    <div className="text-xs text-[#64748B] mt-0.5 line-clamp-2">
                      {tool.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 8-Card Category Grid (4 columns x 2 rows) matching mockup */}
      <section aria-label="Tool categories" className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_CARDS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onOpenCategory(cat.id)}
              className="group flex items-start gap-4 p-5 rounded-[18px] bg-white border border-[#EAEFF6] shadow-[0_4px_20px_rgba(15,23,42,0.035)] hover:border-[#CBD5E1] hover:shadow-[0_10px_28px_rgba(15,23,42,0.065)] hover:-translate-y-0.5 transition-all duration-150 text-left cursor-pointer"
            >
              <div
                className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 ${cat.iconBgClass} ${cat.iconColorClass}`}
              >
                <ToolIcon name={cat.iconName} className="w-[22px] h-[22px]" />
              </div>

              <div className="flex-1 min-w-0 pr-1">
                <h2 className="text-[16px] font-bold text-[#0F172A] leading-snug group-hover:text-[#1660F3] transition-colors">
                  {cat.title}
                </h2>
                <p className="mt-1 text-[13.5px] leading-[1.45] text-[#475569]">
                  {cat.description}
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#475569] self-center shrink-0 group-hover:text-[#1660F3] group-hover:translate-x-0.5 transition-all duration-150" />
            </button>
          ))}
        </div>
      </section>

      {/* Popular Tools Section (5 horizontal compact cards) matching mockup */}
      <section aria-label="Popular tools" className="mt-12">
        <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] mb-5">
          Popular Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {popularTools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => onOpenTool(tool.id)}
              className="group flex items-center gap-3.5 px-4 py-3.5 rounded-[14px] bg-white border border-[#EAEFF6] shadow-[0_3px_14px_rgba(15,23,42,0.03)] hover:border-[#BFDBFE] hover:shadow-[0_8px_20px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 transition-all duration-150 text-left cursor-pointer"
            >
              <div
                className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${tool.iconBgClass} ${tool.iconColorClass}`}
              >
                <ToolIcon name={tool.iconName} className="w-[19px] h-[19px]" />
              </div>
              <span className="text-[15px] font-semibold text-[#0F172A] group-hover:text-[#1660F3] transition-colors whitespace-nowrap truncate">
                {tool.shortName}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
