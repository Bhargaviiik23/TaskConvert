import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  Plus,
  Star,
} from 'lucide-react';

export interface TextStylePreset {
  id: string;
  label: string;
  category:
    | 'plain'
    | 'styles'
    | 'title'
    | 'two-line'
    | 'caption'
    | 'special'
    | 'intro-outro';
  text: string;
  subtext?: string;
  fontSize: number;
  color: string;
  yPos: number;
  variant:
    | 'plain'
    | 'outline'
    | 'box'
    | 'pride'
    | 'button'
    | 'bubble'
    | 'retro'
    | 'typewriter'
    | 'circular'
    | 'groovy'
    | 'fireworks'
    | 'smoke'
    | 'framed'
    | 'tidal'
    | 'double-line'
    | 'blue-banner'
    | 'glow'
    | 'statement'
    | 'mirror'
    | 'bouncing'
    | 'gliding'
    | 'funky'
    | 'modern'
    | 'zoom-duo'
    | 'subtitle'
    | 'karaoke'
    | 'multiline'
    | 'plunging-left'
    | 'lower-split'
    | 'lower-teal'
    | 'lower-min'
    | 'rapid'
    | 'quote'
    | 'rating'
    | 'credits'
    | 'timer'
    | 'sale'
    | 'meme'
    | 'intro-mirror'
    | 'intro-funky'
    | 'intro-clean'
    | 'intro-taupe'
    | 'intro-navy';
}

const CHECKER_BG: React.CSSProperties = {
  backgroundColor: '#E5E7EB',
  backgroundImage:
    'linear-gradient(45deg, #D1D5DB 25%, transparent 25%), linear-gradient(-45deg, #D1D5DB 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #D1D5DB 75%), linear-gradient(-45deg, transparent 75%, #D1D5DB 75%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0px',
};

export const TEXT_STYLE_PRESETS: TextStylePreset[] = [
  // Plain text
  {
    id: 'plain-text',
    label: 'Plain text',
    category: 'plain',
    text: 'Text',
    fontSize: 56,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'plain',
  },

  // Text styles
  {
    id: 'style-creator',
    label: 'Creator',
    category: 'styles',
    text: 'CREATOR',
    fontSize: 58,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'outline',
  },
  {
    id: 'style-textbox',
    label: 'Text box',
    category: 'styles',
    text: 'Text box',
    fontSize: 50,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'box',
  },
  {
    id: 'style-pride',
    label: 'Pride',
    category: 'styles',
    text: 'Pride',
    fontSize: 60,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'pride',
  },
  {
    id: 'style-button',
    label: 'Button',
    category: 'styles',
    text: 'Button',
    fontSize: 44,
    color: '#111827',
    yPos: 50,
    variant: 'button',
  },
  {
    id: 'style-bubble',
    label: 'Bubble',
    category: 'styles',
    text: 'Bubble',
    fontSize: 58,
    color: '#B5F44A',
    yPos: 50,
    variant: 'bubble',
  },
  {
    id: 'style-retro',
    label: 'Retro',
    category: 'styles',
    text: 'RETRO',
    fontSize: 60,
    color: '#18181B',
    yPos: 50,
    variant: 'retro',
  },

  // Title (17 items)
  {
    id: 'title-typewriter',
    label: 'Typewriter',
    category: 'title',
    text: 'Typewriter',
    fontSize: 44,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'typewriter',
  },
  {
    id: 'title-circular',
    label: 'Circular',
    category: 'title',
    text: 'Circular',
    fontSize: 52,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'circular',
  },
  {
    id: 'title-groovy',
    label: 'Groovy',
    category: 'title',
    text: 'GROOVY',
    fontSize: 58,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'groovy',
  },
  {
    id: 'title-fireworks',
    label: 'Fireworks',
    category: 'title',
    text: 'Fireworks',
    fontSize: 48,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'fireworks',
  },
  {
    id: 'title-smoke',
    label: 'Smoke',
    category: 'title',
    text: 'Smoke',
    fontSize: 56,
    color: '#CBD5E1',
    yPos: 50,
    variant: 'smoke',
  },
  {
    id: 'title-fade',
    label: 'Fade',
    category: 'title',
    text: 'Fade',
    fontSize: 54,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'plain',
  },
  {
    id: 'title-clean',
    label: 'Clean Title',
    category: 'title',
    text: 'Clean Title',
    fontSize: 46,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'framed',
  },
  {
    id: 'title-tidal',
    label: 'Tidal',
    category: 'title',
    text: 'TIDAL',
    fontSize: 52,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'tidal',
  },
  {
    id: 'title-split',
    label: 'Retro Split',
    category: 'title',
    text: 'Split',
    fontSize: 56,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'groovy',
  },
  {
    id: 'title-double-line',
    label: 'Double Line',
    category: 'title',
    text: 'Double Line',
    fontSize: 48,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'double-line',
  },
  {
    id: 'title-push-through',
    label: 'Push Through',
    category: 'title',
    text: 'PUSH THROUGH',
    fontSize: 54,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'blue-banner',
  },
  {
    id: 'title-large-heading',
    label: 'Large heading',
    category: 'title',
    text: 'Large heading',
    fontSize: 56,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'plain',
  },
  {
    id: 'title-outline-shadow',
    label: 'Outline shadow',
    category: 'title',
    text: 'Outline shadow',
    fontSize: 50,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'outline',
  },
  {
    id: 'title-quick-peek',
    label: 'Quick Peek',
    category: 'title',
    text: 'Quick Peek',
    fontSize: 50,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'box',
  },
  {
    id: 'title-stencil',
    label: 'Stencil',
    category: 'title',
    text: 'Stencil',
    fontSize: 54,
    color: '#111827',
    yPos: 50,
    variant: 'modern',
  },
  {
    id: 'title-make-it-glow',
    label: 'Make it glow',
    category: 'title',
    text: 'MAKE IT GLOW',
    fontSize: 54,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'glow',
  },
  {
    id: 'title-statement',
    label: 'Statement',
    category: 'title',
    text: 'Statement',
    fontSize: 52,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'statement',
  },

  // Two Line (6 items)
  {
    id: 'two-mirror',
    label: 'Mirror Title',
    category: 'two-line',
    text: 'Mirror',
    subtext: 'Title',
    fontSize: 50,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'mirror',
  },
  {
    id: 'two-bouncing',
    label: 'Bouncing Title',
    category: 'two-line',
    text: 'Bouncing',
    subtext: 'Title',
    fontSize: 50,
    color: '#F59E0B',
    yPos: 50,
    variant: 'bouncing',
  },
  {
    id: 'two-gliding',
    label: 'Gliding Title',
    category: 'two-line',
    text: 'Gliding',
    subtext: 'Title',
    fontSize: 48,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'gliding',
  },
  {
    id: 'two-funky',
    label: 'Funky Title',
    category: 'two-line',
    text: 'Funky',
    subtext: 'Title',
    fontSize: 48,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'funky',
  },
  {
    id: 'two-modern',
    label: 'Modern Title',
    category: 'two-line',
    text: 'Modern',
    subtext: 'Title',
    fontSize: 48,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'modern',
  },
  {
    id: 'two-zoom',
    label: 'Fade in and Zoom',
    category: 'two-line',
    text: 'Zoom',
    subtext: 'Fade in and',
    fontSize: 56,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'zoom-duo',
  },

  // Caption (8 items)
  {
    id: 'cap-subtitle',
    label: 'Subtitle',
    category: 'caption',
    text: 'Subtitle',
    fontSize: 36,
    color: '#FFFFFF',
    yPos: 86,
    variant: 'subtitle',
  },
  {
    id: 'cap-karaoke',
    label: 'Karaoke title',
    category: 'caption',
    text: 'Karaoke title',
    fontSize: 36,
    color: '#F87171',
    yPos: 86,
    variant: 'karaoke',
  },
  {
    id: 'cap-multiline',
    label: 'Multiline Title',
    category: 'caption',
    text: 'Multiline',
    subtext: 'Title',
    fontSize: 40,
    color: '#FFFFFF',
    yPos: 80,
    variant: 'multiline',
  },
  {
    id: 'cap-plunging',
    label: 'Plunging Title',
    category: 'caption',
    text: 'Plunging',
    subtext: 'Title',
    fontSize: 38,
    color: '#FFFFFF',
    yPos: 82,
    variant: 'plunging-left',
  },
  {
    id: 'cap-lower-split',
    label: 'Lower third Split',
    category: 'caption',
    text: 'Lower third',
    subtext: 'Split',
    fontSize: 38,
    color: '#FFFFFF',
    yPos: 82,
    variant: 'lower-split',
  },
  {
    id: 'cap-lower-teal',
    label: 'Lower third Teal',
    category: 'caption',
    text: 'Lower',
    subtext: 'third',
    fontSize: 38,
    color: '#FFFFFF',
    yPos: 82,
    variant: 'lower-teal',
  },
  {
    id: 'cap-lower-min',
    label: 'Lower third Minimalist',
    category: 'caption',
    text: 'Lower third',
    subtext: 'Minimalist',
    fontSize: 38,
    color: '#FFFFFF',
    yPos: 82,
    variant: 'lower-min',
  },
  {
    id: 'cap-rapid',
    label: 'Rapid',
    category: 'caption',
    text: 'Rapid',
    fontSize: 42,
    color: '#FFFFFF',
    yPos: 88,
    variant: 'rapid',
  },

  // Special (6 items)
  {
    id: 'spec-quote',
    label: 'Quote',
    category: 'special',
    text: 'Quote',
    subtext: '- Author',
    fontSize: 44,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'quote',
  },
  {
    id: 'spec-rating',
    label: 'Rating',
    category: 'special',
    text: 'Rating',
    subtext: 'Title',
    fontSize: 44,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'rating',
  },
  {
    id: 'spec-credits',
    label: 'Credits Roll',
    category: 'special',
    text: 'Credits Roll',
    subtext: 'Enter Text',
    fontSize: 44,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'credits',
  },
  {
    id: 'spec-timer',
    label: 'Countdown Timer',
    category: 'special',
    text: '01:00',
    fontSize: 56,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'timer',
  },
  {
    id: 'spec-sale',
    label: 'Sale Banner',
    category: 'special',
    text: 'SALE • SALE • SALE',
    fontSize: 48,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'sale',
  },
  {
    id: 'spec-meme',
    label: 'Meme Text',
    category: 'special',
    text: 'Meme',
    subtext: 'Text',
    fontSize: 50,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'meme',
  },

  // Intro / Outro (5 items)
  {
    id: 'io-mirror',
    label: 'Mirror Intro',
    category: 'intro-outro',
    text: 'Mirror',
    subtext: 'Intro',
    fontSize: 54,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'intro-mirror',
  },
  {
    id: 'io-funky',
    label: 'Funky Intro',
    category: 'intro-outro',
    text: 'Funky',
    subtext: 'Intro',
    fontSize: 54,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'intro-funky',
  },
  {
    id: 'io-clean',
    label: 'Clean Intro',
    category: 'intro-outro',
    text: 'Clean',
    subtext: 'Intro',
    fontSize: 52,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'intro-clean',
  },
  {
    id: 'io-taupe',
    label: 'Plunging Intro/Outro',
    category: 'intro-outro',
    text: 'Plunging',
    subtext: 'Intro/Outro',
    fontSize: 44,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'intro-taupe',
  },
  {
    id: 'io-navy',
    label: 'Plunging Dark Intro',
    category: 'intro-outro',
    text: 'Plunging',
    subtext: 'Intro/Outro',
    fontSize: 44,
    color: '#FFFFFF',
    yPos: 50,
    variant: 'intro-navy',
  },
];

function TextPresetCard({
  preset,
  onSelect,
}: {
  preset: TextStylePreset;
  onSelect: (preset: TextStylePreset) => void;
}) {
  const renderArtwork = () => {
    switch (preset.id) {
      case 'plain-text':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="text-[19px] font-bold text-white tracking-[-0.01em]">
              Text
            </span>
          </div>
        );

      case 'style-creator':
        return (
          <div style={CHECKER_BG} className="w-full h-full flex items-center justify-center px-1">
            <span
              className="text-[16px] font-black uppercase tracking-[-0.02em] text-white"
              style={{
                WebkitTextStroke: '1.5px #111827',
                textShadow: '0 2px 0 #111827',
              }}
            >
              CREATOR
            </span>
          </div>
        );

      case 'style-textbox':
        return (
          <div style={CHECKER_BG} className="w-full h-full flex items-center justify-center px-2">
            <span className="px-2 py-1 bg-black text-white text-[15px] font-bold tracking-[-0.01em]">
              Text box
            </span>
          </div>
        );

      case 'style-pride':
        return (
          <div style={CHECKER_BG} className="w-full h-full flex items-center justify-center">
            <span
              className="text-[22px] font-black tracking-[-0.02em] text-white"
              style={{
                WebkitTextStroke: '0.9px #334155',
                textShadow:
                  '-1.5px 1.5px 0 #60A5FA, -3px 3px 0 #4ADE80, -4.5px 4.5px 0 #FACC15, -6px 6px 0 #FB923C, -7.5px 7.5px 0 #F43F5E',
              }}
            >
              Pride
            </span>
          </div>
        );

      case 'style-button':
        return (
          <div style={CHECKER_BG} className="w-full h-full flex items-center justify-center px-2">
            <span className="px-5 py-1.5 rounded-full bg-white text-[#111827] text-[13px] font-bold shadow-[0_3px_10px_rgba(0,0,0,0.22)]">
              Button
            </span>
          </div>
        );

      case 'style-bubble':
        return (
          <div style={CHECKER_BG} className="w-full h-full flex items-center justify-center">
            <span
              className="text-[20px] font-black tracking-[-0.03em] text-[#B5F44A]"
              style={{
                WebkitTextStroke: '1.2px #4D7C0F',
                textShadow: '0 1.5px 0 #365314',
              }}
            >
              Bubble
            </span>
          </div>
        );

      case 'style-retro':
        return (
          <div style={CHECKER_BG} className="w-full h-full flex items-center justify-center">
            <span
              className="text-[22px] font-black uppercase tracking-[-0.04em] text-[#1F2328] scale-y-125"
              style={{
                textShadow:
                  '0 2px 0 #FACC15, 0 4px 0 #FB923C, 0 6px 0 #EF4444, 0 8px 0 #2563EB',
              }}
            >
              RETRO
            </span>
          </div>
        );

      case 'title-typewriter':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="font-mono text-[13.5px] text-white tracking-tight flex items-center">
              Typewr
              <span className="inline-block w-[2px] h-4 bg-white ml-0.5" />
            </span>
          </div>
        );

      case 'title-circular':
        return (
          <div className="w-full h-full bg-black relative flex items-center justify-center overflow-hidden">
            <div className="w-[106%] h-[106%] rounded-full bg-[#3566B8] flex items-center justify-center">
              <div className="w-[74%] h-[74%] rounded-full bg-[#4B8CE8] flex items-center justify-center">
                <span className="text-[15px] font-bold text-white">Circular</span>
              </div>
            </div>
          </div>
        );

      case 'title-groovy':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span
              className="text-[16px] font-black uppercase tracking-wide text-white"
              style={{
                textShadow: '1.5px 1px 0 #EF4444, -1.5px -0.5px 0 #38BDF8',
              }}
            >
              GROOVY
            </span>
          </div>
        );

      case 'title-fireworks':
        return (
          <div className="w-full h-full bg-black relative flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              <circle cx="52" cy="54" r="10" fill="none" stroke="#C084FC" strokeWidth="1.2" strokeDasharray="10 4" />
              <circle cx="72" cy="46" r="8" fill="none" stroke="#818CF8" strokeWidth="1.2" />
              <circle cx="38" cy="59" r="7" fill="none" stroke="#4ADE80" strokeWidth="1.2" strokeDasharray="5 5" />
            </svg>
            <span className="relative z-10 text-[13px] font-semibold text-white">Fireworks</span>
          </div>
        );

      case 'title-smoke':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span
              className="text-[20px] font-extrabold text-[#9CA3AF] tracking-wider"
              style={{
                filter: 'blur(0.6px)',
                textShadow: '0 0 8px rgba(203,213,225,0.45)',
              }}
            >
              Smoke
            </span>
          </div>
        );

      case 'title-fade':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="text-[18px] font-bold text-white">Fade</span>
          </div>
        );

      case 'title-clean':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center p-3">
            <div className="border-[2px] border-[#F49797] px-3 py-1.5 text-center leading-tight">
              <div className="text-[12.5px] font-bold text-white">Clean</div>
              <div className="text-[12.5px] font-bold text-white">Title</div>
            </div>
          </div>
        );

      case 'title-tidal':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="text-[16px] font-light tracking-[0.18em] text-white/95 uppercase">
              TIDAL
            </span>
          </div>
        );

      case 'title-split':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="text-[19px] font-black italic tracking-tight text-white">Split</span>
          </div>
        );

      case 'title-double-line':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-1.5 px-2">
            <span className="w-14 h-[2.5px] bg-[#C084FC] rounded-full" />
            <span className="text-[14px] font-bold text-white leading-tight text-center">
              Double
              <br />
              Line
            </span>
          </div>
        );

      case 'title-push-through':
        return (
          <div className="w-full h-full bg-[#3D82E6] flex items-center justify-center px-1">
            <span className="text-[13.5px] font-black uppercase tracking-tight text-white scale-y-110">
              PUSH THROUGH
            </span>
          </div>
        );

      case 'title-large-heading':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center text-center leading-tight">
            <span className="text-[14px] font-bold text-white">
              Large
              <br />
              heading
            </span>
          </div>
        );

      case 'title-outline-shadow':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center text-center leading-tight">
            <span
              className="text-[14.5px] font-bold text-white"
              style={{ textShadow: '2px 2px 0 rgba(148,163,184,0.45)' }}
            >
              Outline
              <br />
              shadow
            </span>
          </div>
        );

      case 'title-quick-peek':
        return (
          <div className="w-full h-full bg-[#110D24] flex items-center justify-center px-2">
            <span className="text-[13px] font-semibold text-white">Quick Peek</span>
          </div>
        );

      case 'title-stencil':
        return (
          <div className="w-full h-full bg-[#523CC9] flex items-center justify-center">
            <span className="text-[17px] font-extrabold text-[#0B0B0F] tracking-tight">
              Stencil
            </span>
          </div>
        );

      case 'title-make-it-glow':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center text-center leading-[1.05]">
            <span
              className="text-[15.5px] font-black uppercase tracking-wide text-transparent"
              style={{
                WebkitTextStroke: '1px #FFFFFF',
                textShadow: '0 0 10px #F87171, 0 0 18px #EF4444',
              }}
            >
              MAKE IT
              <br />
              GLOW
            </span>
          </div>
        );

      case 'title-statement':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-1.5">
            <span className="font-serif text-[14.5px] font-bold text-white">Statement</span>
            <span className="w-6 h-[2px] bg-[#F09292]" />
          </div>
        );

      case 'two-mirror':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center px-2.5 gap-1">
            <span className="text-[15px] font-bold text-white leading-none">Mirror</span>
            <span className="w-full h-[3px] bg-[#F59E0B]" />
            <span className="text-[10.5px] text-white/90 leading-none">Title</span>
          </div>
        );

      case 'two-bouncing':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center leading-tight">
            <span className="text-[13.5px] font-bold text-white">Bouncing</span>
            <span className="text-[14px] font-bold text-[#F59E0B]">Title</span>
          </div>
        );

      case 'two-gliding':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-1">
            <span className="px-2 py-0.5 bg-[#1B1A26] text-[14px] font-bold text-white leading-tight">
              Gliding
            </span>
            <span className="px-2 py-0.5 bg-[#1B1A26] text-[14px] font-bold text-white leading-tight">
              Title
            </span>
          </div>
        );

      case 'two-funky':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center">
            <span className="px-2.5 py-0.5 bg-white text-[#5B42E6] text-[11px] font-bold rounded-t-[2px]">
              Funky
            </span>
            <span className="px-3.5 py-1 bg-[#5B42E6] text-white text-[14px] font-bold rounded-[2px]">
              Title
            </span>
          </div>
        );

      case 'two-modern':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-1.5">
            <span className="text-[12.5px] font-semibold text-white">Modern</span>
            <span className="px-3.5 py-0.5 bg-[#3B28CC] text-white text-[13px] font-bold">
              Title
            </span>
          </div>
        );

      case 'two-zoom':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-0.5">
            <span className="text-[8.5px] text-white/80">Fade in and</span>
            <span className="text-[19px] font-extrabold text-white leading-none">Zoom</span>
          </div>
        );

      case 'cap-subtitle':
        return (
          <div className="w-full h-full bg-black flex items-end justify-center pb-3">
            <span className="text-[11.5px] font-normal text-white/95">Subtitle</span>
          </div>
        );

      case 'cap-karaoke':
        return (
          <div className="w-full h-full bg-black flex items-end justify-center pb-3">
            <span className="text-[11px] font-medium">
              <span className="text-[#F87171]">Karao</span>
              <span className="text-white/90">ke title</span>
            </span>
          </div>
        );

      case 'cap-multiline':
        return (
          <div className="w-full h-full bg-black flex flex-col items-start justify-end p-2 gap-0.5">
            <span className="px-1.5 py-0.5 bg-[#3B82F6] text-white text-[11px] font-bold leading-none">
              Multiline
            </span>
            <span className="px-1.5 py-0.5 bg-[#3B82F6] text-white text-[11px] font-bold leading-none">
              Title
            </span>
          </div>
        );

      case 'cap-plunging':
        return (
          <div className="w-full h-full bg-black flex items-end justify-start p-2">
            <div className="flex items-stretch bg-[#181822] pr-3">
              <span className="w-[3px] bg-[#3B82F6]" />
              <div className="pl-2 py-1 leading-tight">
                <div className="text-[10.5px] font-bold text-white">Plunging</div>
                <div className="text-[8px] text-white/65">Title</div>
              </div>
            </div>
          </div>
        );

      case 'cap-lower-split':
        return (
          <div className="w-full h-full bg-black flex flex-col items-start justify-end p-2 gap-0.5">
            <span className="px-1.5 py-0.5 bg-[#6D4AFF] text-white text-[10.5px] font-bold leading-none">
              Lower third
            </span>
            <span className="px-1.5 py-0.5 bg-[#2A2259] text-white/85 text-[8px] leading-none">
              Split
            </span>
          </div>
        );

      case 'cap-lower-teal':
        return (
          <div className="w-full h-full bg-black flex items-end justify-start p-2">
            <div className="px-2 py-1 bg-[#228B7A] leading-tight">
              <div className="text-[10.5px] font-bold text-white">Lower</div>
              <div className="text-[8.5px] text-white/85">third</div>
            </div>
          </div>
        );

      case 'cap-lower-min':
        return (
          <div className="w-full h-full bg-black flex items-end justify-start p-2">
            <div className="flex items-stretch gap-1.5">
              <span className="w-[2.5px] bg-[#FACC15]" />
              <div className="leading-tight">
                <div className="text-[10.5px] font-bold text-white">Lower third</div>
                <div className="text-[8px] text-[#FACC15]">Minimalist</div>
              </div>
            </div>
          </div>
        );

      case 'cap-rapid':
        return (
          <div className="w-full h-full bg-black flex items-end">
            <div className="w-full py-1.5 bg-[#3B82F6] text-center text-[11.5px] font-bold text-white">
              Rapid
            </div>
          </div>
        );

      case 'spec-quote':
        return (
          <div className="w-full h-full bg-black relative flex flex-col items-center justify-center p-2">
            <span className="absolute left-2 top-3 text-[20px] font-black text-[#60A5FA] leading-none">
              &ldquo;
            </span>
            <span className="text-[12px] font-bold text-white">Quote</span>
            <span className="text-[9px] text-white/80 mt-0.5">- Author</span>
            <span className="absolute right-2 bottom-2 text-[20px] font-black text-[#60A5FA] leading-none">
              &rdquo;
            </span>
          </div>
        );

      case 'spec-rating':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-1">
            <span className="text-[12.5px] font-bold text-white leading-none">Rating</span>
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < 4 ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-[#52525B] fill-[#52525B]'
                  }`}
                />
              ))}
            </div>
            <span className="text-[7.5px] text-white/60 leading-none">Title</span>
          </div>
        );

      case 'spec-credits':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-1 px-1">
            <span className="text-[12.5px] font-bold text-white">Credits Roll</span>
            <div className="text-[7.5px] text-white/80 leading-[1.35] text-center">
              <div>Enter Text</div>
              <div>Enter Text</div>
              <div>Enter Text</div>
            </div>
          </div>
        );

      case 'spec-timer':
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="font-mono text-[13px] text-white/95 tracking-wider">01:00</span>
          </div>
        );

      case 'spec-sale':
        return (
          <div className="w-full h-full bg-black overflow-hidden flex items-center justify-center">
            <div className="-rotate-12 space-y-1 text-[10px] font-black text-white tracking-wider whitespace-nowrap">
              <div>SALE • SALE • SALE</div>
              <div>• SALE • SALE • SA</div>
              <div>SALE • SALE • SALE</div>
              <div>• SALE • SALE • SA</div>
              <div>SALE • SALE • SALE</div>
            </div>
          </div>
        );

      case 'spec-meme':
        return (
          <div className="w-full h-full bg-black flex flex-col justify-between">
            <div className="bg-[#18181B] py-1 text-center text-[13px] font-black uppercase tracking-tight text-white">
              Meme
            </div>
            <div className="bg-[#18181B] py-1 text-center text-[14px] font-black uppercase tracking-tight text-white">
              Text
            </div>
          </div>
        );

      case 'io-mirror':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center px-2 gap-1.5">
            <div className="w-6 h-6 rounded-full border border-dashed border-white/40 bg-white/15 flex items-center justify-center text-[5px] text-white/80 text-center leading-none">
              ADD
              <br />
              LOGO
            </div>
            <span className="text-[15px] font-bold text-white leading-none">Mirror</span>
            <span className="w-full h-px bg-white/35" />
            <span className="text-[9.5px] text-white/80 leading-none">Intro</span>
          </div>
        );

      case 'io-funky':
        return (
          <div className="w-full h-full flex flex-col overflow-hidden">
            <div className="flex-1 bg-[#4364D8] flex flex-col items-center justify-center gap-1 pt-1">
              <div className="w-6 h-6 rounded-full border border-dashed border-white/60 bg-white/20 flex items-center justify-center text-[5px] text-white text-center leading-none">
                ADD
                <br />
                LOGO
              </div>
              <span className="text-[14.5px] font-bold text-white leading-none">Funky</span>
            </div>
            <div className="h-[32%] bg-white flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#4364D8]">Intro</span>
            </div>
          </div>
        );

      case 'io-clean':
        return (
          <div className="w-full h-full bg-black border-[5px] border-white flex flex-col items-center justify-center gap-1">
            <span className="text-[14px] font-bold text-white leading-none">Clean</span>
            <span className="text-[8px] text-white/80 leading-none">Intro</span>
            <div className="w-4 h-4 rounded-full bg-white/20 border border-dashed border-white/45 flex items-center justify-center text-[4px] text-white/75 mt-0.5">
              LOGO
            </div>
          </div>
        );

      case 'io-taupe':
        return (
          <div className="w-full h-full bg-black flex">
            <div className="w-[70%] h-full bg-[#766A60] p-2 flex flex-col justify-between">
              <div className="w-6 h-6 rounded-full border border-dashed border-white/55 bg-white/15 flex items-center justify-center text-[5px] text-white text-center leading-none">
                ADD
                <br />
                LOGO
              </div>
              <div className="leading-tight">
                <div className="text-[10.5px] font-bold text-white">Plunging</div>
                <div className="text-[8px] text-white/85">Intro/Outro</div>
              </div>
            </div>
            <div className="flex-1 bg-black" />
          </div>
        );

      case 'io-navy':
        return (
          <div className="w-full h-full bg-black flex">
            <div className="w-[28%] h-full bg-black" />
            <div className="flex-1 h-full bg-[#19172B] p-2 flex flex-col items-center justify-center gap-1.5 text-center">
              <div className="w-6 h-6 rounded-full border border-dashed border-white/45 bg-white/15 flex items-center justify-center text-[5px] text-white text-center leading-none">
                ADD
                <br />
                LOGO
              </div>
              <div className="leading-tight">
                <div className="text-[10.5px] font-bold text-white">Plunging</div>
                <div className="text-[8px] text-white/80">Intro/Outro</div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <span className="text-[14px] font-bold text-white">{preset.text}</span>
          </div>
        );
    }
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(preset)}
      title={`Add ${preset.label}`}
      className="group relative aspect-square w-full rounded-[6px] overflow-hidden border border-[#E5E7EB] hover:border-[#7C3AED] hover:ring-2 hover:ring-[#7C3AED]/25 transition-all cursor-pointer focus-visible:outline-2"
    >
      {renderArtwork()}
      <span className="pointer-events-none absolute right-1.5 bottom-1.5 w-6 h-6 rounded-md bg-[#7C3AED] text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-sm">
        <Plus className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}

interface TextStylesPanelProps {
  onAddText: (preset: TextStylePreset) => void;
  onCollapse: () => void;
}

export function TextStylesPanel({
  onAddText,
  onCollapse,
}: TextStylesPanelProps) {
  const [showAllStyles, setShowAllStyles] = useState(false);

  const plainItem = TEXT_STYLE_PRESETS.find((p) => p.category === 'plain')!;
  const styleItems = TEXT_STYLE_PRESETS.filter((p) => p.category === 'styles');
  const titleItems = TEXT_STYLE_PRESETS.filter((p) => p.category === 'title');
  const twoLineItems = TEXT_STYLE_PRESETS.filter((p) => p.category === 'two-line');
  const captionItems = TEXT_STYLE_PRESETS.filter((p) => p.category === 'caption');
  const specialItems = TEXT_STYLE_PRESETS.filter((p) => p.category === 'special');
  const introOutroItems = TEXT_STYLE_PRESETS.filter((p) => p.category === 'intro-outro');

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-4 h-[52px] border-b border-[#EEF0F4] flex items-center justify-between shrink-0">
        {showAllStyles ? (
          <button
            type="button"
            onClick={() => setShowAllStyles(false)}
            className="inline-flex items-center gap-1.5 text-[15px] font-bold tracking-[-0.015em] text-[#111827] hover:text-[#7C3AED] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Text styles</span>
          </button>
        ) : (
          <h2 className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">Text</h2>
        )}
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse text panel"
          title="Collapse panel"
          className="p-1.5 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-5">
        {showAllStyles ? (
          <div className="grid grid-cols-2 gap-3">
            {[...styleItems, ...titleItems.slice(0, 6)].map((item) => (
              <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
            ))}
          </div>
        ) : (
          <>
            <div className="space-y-2.5 pb-4 border-b border-[#EEF0F4]">
              <h3 className="text-[14px] font-semibold text-[#111827]">Plain text</h3>
              <div className="grid grid-cols-2 gap-3">
                <TextPresetCard preset={plainItem} onSelect={onAddText} />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-[#111827]">Text styles</h3>
                <button
                  type="button"
                  onClick={() => setShowAllStyles(true)}
                  className="inline-flex items-center gap-0.5 text-[12.5px] font-medium text-[#374151] hover:text-[#7C3AED] cursor-pointer"
                >
                  <span>See all</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {styleItems.map((item) => (
                  <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <h3 className="text-[14px] font-semibold text-[#111827]">Title</h3>
              <div className="grid grid-cols-2 gap-3">
                {titleItems.map((item) => (
                  <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <h3 className="text-[14px] font-semibold text-[#111827]">Two Line</h3>
              <div className="grid grid-cols-2 gap-3">
                {twoLineItems.map((item) => (
                  <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <h3 className="text-[14px] font-semibold text-[#111827]">Caption</h3>
              <div className="grid grid-cols-2 gap-3">
                {captionItems.map((item) => (
                  <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <h3 className="text-[14px] font-semibold text-[#111827]">Special</h3>
              <div className="grid grid-cols-2 gap-3">
                {specialItems.map((item) => (
                  <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1 pb-2">
              <h3 className="text-[14px] font-semibold text-[#111827]">Intro / Outro</h3>
              <div className="grid grid-cols-2 gap-3">
                {introOutroItems.map((item) => (
                  <TextPresetCard key={item.id} preset={item} onSelect={onAddText} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
