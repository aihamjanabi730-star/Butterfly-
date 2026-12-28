import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { InterpolatedScene } from '../lib/palette';

export interface ParallaxAtmosphereHandle {
  update: (
    scene: InterpolatedScene,
    scrollY: number,
    scrollVelocity: number,
    pointerX: number,
    pointerY: number,
    isRtl?: boolean
  ) => void;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  depth: number;
  useSecondary: boolean;
  isBokeh: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
}

export const ParallaxAtmosphere = forwardRef<ParallaxAtmosphereHandle>(
  function ParallaxAtmosphere(_, ref) {
    const backdropRef = useRef<HTMLDivElement>(null);
    const orbRef = useRef<HTMLDivElement>(null);
    const shaftsRef = useRef<HTMLDivElement>(null);
    const farLayerRef = useRef<SVGSVGElement>(null);
    const midLayerRef = useRef<SVGSVGElement>(null);
    const nearLayerRef = useRef<SVGSVGElement>(null);
    const canopyTopRef = useRef<SVGSVGElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const stateRef = useRef({
      particlePrimary: '#D97706',
      particleSecondary: '#FFFBEB',
      velocity: 0,
      pointerX: 0,
      pointerY: 0,
      progress: 0,
      wingCenterX: 0.7,
      wingCenterY: 0.5,
    });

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

      const particleCount = width < 768 ? 40 : 78;
      const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: i % 9 === 0 ? 5.5 + Math.random() * 6 : 1.0 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.16 - Math.random() * 0.42,
        alpha: i % 9 === 0 ? 0.1 + Math.random() * 0.08 : 0.24 + Math.random() * 0.52,
        phase: Math.random() * Math.PI * 2,
        depth: 0.35 + Math.random() * 0.95,
        useSecondary: i % 3 === 0,
        isBokeh: i % 9 === 0,
      }));

      const starCount = width < 768 ? 30 : 68;
      const stars: Star[] = Array.from({ length: starCount }, () => ({
        x: Math.random(),
        y: Math.random() * 0.72,
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      }));

      // Warm meandering twilight fireflies near the lower botanical beds
      const fireflyCount = width < 768 ? 10 : 20;
      const fireflies = Array.from({ length: fireflyCount }, () => ({
        baseX: Math.random(),
        baseY: 0.52 + Math.random() * 0.44,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        pulsePhase: Math.random() * Math.PI * 2,
        r: 1.8 + Math.random() * 1.8,
      }));

      const dust: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; r: number; color: string }[] = [];

      let rafId = 0;
      let lastTime = performance.now();

      const draw = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        ctx.clearRect(0, 0, width, height);
        const {
          particlePrimary,
          particleSecondary,
          velocity,
          pointerX,
          pointerY,
          progress,
          wingCenterX,
          wingCenterY,
        } = stateRef.current;

        // Subtle starfield fades in gracefully toward orchid dusk and midnight
        const starVisibility = Math.max(0, Math.min(1, (progress - 0.56) / 0.34));
        if (starVisibility > 0.01) {
          for (let i = 0; i < stars.length; i++) {
            const st = stars[i];
            if (!prefersReduced) {
              st.phase += dt * 1.6;
            }
            const twinkle = 0.45 + 0.55 * Math.sin(st.phase);
            ctx.beginPath();
            ctx.arc(st.x * width, st.y * height, st.r, 0, Math.PI * 2);
            ctx.fillStyle = '#FEF9C3';
            ctx.globalAlpha = starVisibility * twinkle * 0.7;
            ctx.fill();
          }
        }

        // Warm amber-lime glowing fireflies drifting across canopy, orchid & twilight chapters
        const fireflyVis = Math.max(0, Math.min(1, (progress - 0.16) / 0.3));
        if (fireflyVis > 0.02) {
          for (let i = 0; i < fireflies.length; i++) {
            const ff = fireflies[i];
            if (!prefersReduced) {
              ff.phaseX += dt * 0.45;
              ff.phaseY += dt * 0.6;
              ff.pulsePhase += dt * 1.9;
            }
            const fx = ff.baseX * width + Math.sin(ff.phaseX) * 44;
            const fy = ff.baseY * height + Math.cos(ff.phaseY) * 26;
            const pulse = Math.pow(0.5 + 0.5 * Math.sin(ff.pulsePhase), 1.8);
            const alpha = fireflyVis * (0.14 + pulse * 0.72);

            ctx.beginPath();
            ctx.arc(fx, fy, ff.r * (2.6 + pulse * 1.4), 0, Math.PI * 2);
            ctx.fillStyle = progress > 0.65 ? '#FDE047' : '#D9F99D';
            ctx.globalAlpha = alpha * 0.22;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(fx, fy, ff.r * 0.75, 0, Math.PI * 2);
            ctx.fillStyle = '#FEF9C3';
            ctx.globalAlpha = alpha;
            ctx.fill();
          }
        }

        // Emit creative luminous scale dust from wings during active scroll or flight
        if (!prefersReduced && (Math.abs(velocity) > 35 || Math.random() < 0.32) && dust.length < 75) {
          const spawnCount = Math.abs(velocity) > 220 ? 3 : 1;
          for (let s = 0; s < spawnCount; s++) {
            const spreadX = (Math.random() - 0.5) * Math.min(340, width * 0.32);
            const spreadY = (Math.random() - 0.5) * 180;
            dust.push({
              x: wingCenterX * width + spreadX,
              y: wingCenterY * height + spreadY,
              vx: (Math.random() - 0.5) * 34 + spreadX * 0.14,
              vy: -14 - Math.random() * 28 - Math.min(40, Math.abs(velocity) * 0.04),
              life: 0,
              maxLife: 1.1 + Math.random() * 1.2,
              r: 1.1 + Math.random() * 2.2,
              color: Math.random() < 0.55 ? particlePrimary : particleSecondary,
            });
          }
        }

        // Draw wingtip iridescent scale dust
        for (let i = dust.length - 1; i >= 0; i--) {
          const d = dust[i];
          d.life += dt;
          if (d.life >= d.maxLife) {
            dust.splice(i, 1);
            continue;
          }
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          const lifeFrac = d.life / d.maxLife;
          const fade = Math.sin(lifeFrac * Math.PI) * 0.72;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r * (1 - lifeFrac * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = d.color;
          ctx.globalAlpha = fade;
          ctx.fill();
        }

        const velOffset = Math.max(-20, Math.min(20, velocity * 0.28));

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!prefersReduced) {
            p.phase += dt * (1.1 + p.depth * 0.75);
            p.x += (p.vx + Math.sin(p.phase) * 0.25 + pointerX * 0.3) * p.depth;
            p.y += p.vy * p.depth - velOffset * p.depth * 0.24 + pointerY * 0.14;

            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
          }

          const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (p.isBokeh ? 1 : p.depth), 0, Math.PI * 2);
          ctx.fillStyle = p.useSecondary ? particleSecondary : particlePrimary;
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(draw);
      };

      rafId = requestAnimationFrame(draw);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    useImperativeHandle(ref, () => ({
      update(scene, scrollY, scrollVelocity, pointerX, pointerY, isRtl = false) {
        stateRef.current.particlePrimary = scene.particlePrimary;
        stateRef.current.particleSecondary = scene.particleSecondary;
        stateRef.current.velocity = scrollVelocity;
        stateRef.current.pointerX = pointerX;
        stateRef.current.pointerY = pointerY;
        stateRef.current.progress = scene.progress;
        const dirMult = isRtl ? -1 : 1;
        stateRef.current.wingCenterX = 0.5 + (scene.butterflyX * dirMult) / 100;
        stateRef.current.wingCenterY = 0.5 + scene.butterflyY / 100;

        if (backdropRef.current) {
          backdropRef.current.style.background = `linear-gradient(168deg, ${scene.bgTop} 0%, ${scene.bgMid} 50%, ${scene.bgBottom} 100%)`;
        }

        if (orbRef.current) {
          const ox = scene.orbX + pointerX * -2.2;
          const oy = scene.orbY + pointerY * -1.8;
          orbRef.current.style.left = `${ox.toFixed(2)}%`;
          orbRef.current.style.top = `${oy.toFixed(2)}%`;
          orbRef.current.style.background = `radial-gradient(circle, ${scene.orbColor} 0%, ${scene.orbGlow}66 44%, transparent 74%)`;
        }

        if (shaftsRef.current) {
          const beamAngle = -24 + scene.progress * 42;
          const beamOpacity = scene.progress < 0.72 ? 0.16 : 0.08;
          shaftsRef.current.style.opacity = `${beamOpacity}`;
          shaftsRef.current.style.transform = `translate3d(${(pointerX * -14).toFixed(1)}px, 0, 0) rotate(${beamAngle.toFixed(1)}deg)`;
          shaftsRef.current.style.color = scene.orbColor;
        }

        const farShift = Math.sin(scene.progress * Math.PI * 1.2) * 38;
        const midShift = Math.cos(scene.progress * Math.PI * 1.5) * 48;
        const nearShift = Math.sin(scene.progress * Math.PI * 2.0 + 0.4) * 54;
        const topShift = Math.cos(scene.progress * Math.PI * 1.4) * 28;
        const swayX = -scrollY * 0.014;

        if (farLayerRef.current) {
          farLayerRef.current.style.fill = scene.layerFar;
          farLayerRef.current.style.transform = `translate3d(${(pointerX * -8).toFixed(1)}px, ${(farShift * 0.48).toFixed(1)}px, 0)`;
        }
        if (midLayerRef.current) {
          midLayerRef.current.style.fill = scene.layerMid;
          midLayerRef.current.style.transform = `translate3d(${(pointerX * -16 + Math.sin(swayX * 0.1) * 20).toFixed(1)}px, ${(midShift * 0.42).toFixed(1)}px, 0)`;
        }
        if (nearLayerRef.current) {
          nearLayerRef.current.style.fill = scene.layerNear;
          nearLayerRef.current.style.transform = `translate3d(${(pointerX * -26).toFixed(1)}px, ${(nearShift * 0.34 + 18).toFixed(1)}px, 0)`;
        }
        if (canopyTopRef.current) {
          // Canopy hanging vines peak around chapter 02 (canopy)
          const vineStrength = Math.max(0.08, 0.36 - Math.abs(scene.progress - 0.25) * 0.9);
          canopyTopRef.current.style.fill = scene.layerNear;
          canopyTopRef.current.style.opacity = `${vineStrength.toFixed(2)}`;
          canopyTopRef.current.style.transform = `translate3d(${(pointerX * 14).toFixed(1)}px, ${(topShift * 0.4 - 16).toFixed(1)}px, 0)`;
        }
      },
    }));

    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Continuous vertical atmospheric gradient */}
        <div
          ref={backdropRef}
          className="absolute inset-0 will-change-transform"
          style={{
            background: 'linear-gradient(168deg, #FBF4E8 0%, #FCD8B0 50%, #F5B58B 100%)',
          }}
        />

        {/* Volumetric diagonal sunlight shafts */}
        <div
          ref={shaftsRef}
          className="pointer-events-none absolute -top-[25%] left-1/2 flex h-[150vh] w-[140vw] -translate-x-1/2 justify-around gap-12 blur-2xl will-change-transform"
          style={{ opacity: 0.16, color: '#FFF5D6' }}
        >
          <div className="h-full w-24 bg-gradient-to-b from-current via-current/35 to-transparent" />
          <div className="h-full w-40 bg-gradient-to-b from-current via-current/25 to-transparent" />
          <div className="h-full w-16 bg-gradient-to-b from-current via-current/30 to-transparent" />
          <div className="h-full w-32 bg-gradient-to-b from-current via-current/20 to-transparent" />
        </div>

        {/* Soft luminous solar / lunar orb */}
        <div
          ref={orbRef}
          className="absolute h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl will-change-transform"
          style={{ left: '74%', top: '24%', opacity: 0.8 }}
        />

        {/* Delicate overhead canopy leaf arches (strongest in Emerald Canopy) */}
        <svg
          ref={canopyTopRef}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute top-[-10px] right-[-4%] left-[-4%] h-[20vh] w-[108%] will-change-transform"
          style={{ opacity: 0.14 }}
        >
          <path d="M0,0 L420,0 C340,36 250,74 176,124 C194,76 164,46 112,72 C74,92 38,118 0,148 Z" />
          <path d="M1440,0 L1020,0 C1100,40 1190,82 1264,132 C1246,84 1276,50 1328,74 C1366,92 1402,118 1440,148 Z" />
        </svg>

        {/* Far botanical / mountain ridge horizon */}
        <svg
          ref={farLayerRef}
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="absolute right-[-5%] bottom-[-24px] left-[-5%] h-[34vh] w-[110%] opacity-42 will-change-transform"
        >
          <path d="M0,190 C210,118 390,224 620,170 C850,118 1050,210 1280,144 C1355,124 1405,130 1440,140 L1440,360 L0,360 Z" />
        </svg>

        {/* Mid-depth rolling flora, reeds & blossom silhouettes */}
        <svg
          ref={midLayerRef}
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          className="absolute right-[-6%] bottom-[-28px] left-[-6%] h-[29vh] w-[112%] opacity-46 will-change-transform"
        >
          <path d="M0,210 C180,145 360,245 580,185 C810,122 1030,235 1240,165 C1335,134 1395,155 1440,170 L1440,340 L0,340 Z" />
          {/* Left botanical fern fronds */}
          <path d="M98,216 C118,150 168,108 238,94 C186,122 152,162 132,218 Z" opacity="0.7" />
          <path d="M72,212 C62,158 76,120 112,92 C92,130 92,168 96,214 Z" opacity="0.6" />
          {/* Right fern & orchid stem arcs */}
          <path d="M1308,188 C1286,124 1236,88 1178,76 C1228,104 1260,140 1276,192 Z" opacity="0.7" />
          <circle cx="1174" cy="76" r="10" opacity="0.55" />
          <circle cx="1196" cy="96" r="8" opacity="0.45" />
          <circle cx="242" cy="94" r="9" opacity="0.5" />
        </svg>

        {/* Near foreground curved botanical silhouette & wild grasses */}
        <svg
          ref={nearLayerRef}
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="absolute right-[-8%] bottom-[-36px] left-[-8%] h-[20vh] w-[116%] opacity-38 will-change-transform"
        >
          <path d="M0,185 C260,125 460,215 740,165 C1010,118 1220,200 1440,145 L1440,260 L0,260 Z" />
          <path d="M180,178 C176,142 192,118 214,104 C200,128 196,154 202,182 Z" opacity="0.65" />
          <path d="M620,174 C612,148 622,126 642,112 C632,134 630,154 636,178 Z" opacity="0.55" />
          <path d="M1080,176 C1068,136 1044,114 1018,102 C1046,124 1062,150 1068,180 Z" opacity="0.62" />
        </svg>

        {/* Canvas particles, bokeh orbs, fireflies, wingtip dust, and twilight starfield */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Subtle tactile museum lithograph grain */}
        <div
          className="paper-grain absolute inset-0 mix-blend-overlay"
          style={{ opacity: 0.08 }}
        />

        {/* Soft cinematic vignette framing the botanical garden */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(0, 0, 0, 0.22) 100%)',
          }}
        />
      </div>
    );
  }
);
