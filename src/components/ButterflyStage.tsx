import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { processButterflyCutout, type ProcessedButterfly } from '../lib/cutout';
import { CHAPTERS, type InterpolatedScene } from '../lib/palette';

export interface ButterflyStageHandle {
  update: (
    scene: InterpolatedScene,
    wingAngle: number,
    scrollVelocity: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    isMobile: boolean,
    isRtl: boolean
  ) => void;
}

interface ButterflyStageProps {
  onThumbsReady?: (thumbs: Record<string, string>) => void;
}

export const ButterflyStage = forwardRef<ButterflyStageHandle, ButterflyStageProps>(
  function ButterflyStage({ onThumbsReady }, ref) {
    const [specimens, setSpecimens] = useState<ProcessedButterfly[]>([]);
    const [failed, setFailed] = useState(false);

    const rigRef = useRef<HTMLDivElement>(null);
    const ghostRigRef = useRef<HTMLDivElement>(null);
    const auraRef = useRef<HTMLDivElement>(null);
    const shadowRef = useRef<HTMLDivElement>(null);
    const haloRingRef = useRef<HTMLDivElement>(null);
    const leftWingRef = useRef<HTMLDivElement>(null);
    const rightWingRef = useRef<HTMLDivElement>(null);
    const ghostLeftRef = useRef<HTMLDivElement>(null);
    const ghostRightRef = useRef<HTMLDivElement>(null);

    const leftLayerRefs = useRef<(HTMLImageElement | null)[]>([]);
    const rightLayerRefs = useRef<(HTMLImageElement | null)[]>([]);
    const bodyLayerRefs = useRef<(HTMLImageElement | null)[]>([]);
    const ghostLeftLayerRefs = useRef<(HTMLImageElement | null)[]>([]);
    const ghostRightLayerRefs = useRef<(HTMLImageElement | null)[]>([]);

    useEffect(() => {
      let active = true;
      Promise.all(
        CHAPTERS.map((ch) => processButterflyCutout(ch.id, ch.imageSrc))
      )
        .then((results) => {
          if (!active) return;
          setSpecimens(results);
          if (onThumbsReady) {
            const thumbs: Record<string, string> = {};
            results.forEach((item) => {
              thumbs[item.id] = item.fullUrl;
            });
            onThumbsReady(thumbs);
          }
        })
        .catch(() => {
          if (!active) return;
          setFailed(true);
        });
      return () => {
        active = false;
      };
    }, [onThumbsReady]);

    const ghostRef = useRef({
      txVw: 20,
      tyVh: 0,
      wingAngle: 24,
      roll: -12,
      pitch: 18,
      yaw: -16,
      scale: 1.06,
    });

    const smoothWeightsRef = useRef<number[]>([1, 0, 0, 0, 0]);
    const lastAuraColorRef = useRef<string>('');

    useImperativeHandle(ref, () => ({
      update(scene, wingAngle, scrollVelocity, pointerX, pointerY, _timeSec, isMobile, isRtl) {
        const rig = rigRef.current;
        if (!rig) return;

        // Smoothly cross-fade specimen opacity weights
        const weights = smoothWeightsRef.current;
        for (let i = 0; i < CHAPTERS.length; i++) {
          const targetW = scene.speciesWeights[i] ?? 0;
          weights[i] += (targetW - weights[i]) * 0.16;
        }

        const dirMult = isRtl ? -1 : 1;
        const liftBob = -Math.cos((wingAngle * Math.PI) / 180) * 11;
        const txVw = (isMobile ? scene.butterflyX * 0.14 : scene.butterflyX) * dirMult;
        const tyVh = isMobile ? -15 + scene.butterflyY * 0.42 : scene.butterflyY;
        const baseScale = isMobile ? scene.butterflyScale * 0.62 : scene.butterflyScale * 1.1;

        const mouseRoll = pointerX * 8;
        const mousePitch = -pointerY * 10;
        const mouseShiftX = pointerX * (isMobile ? 10 : 26);
        const mouseShiftY = pointerY * (isMobile ? 6 : 16);

        const roll = scene.bodyRoll * dirMult + mouseRoll;
        const yaw = scene.bodyYaw * dirMult + mouseRoll * 0.6;
        const pitch = scene.bodyPitch + mousePitch;

        // Pure GPU compositor transform on main rig
        rig.style.transform = `translate3d(calc(${txVw.toFixed(2)}vw + ${mouseShiftX.toFixed(1)}px), calc(${tyVh.toFixed(2)}vh + ${(liftBob + mouseShiftY).toFixed(1)}px), 0) rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg) scale(${baseScale.toFixed(3)})`;

        // Pure GPU rotateY hinge — zero filter/mask re-rasterization
        const clampedAngle = Math.max(8, Math.min(72, wingAngle));
        if (leftWingRef.current) {
          leftWingRef.current.style.transform = `rotateY(${clampedAngle.toFixed(2)}deg)`;
        }
        if (rightWingRef.current) {
          rightWingRef.current.style.transform = `rotateY(${(-clampedAngle).toFixed(2)}deg)`;
        }

        // Update only layers that visibly change (compositor opacity only)
        for (let i = 0; i < CHAPTERS.length; i++) {
          const op = weights[i] < 0.005 ? 0 : weights[i] > 0.995 ? 1 : weights[i];
          const opStr = op.toFixed(3);

          const ll = leftLayerRefs.current[i];
          const rl = rightLayerRefs.current[i];
          const bl = bodyLayerRefs.current[i];
          const gll = ghostLeftLayerRefs.current[i];
          const grl = ghostRightLayerRefs.current[i];

          if (ll) ll.style.opacity = opStr;
          if (rl) rl.style.opacity = opStr;
          if (bl) bl.style.opacity = opStr;
          if (gll) gll.style.opacity = opStr;
          if (grl) grl.style.opacity = opStr;
        }

        // Lightweight kinetic ghost echo — ZERO dynamic filter/blur changes!
        const g = ghostRef.current;
        g.txVw += (txVw - g.txVw) * 0.14;
        g.tyVh += (tyVh - g.tyVh) * 0.14;
        g.wingAngle += (clampedAngle - g.wingAngle) * 0.12;
        g.roll += (roll - g.roll) * 0.14;
        g.pitch += (pitch - g.pitch) * 0.14;
        g.yaw += (yaw - g.yaw) * 0.14;
        g.scale += (baseScale - g.scale) * 0.14;

        const velFactor = Math.min(1, Math.abs(scrollVelocity) / 900);
        const ghostOpacity = velFactor > 0.05 ? velFactor * 0.24 : 0;

        if (ghostRigRef.current) {
          ghostRigRef.current.style.opacity = ghostOpacity.toFixed(3);
          ghostRigRef.current.style.transform = `translate3d(calc(${g.txVw.toFixed(2)}vw + ${(mouseShiftX * 0.65).toFixed(1)}px), calc(${g.tyVh.toFixed(2)}vh + ${(liftBob * 0.4 + mouseShiftY * 0.65).toFixed(1)}px), 0) rotateX(${g.pitch.toFixed(2)}deg) rotateY(${g.yaw.toFixed(2)}deg) rotateZ(${g.roll.toFixed(2)}deg) scale(${(g.scale * 1.06).toFixed(3)})`;
        }
        if (ghostLeftRef.current) {
          ghostLeftRef.current.style.transform = `rotateY(${Math.min(72, g.wingAngle + 8).toFixed(2)}deg)`;
        }
        if (ghostRightRef.current) {
          ghostRightRef.current.style.transform = `rotateY(${(-Math.min(72, g.wingAngle + 8)).toFixed(2)}deg)`;
        }

        // Delicate air-ripple halo
        if (haloRingRef.current) {
          const ringScale = 0.86 + (1 - clampedAngle / 78) * 0.32;
          haloRingRef.current.style.borderColor = `${scene.wingHighlight}40`;
          haloRingRef.current.style.opacity = `${(0.14 + velFactor * 0.24).toFixed(2)}`;
          haloRingRef.current.style.transform = `translate3d(calc(${txVw.toFixed(2)}vw + ${(mouseShiftX * 0.4).toFixed(1)}px), calc(${tyVh.toFixed(2)}vh + ${(liftBob * 0.35 + mouseShiftY * 0.4).toFixed(1)}px), 0) scale(${(baseScale * ringScale).toFixed(3)})`;
        }

        // Update radial aura gradient only when hex changes meaningfully
        if (auraRef.current) {
          const key = `${scene.auraColor}|${scene.wingMid}`;
          if (lastAuraColorRef.current !== key) {
            lastAuraColorRef.current = key;
            auraRef.current.style.background = `radial-gradient(circle, ${scene.auraColor}52 0%, ${scene.wingMid}24 44%, transparent 72%)`;
          }
          auraRef.current.style.transform = `translate3d(calc(${txVw.toFixed(2)}vw + ${(mouseShiftX * 0.55).toFixed(1)}px), calc(${tyVh.toFixed(2)}vh + ${(liftBob * 0.5 + mouseShiftY * 0.55).toFixed(1)}px), 0) scale(${(baseScale * 1.38).toFixed(3)})`;
        }

        // Single GPU-cached blurred shadow oval underneath the butterfly
        if (shadowRef.current) {
          const shadowSpread = 0.68 + (1 - clampedAngle / 78) * 0.42;
          const shadowOpacity = scene.isLightBackdrop ? 0.18 : 0.34;
          shadowRef.current.style.opacity = `${shadowOpacity}`;
          shadowRef.current.style.transform = `translate3d(${(txVw * 0.96).toFixed(2)}vw, calc(${tyVh.toFixed(2)}vh + ${isMobile ? 96 : 162}px), 0) scaleX(${(shadowSpread * baseScale).toFixed(3)}) scaleY(${(0.32 * baseScale).toFixed(3)})`;
        }
      },
    }));

    const wingWidthPx = 232;
    const wingHeightPx = 348;

    return (
      <div
        className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center overflow-hidden butterfly-perspective"
        aria-hidden="true"
      >
        {/* Ambient pigment bloom (static blur cached on GPU) */}
        <div
          ref={auraRef}
          className="absolute h-[540px] w-[540px] rounded-full will-change-transform"
          style={{ opacity: 0.78, filter: 'blur(48px)' }}
        />

        {/* Delicate concentric air-ripple ring */}
        <div
          ref={haloRingRef}
          className="absolute h-[420px] w-[420px] rounded-full border will-change-transform"
          style={{ opacity: 0.18 }}
        />

        {/* Single static blurred contact shadow underneath butterfly */}
        <div
          ref={shadowRef}
          className="absolute h-[170px] w-[300px] rounded-full bg-black will-change-transform"
          style={{ filter: 'blur(32px)' }}
        />

        {/* Fast GPU kinetic echo (no dynamic blur, pure opacity & transform) */}
        {specimens.length > 0 && (
          <div
            ref={ghostRigRef}
            className="absolute h-[348px] w-[464px] butterfly-3d will-change-transform"
            style={{ opacity: 0 }}
          >
            <div
              ref={ghostLeftRef}
              className="wing-pivot absolute top-0 left-0 h-full w-1/2"
              style={{ transformOrigin: 'right center' }}
            >
              {specimens.map((sp, i) => (
                <img
                  key={`gl-${sp.id}`}
                  ref={(el) => {
                    ghostLeftLayerRefs.current[i] = el;
                  }}
                  src={sp.leftUrl}
                  alt=""
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-contain object-right will-change-[opacity]"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                />
              ))}
            </div>
            <div
              ref={ghostRightRef}
              className="wing-pivot absolute top-0 right-0 h-full w-1/2"
              style={{ transformOrigin: 'left center' }}
            >
              {specimens.map((sp, i) => (
                <img
                  key={`gr-${sp.id}`}
                  ref={(el) => {
                    ghostRightLayerRefs.current[i] = el;
                  }}
                  src={sp.rightUrl}
                  alt=""
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-contain object-left will-change-[opacity]"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Main 3D photorealistic butterfly assembly — pure GPU quads, zero per-wing drop-shadow */}
        <div
          ref={rigRef}
          className="relative butterfly-3d will-change-transform"
          style={{
            width: `${wingWidthPx * 2}px`,
            height: `${wingHeightPx}px`,
          }}
        >
          {/* Left Real Wing hinged cleanly at midline */}
          <div
            ref={leftWingRef}
            className="wing-pivot absolute top-0 left-0 h-full w-1/2"
            style={{ transformOrigin: 'right center', zIndex: 2 }}
          >
            {specimens.map((sp, i) => (
              <img
                key={`l-${sp.id}`}
                ref={(el) => {
                  leftLayerRefs.current[i] = el;
                }}
                src={sp.leftUrl}
                alt=""
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-contain object-right will-change-[opacity]"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>

          {/* Right Real Wing hinged cleanly at midline */}
          <div
            ref={rightWingRef}
            className="wing-pivot absolute top-0 right-0 h-full w-1/2"
            style={{ transformOrigin: 'left center', zIndex: 2 }}
          >
            {specimens.map((sp, i) => (
              <img
                key={`r-${sp.id}`}
                ref={(el) => {
                  rightLayerRefs.current[i] = el;
                }}
                src={sp.rightUrl}
                alt=""
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-contain object-left will-change-[opacity]"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>

          {/* Steady Central Thorax, Head, Abdomen & Antennae Strip */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-full w-[11%] -translate-x-1/2"
            style={{ zIndex: 5, transform: 'translateZ(8px)' }}
          >
            {specimens.map((sp, i) => (
              <img
                key={`b-${sp.id}`}
                ref={(el) => {
                  bodyLayerRefs.current[i] = el;
                }}
                src={sp.bodyUrl}
                alt=""
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-contain object-center will-change-[opacity]"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>

          {failed && (
            <div
              className="absolute inset-0 flex items-center justify-center opacity-80"
              aria-hidden="true"
            >
              <svg viewBox="0 0 240 160" className="h-44 w-64 fill-current text-amber-400">
                <path d="M120 76 C92 24, 34 8, 12 42 C0 62, 18 92, 46 98 C30 124, 58 148, 86 136 C104 128, 114 106, 120 92 C126 106, 136 128, 154 136 C182 148, 210 124, 194 98 C222 92, 240 62, 228 42 C206 8, 148 24, 120 76 Z" />
              </svg>
            </div>
          )}
        </div>
      </div>
    );
  }
);
