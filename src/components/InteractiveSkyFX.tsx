import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { InterpolatedScene } from '../lib/palette';

export interface InteractiveSkyFXHandle {
  updatePalette: (scene: InterpolatedScene) => void;
  burstAt: (x: number, y: number) => void;
}

interface FloatingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  color: string;
  alpha: number;
  swayPhase: number;
  isSpark: boolean;
  life: number;
  maxLife: number; // -1 for endless drifting ambient petals
}

export const InteractiveSkyFX = forwardRef<InteractiveSkyFXHandle>(
  function InteractiveSkyFX(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const paletteRef = useRef({
      petalA: '#F59E0B',
      petalB: '#FDE047',
      petalC: '#FFF4B8',
    });
    const burstFnRef = useRef<((x: number, y: number) => void) | null>(null);

    useImperativeHandle(ref, () => ({
      updatePalette(scene) {
        paletteRef.current.petalA = scene.wingOuter;
        paletteRef.current.petalB = scene.wingInner;
        paletteRef.current.petalC = scene.wingHighlight;
      },
      burstAt(x, y) {
        burstFnRef.current?.(x, y);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      // Gentle ambient drifting petals confined mostly along left/right flower edges
      const ambientCount = width < 768 ? 10 : 18;
      const petals: FloatingPetal[] = Array.from({ length: ambientCount }, (_, i) => {
        const leftSide = i % 2 === 0;
        const startX = leftSide
          ? Math.random() * width * 0.24
          : width - Math.random() * width * 0.24;
        return {
          x: startX,
          y: Math.random() * height,
          vx: (leftSide ? 1 : -1) * (8 + Math.random() * 14),
          vy: 16 + Math.random() * 20,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 1.6,
          size: 5 + Math.random() * 6,
          color: i % 3 === 0 ? '#FDE047' : i % 3 === 1 ? '#F59E0B' : '#FFF4B8',
          alpha: 0.34 + Math.random() * 0.32,
          swayPhase: Math.random() * Math.PI * 2,
          isSpark: false,
          life: 0,
          maxLife: -1,
        };
      });

      const spawnBurst = (cx: number, cy: number) => {
        if (prefersReduced) return;
        const { petalA, petalB, petalC } = paletteRef.current;
        const count = 14;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const speed = 55 + Math.random() * 110;
          const isSpark = i % 2 === 0;
          petals.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 22,
            rot: angle,
            vRot: (Math.random() - 0.5) * 5,
            size: isSpark ? 2 + Math.random() * 2.5 : 5 + Math.random() * 5,
            color: i % 3 === 0 ? petalA : i % 3 === 1 ? petalB : petalC,
            alpha: isSpark ? 0.92 : 0.8,
            swayPhase: Math.random() * Math.PI * 2,
            isSpark,
            life: 0,
            maxLife: 1.0 + Math.random() * 0.85,
          });
        }
        // Keep array bounded
        if (petals.length > 96) {
          petals.splice(ambientCount, petals.length - 96);
        }
      };

      burstFnRef.current = spawnBurst;

      const drawPetal = (p: FloatingPetal, alpha: number) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (p.isSpark) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.9);
          ctx.bezierCurveTo(-s * 0.95, s * 0.2, -s * 0.75, -s * 0.9, 0, -s * 1.15);
          ctx.bezierCurveTo(s * 0.75, -s * 0.9, s * 0.95, s * 0.2, 0, s * 0.9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      };

      let rafId = 0;
      let lastTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        ctx.clearRect(0, 0, width, height);

        const { petalA, petalB, petalC } = paletteRef.current;

        for (let i = petals.length - 1; i >= 0; i--) {
          const p = petals[i];
          if (p.maxLife < 0) {
            if (!prefersReduced) {
              p.swayPhase += dt * 1.4;
              p.x += (p.vx + Math.sin(p.swayPhase) * 18) * dt;
              p.y += p.vy * dt;
              p.rot += p.vRot * dt;
              // Gently re-tint ambient petals as chapter changes
              if (i % 3 === 0) p.color = petalA;
              else if (i % 3 === 1) p.color = petalB;
              else p.color = petalC;

              if (p.y > height + 24) {
                p.y = -24;
                const leftSide = i % 2 === 0;
                p.x = leftSide
                  ? Math.random() * width * 0.26
                  : width - Math.random() * width * 0.26;
              }
            }
            drawPetal(p, p.alpha);
          } else {
            p.life += dt;
            if (p.life >= p.maxLife) {
              petals.splice(i, 1);
              continue;
            }
            p.vx *= 0.96;
            p.vy = p.vy * 0.96 + 42 * dt; // soft falling gravity
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.rot += p.vRot * dt;
            const frac = p.life / p.maxLife;
            drawPetal(p, p.alpha * (1 - frac * frac));
          }
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />
    );
  }
);
