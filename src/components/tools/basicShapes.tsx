import React from 'react';

export interface BasicShapeDef {
  id: string;
  name: string;
  defaultCornerRadius?: number;
}

/**
 * Complete 42-item Basic Shapes library matching the 3-column grid
 * across the user's screenshots (Square through Paper Plane + End of results).
 */
export const BASIC_SHAPES: BasicShapeDef[] = [
  { id: 'square', name: 'Square 2', defaultCornerRadius: 22 },
  { id: 'rectangle', name: 'Rectangle' },
  { id: 'circle', name: 'Circle' },
  { id: 'triangle', name: 'Triangle' },
  { id: 'right-triangle', name: 'Right triangle' },
  { id: 'diamond', name: 'Diamond' },
  { id: 'pentagon', name: 'Pentagon' },
  { id: 'hexagon', name: 'Hexagon' },
  { id: 'octagon', name: 'Octagon' },
  { id: 'pill', name: 'Pill' },
  { id: 'arch', name: 'Arch' },
  { id: 'line', name: 'Line' },
  { id: 'parallelogram', name: 'Parallelogram' },
  { id: 'wave-flag', name: 'Wave' },
  { id: 'double-wave', name: 'Double wave' },
  { id: 'star-5', name: '5-point star' },
  { id: 'half-star', name: 'Half star' },
  { id: 'sparkle-sharp', name: '4-point star' },
  { id: 'sparkle-curved', name: 'Curved sparkle' },
  { id: 'star-6', name: '6-point star' },
  { id: 'star-8', name: '8-point star' },
  { id: 'burst-16', name: 'Sunburst' },
  { id: 'semicircle', name: 'Semicircle' },
  { id: 'quarter-circle', name: 'Quarter circle' },
  { id: 'pie-270', name: 'Three-quarter pie' },
  { id: 'ring', name: 'Ring' },
  { id: 'half-ring', name: 'Half ring' },
  { id: 'c-ring', name: 'Open ring' },
  { id: 'quarter-ring', name: 'Quarter arc' },
  { id: 'plus', name: 'Plus' },
  { id: 'cross-x', name: 'Cross' },
  { id: 'l-corner', name: 'Corner bracket' },
  { id: 'bevel-corner', name: 'Bevel corner' },
  { id: 'chevron', name: 'Chevron' },
  { id: 'cloud-flat', name: 'Flat cloud' },
  { id: 'cloud-fluffy', name: 'Cloud' },
  { id: 'drop', name: 'Droplet' },
  { id: 'heart', name: 'Heart' },
  { id: 'lightning', name: 'Lightning' },
  { id: 'moon', name: 'Crescent moon' },
  { id: 'cursor-arrow', name: 'Pointer cursor' },
  { id: 'dart-arrow', name: 'Navigation arrow' },
];

function starPolygon(points: number, outerR: number, innerR: number, cx = 50, cy = 50): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

interface ShapeGraphicSvgProps {
  shapeId: string;
  fill: string;
  gradientId?: string;
  gradientColors?: [string, string];
  stroke?: string;
  strokeWidth?: number;
  cornerRadius?: number;
  className?: string;
}

export function ShapeGraphicSvg({
  shapeId,
  fill,
  gradientId,
  gradientColors,
  stroke = 'none',
  strokeWidth = 0,
  cornerRadius,
  className = 'w-full h-full',
}: ShapeGraphicSvgProps) {
  const effectiveFill = gradientColors && gradientId ? `url(#${gradientId})` : fill;
  const common = {
    fill: effectiveFill,
    stroke: strokeWidth > 0 ? stroke : 'none',
    strokeWidth,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };

  const renderShape = () => {
    switch (shapeId) {
      case 'square':
        return (
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx={cornerRadius ?? 0}
            {...common}
          />
        );
      case 'rectangle':
        return <rect x="6" y="24" width="88" height="52" rx={cornerRadius ?? 0} {...common} />;
      case 'circle':
        return <circle cx="50" cy="50" r="41" {...common} />;
      case 'triangle':
        return <polygon points="50,10 92,88 8,88" {...common} />;
      case 'right-triangle':
        return <polygon points="88,12 88,88 12,88" {...common} />;
      case 'diamond':
        return <polygon points="50,8 92,50 50,92 8,50" {...common} />;
      case 'pentagon':
        return <polygon points="50,8 92,39 76,89 24,89 8,39" {...common} />;
      case 'hexagon':
        return <polygon points="50,8 87,29 87,71 50,92 13,71 13,29" {...common} />;
      case 'octagon':
        return <polygon points="33,9 67,9 91,33 91,67 67,91 33,91 9,67 9,33" {...common} />;
      case 'pill':
        return <rect x="8" y="25" width="84" height="50" rx="25" {...common} />;
      case 'arch':
        return <path d="M18 90 V44 A32 32 0 0 1 82 44 V90 Z" {...common} />;
      case 'line':
        return <rect x="8" y="47" width="84" height="6" rx="3" {...common} />;
      case 'parallelogram':
        return <polygon points="24,28 92,28 76,72 8,72" {...common} />;
      case 'wave-flag':
        return (
          <path
            d="M12 18 Q32 4 50 18 T88 18 V82 Q68 96 50 82 T12 82 Z"
            {...common}
          />
        );
      case 'double-wave':
        return (
          <path
            d="M12 18 Q25 8 38 18 T64 18 T88 18 V82 Q75 92 62 82 T36 82 T12 82 Z"
            {...common}
          />
        );
      case 'star-5':
        return <polygon points={starPolygon(5, 44, 18)} {...common} />;
      case 'half-star':
        return <polygon points="56,8 56,92 32,76 40,56 16,40 44,38" {...common} />;
      case 'sparkle-sharp':
        return <polygon points={starPolygon(4, 44, 12)} {...common} />;
      case 'sparkle-curved':
        return (
          <path
            d="M50 6 Q53 47 94 50 Q53 53 50 94 Q47 53 6 50 Q47 47 50 6 Z"
            {...common}
          />
        );
      case 'star-6':
        return <polygon points={starPolygon(6, 44, 21)} {...common} />;
      case 'star-8':
        return <polygon points={starPolygon(8, 44, 22)} {...common} />;
      case 'burst-16':
        return <polygon points={starPolygon(16, 44, 33)} {...common} />;
      case 'semicircle':
        return <path d="M8 70 A42 42 0 0 1 92 70 Z" {...common} />;
      case 'quarter-circle':
        return <path d="M16 12 A72 72 0 0 1 88 84 H16 Z" {...common} />;
      case 'pie-270':
        return <path d="M50 50 L50 10 A40 40 0 1 0 90 50 Z" {...common} />;
      case 'ring':
        return (
          <path
            d="M50 10 A40 40 0 1 0 50 90 A40 40 0 1 0 50 10 Z M50 28 A22 22 0 1 1 50 72 A22 22 0 1 1 50 28 Z"
            fillRule="evenodd"
            {...common}
          />
        );
      case 'half-ring':
        return (
          <path
            d="M10 70 A40 40 0 0 1 90 70 H72 A22 22 0 0 0 28 70 Z"
            {...common}
          />
        );
      case 'c-ring':
        return (
          <path
            d="M50 10 A40 40 0 1 0 90 50 H72 A22 22 0 1 1 50 28 Z"
            {...common}
          />
        );
      case 'quarter-ring':
        return (
          <path
            d="M18 14 A68 68 0 0 1 86 82 H58 A40 40 0 0 0 18 42 Z"
            {...common}
          />
        );
      case 'plus':
        return (
          <path
            d="M38 10 H62 V38 H90 V62 H62 V90 H38 V62 H10 V38 H38 Z"
            {...common}
          />
        );
      case 'cross-x':
        return (
          <path
            d="M38 10 H62 V38 H90 V62 H62 V90 H38 V62 H10 V38 H38 Z"
            transform="rotate(45 50 50)"
            {...common}
          />
        );
      case 'l-corner':
        return <path d="M12 14 H86 V86 H62 V38 H12 Z" {...common} />;
      case 'bevel-corner':
        return <path d="M14 14 H86 V86 L62 62 V38 H38 Z" {...common} />;
      case 'chevron':
        return <polygon points="18,12 52,12 86,50 52,88 18,88 52,50" {...common} />;
      case 'cloud-flat':
        return (
          <path
            d="M24 72 H78 A15 15 0 0 0 77 42 A20 20 0 0 0 39 36 A16 16 0 0 0 24 72 Z"
            {...common}
          />
        );
      case 'cloud-fluffy':
        return (
          <path
            d="M28 74 A16 16 0 0 1 20 44 A20 20 0 0 1 56 28 A18 18 0 0 1 82 44 A16 16 0 0 1 74 74 A14 14 0 0 1 50 76 A14 14 0 0 1 28 74 Z"
            {...common}
          />
        );
      case 'drop':
        return (
          <path
            d="M50 10 C50 10 82 46 82 64 A32 32 0 1 1 18 64 C18 46 50 10 50 10 Z"
            {...common}
          />
        );
      case 'heart':
        return (
          <path
            d="M50 86 C20 64 10 44 10 31 A20 20 0 0 1 50 24 A20 20 0 0 1 90 31 C90 44 80 64 50 86 Z"
            {...common}
          />
        );
      case 'lightning':
        return <polygon points="56,8 22,56 48,56 40,92 78,42 52,42" {...common} />;
      case 'moon':
        return (
          <path
            d="M68 16 A38 38 0 1 0 68 84 A28 28 0 1 1 68 16 Z"
            {...common}
          />
        );
      case 'cursor-arrow':
        return <polygon points="24,10 24,84 44,64 56,90 68,84 56,58 80,58" {...common} />;
      case 'dart-arrow':
        return <polygon points="20,10 86,58 50,62 20,90" {...common} />;
      default:
        return <rect x="10" y="10" width="80" height="80" rx={cornerRadius ?? 0} {...common} />;
    }
  };

  return (
    <svg viewBox="0 0 100 100" className={className}>
      {gradientColors && gradientId && (
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientColors[0]} />
            <stop offset="100%" stopColor={gradientColors[1]} />
          </linearGradient>
        </defs>
      )}
      {renderShape()}
    </svg>
  );
}
