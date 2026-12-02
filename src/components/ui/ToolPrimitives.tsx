import React, { useState } from 'react';
import {
  ArrowLeftRight,
  AudioLines,
  Braces,
  Check,
  Clock,
  Code2,
  Contrast,
  Copy,
  Download,
  Feather,
  FileSpreadsheet,
  FileText,
  Film,
  GitCompare,
  Image,
  KeyRound,
  Layers,
  LayoutGrid,
  Minimize2,
  Music,
  Palette,
  Play,
  Regex,
  Scissors,
  ShieldCheck,
  SlidersHorizontal,
  Table2,
  Type,
  Wrench,
} from 'lucide-react';
import type { ToolIconName } from '../../types/tools';

export function TaskConvertLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top-right sweeping blue rounded arrow */}
      <path
        d="M15.2 15.8C17.2 11.4 21.8 8.8 26.8 9.6C31.2 10.3 34.4 14 34.4 18.4C34.4 22.8 31.1 26.3 26.7 26.9L25.4 27.1"
        stroke="#1660F3"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.8 22.7L23.9 27.3L28.7 30.8"
        stroke="#1660F3"
        strokeWidth="4.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-left sweeping cobalt rounded arrow */}
      <path
        d="M24.8 24.2C22.8 28.6 18.2 31.2 13.2 30.4C8.8 29.7 5.6 26 5.6 21.6C5.6 17.2 8.9 13.7 13.3 13.1L14.6 12.9"
        stroke="#2563EB"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 17.3L16.1 12.7L11.3 9.2"
        stroke="#2563EB"
        strokeWidth="4.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToolIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolIconName;
  className?: string;
}) {
  switch (name) {
    case 'FileText':
      return <FileText className={className} />;
    case 'Image':
      return <Image className={className} />;
    case 'Play':
      return <Play className={className} />;
    case 'Music':
      return <Music className={className} />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} />;
    case 'Feather':
      return <Feather className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'LayoutGrid':
      return <LayoutGrid className={className} />;
    case 'Minimize2':
      return <Minimize2 className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Scissors':
      return <Scissors className={className} />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal className={className} />;
    case 'Film':
      return <Film className={className} />;
    case 'AudioLines':
      return <AudioLines className={className} />;
    case 'Table2':
      return <Table2 className={className} />;
    case 'Braces':
      return <Braces className={className} />;
    case 'ArrowLeftRight':
      return <ArrowLeftRight className={className} />;
    case 'Regex':
      return <Regex className={className} />;
    case 'KeyRound':
      return <KeyRound className={className} />;
    case 'Contrast':
      return <Contrast className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Type':
      return <Type className={className} />;
    case 'GitCompare':
      return <GitCompare className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    default:
      return <Wrench className={className} />;
  }
}

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  disabled = false,
  variant = 'secondary',
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value || disabled) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const base =
    'inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

  const styles =
    variant === 'primary'
      ? 'bg-[#1660F3] text-white hover:bg-[#1252D6]'
      : variant === 'ghost'
        ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
        : 'bg-white text-slate-700 border border-[#DCE3EE] hover:bg-slate-50 hover:text-slate-900';

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !value}
      className={`${base} ${styles}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function DownloadButton({
  value,
  filename,
  mimeType = 'text/plain;charset=utf-8',
  label = 'Download',
  disabled = false,
}: {
  value: string;
  filename: string;
  mimeType?: string;
  label?: string;
  disabled?: boolean;
}) {
  const handleDownload = () => {
    if (!value || disabled) return;
    const blob = new Blob([value], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={disabled || !value}
      className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-lg border border-[#DCE3EE] bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
    >
      <Download className="w-3.5 h-3.5" />
      <span>{label}</span>
    </button>
  );
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
