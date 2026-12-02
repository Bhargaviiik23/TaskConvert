export type TransitionId =
  | 'none'
  // Fades & blurs
  | 'cross-fade'
  | 'cross-blur'
  | 'burn'
  | 'fade-black'
  | 'fade-white'
  | 'horizontal-bands'
  | 'tiles'
  // Wipes
  | 'hard-wipe-down'
  | 'hard-wipe-up'
  | 'hard-wipe-left'
  | 'hard-wipe-right'
  | 'soft-wipe-down'
  | 'soft-wipe-up'
  | 'soft-wipe-left'
  | 'soft-wipe-right'
  | 'diagonal-soft-wipe'
  | 'blinds'
  | 'barn-doors-vertical'
  | 'barn-doors-horizontal'
  | 'circular-wipe'
  | 'close'
  | 'diamond-horizontal'
  | 'diamond-vertical'
  | 'thirds'
  // Zooms & spins
  | 'bloom'
  | 'collage'
  | 'spin'
  | 'zoom-in'
  | 'zoom-out'
  // Pushes
  | 'push-down'
  | 'push-up'
  | 'push-left'
  | 'push-right'
  // Cartoon
  | 'beams'
  | 'heart'
  | 'ink'
  | 'liquid-streaks'
  // Glitches
  | 'glitch-reveal'
  | 'morph-glitch'
  | 'pixelate'
  // 3D
  | 'cube'
  | 'exchange'
  | 'page-turn'
  | 'reveal';

export type TransitionGroup =
  | 'Fades & blurs'
  | 'Wipes'
  | 'Zooms & spins'
  | 'Pushes'
  | 'Cartoon'
  | 'Glitches'
  | '3D';

export interface TransitionDef {
  id: Exclude<TransitionId, 'none'>;
  label: string;
  group: TransitionGroup;
  arrow?: 'down' | 'up' | 'left' | 'right' | 'diag' | 'spin' | 'zoom-in' | 'zoom-out';
}

export const TRANSITION_GROUPS: TransitionGroup[] = [
  'Fades & blurs',
  'Wipes',
  'Zooms & spins',
  'Pushes',
  'Cartoon',
  'Glitches',
  '3D',
];

export const TRANSITIONS: TransitionDef[] = [
  // Fades & blurs
  { id: 'cross-fade', label: 'Cross fade', group: 'Fades & blurs' },
  { id: 'cross-blur', label: 'Cross blur', group: 'Fades & blurs' },
  { id: 'burn', label: 'Burn', group: 'Fades & blurs' },
  { id: 'fade-black', label: 'Fade through black', group: 'Fades & blurs' },
  { id: 'fade-white', label: 'Fade through white', group: 'Fades & blurs' },
  { id: 'horizontal-bands', label: 'Horizontal bands', group: 'Fades & blurs' },
  { id: 'tiles', label: 'Tiles', group: 'Fades & blurs' },

  // Wipes
  { id: 'hard-wipe-down', label: 'Hard wipe down', group: 'Wipes', arrow: 'down' },
  { id: 'hard-wipe-up', label: 'Hard wipe up', group: 'Wipes', arrow: 'up' },
  { id: 'hard-wipe-left', label: 'Hard wipe left', group: 'Wipes', arrow: 'left' },
  { id: 'hard-wipe-right', label: 'Hard wipe right', group: 'Wipes', arrow: 'right' },
  { id: 'soft-wipe-down', label: 'Soft wipe down', group: 'Wipes', arrow: 'down' },
  { id: 'soft-wipe-up', label: 'Soft wipe up', group: 'Wipes', arrow: 'up' },
  { id: 'soft-wipe-left', label: 'Soft wipe left', group: 'Wipes', arrow: 'left' },
  { id: 'soft-wipe-right', label: 'Soft wipe right', group: 'Wipes', arrow: 'right' },
  { id: 'diagonal-soft-wipe', label: 'Diagonal soft wipe', group: 'Wipes', arrow: 'diag' },
  { id: 'blinds', label: 'Blinds', group: 'Wipes' },
  { id: 'barn-doors-vertical', label: 'Barn doors - vertical', group: 'Wipes' },
  { id: 'barn-doors-horizontal', label: 'Barn doors - horizontal', group: 'Wipes' },
  { id: 'circular-wipe', label: 'Circular wipe', group: 'Wipes' },
  { id: 'close', label: 'Close', group: 'Wipes' },
  { id: 'diamond-horizontal', label: 'Diamond - horizontal', group: 'Wipes' },
  { id: 'diamond-vertical', label: 'Diamond - vertical', group: 'Wipes' },
  { id: 'thirds', label: 'Thirds', group: 'Wipes' },

  // Zooms & spins
  { id: 'bloom', label: 'Bloom', group: 'Zooms & spins' },
  { id: 'collage', label: 'Collage', group: 'Zooms & spins' },
  { id: 'spin', label: 'Spin', group: 'Zooms & spins', arrow: 'spin' },
  { id: 'zoom-in', label: 'Zoom in', group: 'Zooms & spins', arrow: 'zoom-in' },
  { id: 'zoom-out', label: 'Zoom out', group: 'Zooms & spins', arrow: 'zoom-out' },

  // Pushes
  { id: 'push-down', label: 'Push down', group: 'Pushes', arrow: 'down' },
  { id: 'push-up', label: 'Push up', group: 'Pushes', arrow: 'up' },
  { id: 'push-left', label: 'Push left', group: 'Pushes', arrow: 'left' },
  { id: 'push-right', label: 'Push right', group: 'Pushes', arrow: 'right' },

  // Cartoon
  { id: 'beams', label: 'Beams', group: 'Cartoon' },
  { id: 'heart', label: 'Heart', group: 'Cartoon' },
  { id: 'ink', label: 'Ink', group: 'Cartoon' },
  { id: 'liquid-streaks', label: 'Liquid streaks', group: 'Cartoon' },

  // Glitches
  { id: 'glitch-reveal', label: 'Glitch reveal', group: 'Glitches' },
  { id: 'morph-glitch', label: 'Morph glitch', group: 'Glitches' },
  { id: 'pixelate', label: 'Pixelate', group: 'Glitches' },

  // 3D
  { id: 'cube', label: 'Cube', group: '3D' },
  { id: 'exchange', label: 'Exchange', group: '3D' },
  { id: 'page-turn', label: 'Page turn', group: '3D' },
  { id: 'reveal', label: 'Reveal', group: '3D' },
];

export const TRANSITION_BY_ID: Record<string, TransitionDef> = TRANSITIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, TransitionDef>
);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Composites an outgoing frame (drawFrom) and incoming frame (drawTo)
 * onto the target 2D canvas context according to the active TransitionId
 * and normalized progress p in [0, 1].
 */
export function renderCanvasTransition(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  transition: TransitionId,
  rawP: number,
  drawFrom: (c: CanvasRenderingContext2D) => void,
  drawTo: (c: CanvasRenderingContext2D) => void
) {
  const p = Math.max(0, Math.min(1, rawP));
  const e = easeInOutCubic(p);

  if (transition === 'none' || p >= 1) {
    drawTo(ctx);
    return;
  }

  switch (transition) {
    case 'cross-fade': {
      drawFrom(ctx);
      ctx.save();
      ctx.globalAlpha = e;
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'cross-blur': {
      const blurAmt = Math.sin(p * Math.PI) * 14;
      ctx.save();
      ctx.filter = `blur(${blurAmt.toFixed(1)}px)`;
      drawFrom(ctx);
      ctx.globalAlpha = e;
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'burn': {
      const peak = Math.sin(p * Math.PI);
      if (p < 0.5) drawFrom(ctx);
      else drawTo(ctx);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = `rgba(255, 190, 215, ${(peak * 0.85).toFixed(2)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      return;
    }

    case 'fade-black': {
      if (p < 0.5) {
        drawFrom(ctx);
        ctx.fillStyle = `rgba(0,0,0,${(p * 2).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      } else {
        drawTo(ctx);
        ctx.fillStyle = `rgba(0,0,0,${((1 - p) * 2).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      }
      return;
    }

    case 'fade-white': {
      if (p < 0.5) {
        drawFrom(ctx);
        ctx.fillStyle = `rgba(255,255,255,${(p * 2).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      } else {
        drawTo(ctx);
        ctx.fillStyle = `rgba(255,255,255,${((1 - p) * 2).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      }
      return;
    }

    case 'horizontal-bands': {
      drawFrom(ctx);
      const bands = 10;
      const bandH = h / bands;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < bands; i += 1) {
        const local = Math.max(0, Math.min(1, e * 1.4 - (i / bands) * 0.4));
        ctx.rect(0, i * bandH, w, bandH * local);
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'tiles': {
      drawFrom(ctx);
      const cols = 6;
      const rows = 4;
      const cw = w / cols;
      const ch = h / rows;
      ctx.save();
      ctx.beginPath();
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const threshold = ((r * cols + c) % 11) / 11;
          if (e >= threshold * 0.85) {
            ctx.rect(c * cw, r * ch, cw + 1, ch + 1);
          }
        }
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'hard-wipe-down':
    case 'soft-wipe-down': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h * e);
      ctx.clip();
      if (transition === 'soft-wipe-down') ctx.globalAlpha = Math.min(1, e * 1.35);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'hard-wipe-up':
    case 'soft-wipe-up': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, h * (1 - e), w, h * e);
      ctx.clip();
      if (transition === 'soft-wipe-up') ctx.globalAlpha = Math.min(1, e * 1.35);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'hard-wipe-left':
    case 'soft-wipe-left': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      ctx.rect(w * (1 - e), 0, w * e, h);
      ctx.clip();
      if (transition === 'soft-wipe-left') ctx.globalAlpha = Math.min(1, e * 1.35);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'hard-wipe-right':
    case 'soft-wipe-right': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w * e, h);
      ctx.clip();
      if (transition === 'soft-wipe-right') ctx.globalAlpha = Math.min(1, e * 1.35);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'diagonal-soft-wipe': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      const span = (w + h) * e;
      ctx.moveTo(0, 0);
      ctx.lineTo(span, 0);
      ctx.lineTo(0, span);
      ctx.closePath();
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'blinds': {
      drawFrom(ctx);
      const slats = 8;
      const sw = w / slats;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < slats; i += 1) {
        ctx.rect(i * sw, 0, sw * e, h);
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'barn-doors-vertical': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      const doorW = (w / 2) * e;
      ctx.rect(w / 2 - doorW, 0, doorW * 2, h);
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'barn-doors-horizontal': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      const doorH = (h / 2) * e;
      ctx.rect(0, h / 2 - doorH, w, doorH * 2);
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'circular-wipe': {
      drawFrom(ctx);
      ctx.save();
      const maxR = Math.hypot(w / 2, h / 2);
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, maxR * e, 0, Math.PI * 2);
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'close': {
      drawTo(ctx);
      ctx.save();
      const gap = w * (1 - e);
      ctx.beginPath();
      ctx.moveTo(w / 2 - gap * 0.45, 0);
      ctx.lineTo(w / 2 + gap * 0.55, 0);
      ctx.lineTo(w / 2 + gap * 0.45, h);
      ctx.lineTo(w / 2 - gap * 0.55, h);
      ctx.closePath();
      ctx.clip();
      drawFrom(ctx);
      ctx.restore();
      return;
    }

    case 'diamond-horizontal':
    case 'diamond-vertical': {
      drawFrom(ctx);
      ctx.save();
      const rx = w * e * 1.1;
      const ry = h * e * 1.1;
      ctx.beginPath();
      ctx.moveTo(w / 2, h / 2 - ry);
      ctx.lineTo(w / 2 + rx, h / 2);
      ctx.lineTo(w / 2, h / 2 + ry);
      ctx.lineTo(w / 2 - rx, h / 2);
      ctx.closePath();
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'thirds': {
      drawFrom(ctx);
      const tw = w / 3;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, tw, h * Math.min(1, e * 1.3));
      ctx.rect(tw, h * (1 - Math.min(1, Math.max(0, e * 1.3 - 0.15))), tw, h);
      ctx.rect(tw * 2, 0, tw + 2, h * Math.min(1, Math.max(0, e * 1.3 - 0.3)));
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'bloom': {
      const flash = Math.sin(p * Math.PI);
      if (p < 0.5) drawFrom(ctx);
      else drawTo(ctx);
      ctx.save();
      ctx.fillStyle = `rgba(224, 242, 254, ${(flash * 0.92).toFixed(2)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      return;
    }

    case 'collage': {
      drawFrom(ctx);
      const grid = 3;
      const cw = w / grid;
      const ch = h / grid;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < grid * grid; i += 1) {
        const order = (i * 5) % 9;
        if (e > order / 9) {
          ctx.rect((i % grid) * cw, Math.floor(i / grid) * ch, cw + 1, ch + 1);
        }
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'spin': {
      drawFrom(ctx);
      ctx.save();
      ctx.globalAlpha = e;
      ctx.translate(w / 2, h / 2);
      ctx.rotate((1 - e) * Math.PI * 0.75);
      const s = 0.55 + e * 0.45;
      ctx.scale(s, s);
      ctx.translate(-w / 2, -h / 2);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'zoom-in': {
      ctx.save();
      const sFrom = 1 + e * 0.6;
      ctx.translate(w / 2, h / 2);
      ctx.scale(sFrom, sFrom);
      ctx.translate(-w / 2, -h / 2);
      drawFrom(ctx);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = e;
      const sTo = 0.75 + e * 0.25;
      ctx.translate(w / 2, h / 2);
      ctx.scale(sTo, sTo);
      ctx.translate(-w / 2, -h / 2);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'zoom-out': {
      ctx.save();
      const sFrom = 1 - e * 0.35;
      ctx.translate(w / 2, h / 2);
      ctx.scale(sFrom, sFrom);
      ctx.translate(-w / 2, -h / 2);
      drawFrom(ctx);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = e;
      const sTo = 1.45 - e * 0.45;
      ctx.translate(w / 2, h / 2);
      ctx.scale(sTo, sTo);
      ctx.translate(-w / 2, -h / 2);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'push-down': {
      ctx.save();
      ctx.translate(0, h * e);
      drawFrom(ctx);
      ctx.restore();
      ctx.save();
      ctx.translate(0, -h * (1 - e));
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'push-up': {
      ctx.save();
      ctx.translate(0, -h * e);
      drawFrom(ctx);
      ctx.restore();
      ctx.save();
      ctx.translate(0, h * (1 - e));
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'push-left': {
      ctx.save();
      ctx.translate(-w * e, 0);
      drawFrom(ctx);
      ctx.restore();
      ctx.save();
      ctx.translate(w * (1 - e), 0);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'push-right': {
      ctx.save();
      ctx.translate(w * e, 0);
      drawFrom(ctx);
      ctx.restore();
      ctx.save();
      ctx.translate(-w * (1 - e), 0);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'beams': {
      drawFrom(ctx);
      const rays = 12;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < rays; i += 1) {
        const a0 = (i / rays) * Math.PI * 2;
        const a1 = a0 + ((Math.PI * 2) / rays) * e;
        ctx.moveTo(w / 2, h / 2);
        ctx.arc(w / 2, h / 2, Math.hypot(w, h), a0, a1);
        ctx.closePath();
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'heart': {
      drawFrom(ctx);
      ctx.save();
      const s = Math.max(w, h) * 0.08 * e * 1.45;
      ctx.translate(w / 2, h / 2 + s * 1.2);
      ctx.beginPath();
      ctx.moveTo(0, s * 3);
      ctx.bezierCurveTo(-s * 8, -s * 2, -s * 5, -s * 10, 0, -s * 4.5);
      ctx.bezierCurveTo(s * 5, -s * 10, s * 8, -s * 2, 0, s * 3);
      ctx.closePath();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'ink': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      const blobs = [
        [0.5, 0.5, 1.0],
        [0.25, 0.35, 0.85],
        [0.75, 0.65, 0.9],
        [0.35, 0.75, 0.75],
        [0.7, 0.25, 0.8],
      ];
      const maxR = Math.hypot(w, h) * 0.55;
      for (const [bx, by, mul] of blobs) {
        ctx.moveTo(w * bx + maxR * e * mul, h * by);
        ctx.arc(w * bx, h * by, maxR * e * mul, 0, Math.PI * 2);
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'liquid-streaks': {
      drawFrom(ctx);
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const y = (h / 6) * i;
        const streakW = w * Math.min(1.2, e * 1.45 - (i % 3) * 0.14);
        if (streakW > 0) {
          ctx.roundRect(-20, y, streakW + 40, h / 6 + 4, 24);
        }
      }
      ctx.clip();
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'glitch-reveal':
    case 'morph-glitch': {
      const jitter = Math.sin(p * 42) * 18 * Math.sin(p * Math.PI);
      if (p < 0.5) drawFrom(ctx);
      else drawTo(ctx);
      ctx.save();
      for (let s = 0; s < 5; s += 1) {
        const sy = ((s * 0.19 + p * 0.4) % 0.9) * h;
        const sh = h * 0.08;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, sy, w, sh);
        ctx.clip();
        ctx.translate(jitter * (s % 2 === 0 ? 1 : -1), 0);
        if (p < 0.5) drawTo(ctx);
        else drawFrom(ctx);
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    case 'pixelate': {
      if (p < 0.5) drawFrom(ctx);
      else drawTo(ctx);
      const intensity = Math.sin(p * Math.PI);
      const cell = Math.max(10, Math.round(intensity * 36));
      ctx.save();
      ctx.globalAlpha = intensity * 0.45;
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const lum = ((x * 7 + y * 13) % 60) + 160;
          ctx.fillStyle = `rgb(${lum - 70}, ${lum - 30}, ${lum})`;
          ctx.fillRect(x, y, cell - 1, cell - 1);
        }
      }
      ctx.restore();
      return;
    }

    case 'cube': {
      ctx.fillStyle = '#05070E';
      ctx.fillRect(0, 0, w, h);
      const splitX = w * (1 - e);
      // Outgoing face shrinking left
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();
      ctx.translate(0, h * 0.04 * e);
      ctx.scale(Math.max(0.01, 1 - e), 1 - 0.08 * e);
      drawFrom(ctx);
      ctx.restore();
      // Incoming face expanding right
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();
      ctx.translate(splitX, h * 0.04 * (1 - e));
      ctx.scale(Math.max(0.01, e), 1 - 0.08 * (1 - e));
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'exchange': {
      ctx.fillStyle = '#05070E';
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(-w * 0.55 * e, h * 0.08 * e);
      ctx.scale(1 - 0.25 * e, 1 - 0.25 * e);
      drawFrom(ctx);
      ctx.restore();

      ctx.save();
      ctx.translate(w * 0.55 * (1 - e), h * 0.08 * (1 - e));
      ctx.scale(0.75 + 0.25 * e, 0.75 + 0.25 * e);
      drawTo(ctx);
      ctx.restore();
      return;
    }

    case 'page-turn': {
      drawTo(ctx);
      const foldX = w * (1 - e);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, foldX, h);
      ctx.clip();
      drawFrom(ctx);
      ctx.restore();

      // Subtle curled white page highlight
      const curlW = Math.min(w * 0.24, w * e * 0.65);
      const grad = ctx.createLinearGradient(foldX - curlW, 0, foldX + 8, 0);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.65, 'rgba(241,245,249,0.85)');
      grad.addColorStop(1, 'rgba(15,23,42,0.35)');
      ctx.fillStyle = grad;
      ctx.fillRect(foldX - curlW, 0, curlW + 8, h);
      return;
    }

    case 'reveal': {
      ctx.fillStyle = '#05070E';
      ctx.fillRect(0, 0, w, h);
      const padX = w * 0.14 * (1 - e);
      const padY = h * 0.06 * (1 - e);
      ctx.save();
      ctx.translate(padX, padY);
      ctx.scale(1 - 0.28 * (1 - e), 1 - 0.12 * (1 - e));
      drawTo(ctx);
      ctx.restore();

      // Sliding side doors
      const door = (w / 2) * (1 - e);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, door, h);
      ctx.rect(w - door, 0, door, h);
      ctx.clip();
      drawFrom(ctx);
      ctx.restore();
      return;
    }
  }
}
