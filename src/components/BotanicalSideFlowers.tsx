import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { InterpolatedScene } from '../lib/palette';

export interface BotanicalSideFlowersHandle {
  update: (
    scene: InterpolatedScene,
    pointerX: number,
    pointerY: number,
    timeSec: number
  ) => void;
}

interface DetailedLeafProps {
  d: string;
  midrib: string;
  veins: string[];
  fill: string;
  highlightFill?: string;
}

/** Richly veined botanical leaf with central midrib, lateral ribs, and half-blade highlight */
function DetailedLeaf({ d, midrib, veins, fill, highlightFill }: DetailedLeafProps) {
  return (
    <g>
      <path d={d} fill={fill} stroke="var(--fl-stem)" strokeOpacity="0.28" strokeWidth="1" />
      {highlightFill && (
        <path d={d} fill={highlightFill} opacity="0.22" style={{ clipPath: 'inset(0 0 42% 0)' }} />
      )}
      <path
        d={midrib}
        fill="none"
        stroke="var(--fl-leaf-vein)"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.62"
      />
      {veins.map((v, i) => (
        <path
          key={i}
          d={v}
          fill="none"
          stroke="var(--fl-leaf-vein)"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.48"
        />
      ))}
    </g>
  );
}

interface PeonyFlowerProps {
  id: string;
  cx: number;
  cy: number;
  radius: number;
  rotation?: number;
}

/** Super-detailed multi-ring botanical peony/cosmos blossom with ruffled petals, veins, anthers & dewdrops */
function PeonyFlower({ id, cx, cy, radius, rotation = 0 }: PeonyFlowerProps) {
  const outerCount = 8;
  const midCount = 7;
  const innerCount = 6;
  const stamenCount = 14;

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation})`}>
      <defs>
        <radialGradient id={`peony-outer-${id}`} cx="50%" cy="88%" r="92%">
          <stop offset="0%" style={{ stopColor: 'var(--fl-petal-deep)' }} />
          <stop offset="48%" style={{ stopColor: 'var(--fl-petal-a)' }} />
          <stop offset="92%" style={{ stopColor: 'var(--fl-petal-b)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--fl-petal-tip)' }} />
        </radialGradient>
        <radialGradient id={`peony-mid-${id}`} cx="50%" cy="84%" r="90%">
          <stop offset="0%" style={{ stopColor: 'var(--fl-petal-deep)' }} />
          <stop offset="52%" style={{ stopColor: 'var(--fl-petal-b)' }} />
          <stop offset="98%" style={{ stopColor: 'var(--fl-petal-tip)' }} />
        </radialGradient>
        <radialGradient id={`peony-inner-${id}`} cx="50%" cy="82%" r="86%">
          <stop offset="0%" style={{ stopColor: 'var(--fl-petal-c)' }} />
          <stop offset="68%" style={{ stopColor: 'var(--fl-petal-tip)' }} />
          <stop offset="100%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.9 }} />
        </radialGradient>
      </defs>

      {/* Outer scalloped & veined petal ring */}
      {Array.from({ length: outerCount }, (_, i) => {
        const deg = (360 / outerCount) * i;
        return (
          <g key={`o-${i}`} transform={`rotate(${deg})`}>
            <path
              d={`M 0 0
                  C ${-radius * 0.44} ${-radius * 0.28}, ${-radius * 0.56} ${-radius * 0.72}, ${-radius * 0.22} ${-radius * 0.94}
                  Q ${-radius * 0.08} ${-radius * 1.06}, 0 ${-radius * 0.96}
                  Q ${radius * 0.12} ${-radius * 1.05}, ${radius * 0.24} ${-radius * 0.92}
                  C ${radius * 0.56} ${-radius * 0.7}, ${radius * 0.44} ${-radius * 0.28}, 0 0 Z`}
              fill={`url(#peony-outer-${id})`}
              stroke="var(--fl-stem)"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            {/* Delicate radiating petal veins */}
            <path
              d={`M 0 ${-radius * 0.12} Q ${-radius * 0.04} ${-radius * 0.46}, 0 ${-radius * 0.84}`}
              fill="none"
              stroke="var(--fl-petal-deep)"
              strokeWidth="0.7"
              opacity="0.36"
            />
            <path
              d={`M ${-radius * 0.04} ${-radius * 0.22} Q ${-radius * 0.18} ${-radius * 0.52}, ${-radius * 0.22} ${-radius * 0.78}`}
              fill="none"
              stroke="var(--fl-petal-deep)"
              strokeWidth="0.55"
              opacity="0.26"
            />
            <path
              d={`M ${radius * 0.04} ${-radius * 0.22} Q ${radius * 0.18} ${-radius * 0.52}, ${radius * 0.22} ${-radius * 0.78}`}
              fill="none"
              stroke="var(--fl-petal-deep)"
              strokeWidth="0.55"
              opacity="0.26"
            />
            {/* Tiny dewdrop sparkle on alternating petals */}
            {i % 3 === 0 && (
              <g transform={`translate(${radius * 0.15}, ${-radius * 0.66})`}>
                <circle r={radius * 0.055} fill="#FFFFFF" opacity="0.42" />
                <circle cx={-radius * 0.018} cy={-radius * 0.018} r={radius * 0.022} fill="#FFFFFF" opacity="0.88" />
              </g>
            )}
          </g>
        );
      })}

      {/* Middle ruffled petal ring */}
      {Array.from({ length: midCount }, (_, i) => {
        const deg = (360 / midCount) * i + 22;
        const r = radius * 0.74;
        return (
          <g key={`m-${i}`} transform={`rotate(${deg})`}>
            <path
              d={`M 0 0
                  C ${-r * 0.42} ${-r * 0.26}, ${-r * 0.5} ${-r * 0.72}, ${-r * 0.16} ${-r * 0.96}
                  Q 0 ${-r * 1.06}, ${r * 0.18} ${-r * 0.94}
                  C ${r * 0.52} ${-r * 0.72}, ${r * 0.42} ${-r * 0.26}, 0 0 Z`}
              fill={`url(#peony-mid-${id})`}
              stroke="var(--fl-petal-deep)"
              strokeOpacity="0.24"
              strokeWidth="0.7"
              opacity="0.96"
            />
            <path
              d={`M 0 ${-r * 0.14} L 0 ${-r * 0.78}`}
              fill="none"
              stroke="var(--fl-petal-tip)"
              strokeWidth="0.65"
              opacity="0.4"
            />
          </g>
        );
      })}

      {/* Inner velvety curled petals */}
      {Array.from({ length: innerCount }, (_, i) => {
        const deg = (360 / innerCount) * i + 14;
        const r = radius * 0.48;
        return (
          <g key={`in-${i}`} transform={`rotate(${deg})`}>
            <path
              d={`M 0 0 C ${-r * 0.42} ${-r * 0.22}, ${-r * 0.44} ${-r * 0.78}, 0 ${-r} C ${r * 0.44} ${-r * 0.78}, ${r * 0.42} ${-r * 0.22}, 0 0 Z`}
              fill={`url(#peony-inner-${id})`}
              opacity="0.92"
            />
          </g>
        );
      })}

      {/* Delicate golden filaments & pollen anthers */}
      <circle cx="0" cy="0" r={radius * 0.22} fill="var(--fl-center-dark)" opacity="0.65" />
      {Array.from({ length: stamenCount }, (_, i) => {
        const deg = (360 / stamenCount) * i;
        const len = radius * (i % 2 === 0 ? 0.34 : 0.27);
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * len;
        const y = Math.sin(rad) * len;
        return (
          <g key={`st-${i}`}>
            <path
              d={`M 0 0 Q ${x * 0.45 + 1.5} ${y * 0.45 - 1.5}, ${x} ${y}`}
              fill="none"
              stroke="var(--fl-center)"
              strokeWidth="0.85"
              opacity="0.85"
            />
            <ellipse
              cx={x}
              cy={y}
              rx={radius * 0.042}
              ry={radius * 0.026}
              transform={`rotate(${deg} ${x} ${y})`}
              fill="var(--fl-center)"
            />
          </g>
        );
      })}
      <circle cx="0" cy="0" r={radius * 0.11} fill="var(--fl-center)" opacity="0.96" />
      <circle cx={-radius * 0.03} cy={-radius * 0.03} r={radius * 0.045} fill="#FFFFFF" opacity="0.55" />
    </g>
  );
}

interface OrchidFlowerProps {
  id: string;
  cx: number;
  cy: number;
  scale: number;
  rotation?: number;
}

/** Detailed botanical orchid with dorsal sepal, lateral petals, veined labellum lip & column */
function OrchidFlower({ id, cx, cy, scale, rotation = 0 }: OrchidFlowerProps) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      <defs>
        <radialGradient id={`orc-petal-${id}`} cx="50%" cy="68%" r="76%">
          <stop offset="0%" style={{ stopColor: 'var(--fl-petal-c)' }} />
          <stop offset="60%" style={{ stopColor: 'var(--fl-petal-b)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--fl-petal-tip)' }} />
        </radialGradient>
        <radialGradient id={`orc-lip-${id}`} cx="50%" cy="28%" r="82%">
          <stop offset="0%" style={{ stopColor: 'var(--fl-center)' }} />
          <stop offset="46%" style={{ stopColor: 'var(--fl-petal-a)' }} />
          <stop offset="94%" style={{ stopColor: 'var(--fl-petal-deep)' }} />
        </radialGradient>
      </defs>

      {/* Dorsal sepal */}
      <path
        d="M 0 0 C -16 -18, -14 -48, 0 -64 C 14 -48, 16 -18, 0 0 Z"
        fill={`url(#orc-petal-${id})`}
        stroke="var(--fl-stem)"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />
      <path d="M 0 -8 L 0 -54" stroke="var(--fl-petal-deep)" strokeWidth="0.8" opacity="0.35" />

      {/* Lower lateral sepals */}
      <path
        d="M 0 4 C -24 12, -38 34, -26 52 C -14 48, -4 30, 0 4 Z"
        fill={`url(#orc-petal-${id})`}
        opacity="0.92"
      />
      <path
        d="M 0 4 C 24 12, 38 34, 26 52 C 14 48, 4 30, 0 4 Z"
        fill={`url(#orc-petal-${id})`}
        opacity="0.92"
      />

      {/* Broad sweeping side wing petals */}
      <path
        d="M -2 0 C -22 -24, -56 -18, -62 6 C -54 26, -24 22, -2 0 Z"
        fill={`url(#orc-petal-${id})`}
        stroke="var(--fl-petal-deep)"
        strokeOpacity="0.2"
        strokeWidth="0.8"
      />
      <path
        d="M 2 0 C 22 -24, 56 -18, 62 6 C 54 26, 24 22, 2 0 Z"
        fill={`url(#orc-petal-${id})`}
        stroke="var(--fl-petal-deep)"
        strokeOpacity="0.2"
        strokeWidth="0.8"
      />
      <path d="M -8 0 Q -32 -8, -50 4" fill="none" stroke="var(--fl-petal-deep)" strokeWidth="0.7" opacity="0.36" />
      <path d="M 8 0 Q 32 -8, 50 4" fill="none" stroke="var(--fl-petal-deep)" strokeWidth="0.7" opacity="0.36" />

      {/* Sculpted ruffled labellum lip */}
      <path
        d="M 0 0 C -18 4, -24 26, -12 36 C -6 46, 6 46, 12 36 C 24 26, 18 4, 0 0 Z"
        fill={`url(#orc-lip-${id})`}
        stroke="var(--fl-petal-deep)"
        strokeOpacity="0.3"
        strokeWidth="0.9"
      />
      {/* Delicate nectar guide speckles */}
      <g fill="var(--fl-center)" opacity="0.78">
        <circle cx="-5" cy="14" r="1.4" />
        <circle cx="5" cy="14" r="1.4" />
        <circle cx="0" cy="19" r="1.6" />
        <circle cx="-7" cy="24" r="1.2" />
        <circle cx="7" cy="24" r="1.2" />
        <circle cx="0" cy="27" r="1.3" />
      </g>
      {/* Central column */}
      <ellipse cx="0" cy="2" rx="6" ry="5" fill="#FFFFFF" opacity="0.82" />
      <circle cx="0" cy="2" r="2.8" fill="var(--fl-center)" />
    </g>
  );
}

interface FlowerBudProps {
  cx: number;
  cy: number;
  scale?: number;
  rotation?: number;
}

function FlowerBud({ cx, cy, scale = 1, rotation = 0 }: FlowerBudProps) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      <path
        d="M 0 4 C -13 -14, -12 -34, 0 -46 C 12 -34, 13 -14, 0 4 Z"
        fill="var(--fl-petal-a)"
        stroke="var(--fl-petal-deep)"
        strokeOpacity="0.25"
        strokeWidth="0.8"
      />
      <path
        d="M 0 4 C -6 -12, -4 -28, 0 -40 C 4 -28, 6 -12, 0 4 Z"
        fill="var(--fl-petal-tip)"
        opacity="0.7"
      />
      {/* Calyx sepals */}
      <path d="M 0 6 C -14 -4, -20 -18, -12 -30 C -6 -18, -2 -6, 0 6 Z" fill="var(--fl-leaf)" />
      <path d="M 0 6 C 14 -4, 20 -18, 12 -30 C 6 -18, 2 -6, 0 6 Z" fill="var(--fl-leaf)" />
      <path d="M 0 8 C -6 0, -8 -10, 0 -16 C 8 -10, 6 0, 0 8 Z" fill="var(--fl-stem)" opacity="0.55" />
    </g>
  );
}

export const BotanicalSideFlowers = forwardRef<BotanicalSideFlowersHandle>(
  function BotanicalSideFlowers(_, ref) {
    const rootRef = useRef<HTMLDivElement>(null);
    const leftUpperRef = useRef<HTMLDivElement>(null);
    const leftMidRef = useRef<HTMLDivElement>(null);
    const leftLowerRef = useRef<HTMLDivElement>(null);
    const rightUpperRef = useRef<HTMLDivElement>(null);
    const rightMidRef = useRef<HTMLDivElement>(null);
    const rightLowerRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      update(scene, pointerX, pointerY, timeSec) {
        const root = rootRef.current;
        if (!root) return;

        // Live chapter-harmonized botanical color palette
        root.style.setProperty('--fl-stem', scene.layerNear);
        root.style.setProperty('--fl-leaf', scene.layerMid);
        root.style.setProperty('--fl-leaf-soft', scene.layerFar);
        root.style.setProperty('--fl-leaf-vein', scene.wingHighlight);
        root.style.setProperty('--fl-petal-deep', scene.wingMid);
        root.style.setProperty('--fl-petal-a', scene.wingOuter);
        root.style.setProperty('--fl-petal-b', scene.wingInner);
        root.style.setProperty('--fl-petal-c', scene.accent);
        root.style.setProperty('--fl-petal-tip', scene.wingHighlight);
        root.style.setProperty('--fl-center', scene.orbColor);
        root.style.setProperty('--fl-center-dark', scene.bodyColor);

        const breezeA = Math.sin(timeSec * 0.85) * 2.1;
        const breezeB = Math.cos(timeSec * 0.68 + 1.2) * 2.5;
        const breezeC = Math.sin(timeSec * 1.1 + 0.5) * 1.8;
        const p = scene.progress;

        // Gentle breathing bloom pulse peaking neatly near chapter centers
        const chapterWave = Math.cos(p * Math.PI * 8) * 0.5 + 0.5;
        const bloomScale = 1 + chapterWave * 0.055;

        const luY = Math.sin(p * Math.PI * 1.4) * 30 - p * 20;
        const lmY = Math.cos(p * Math.PI * 1.6 + 0.3) * 28 - p * 16;
        const llY = -Math.cos(p * Math.PI * 1.8) * 26 - p * 34;

        const ruY = Math.cos(p * Math.PI * 1.5) * 30 - p * 24;
        const rmY = Math.sin(p * Math.PI * 1.7 + 0.4) * 26 - p * 18;
        const rlY = Math.sin(p * Math.PI * 1.9 + 0.6) * 30 - p * 30;

        if (leftUpperRef.current) {
          leftUpperRef.current.style.transform = `translate3d(${(pointerX * -9).toFixed(1)}px, ${(luY + pointerY * -5).toFixed(1)}px, 0) rotate(${breezeA.toFixed(2)}deg) scale(${bloomScale.toFixed(3)})`;
        }
        if (leftMidRef.current) {
          leftMidRef.current.style.transform = `translate3d(${(pointerX * -14).toFixed(1)}px, ${(lmY + pointerY * -8).toFixed(1)}px, 0) rotate(${breezeC.toFixed(2)}deg)`;
        }
        if (leftLowerRef.current) {
          leftLowerRef.current.style.transform = `translate3d(${(pointerX * -18).toFixed(1)}px, ${(llY + pointerY * -10).toFixed(1)}px, 0) rotate(${(-breezeB * 0.65).toFixed(2)}deg) scale(${bloomScale.toFixed(3)})`;
        }

        if (rightUpperRef.current) {
          rightUpperRef.current.style.transform = `translate3d(${(pointerX * 9).toFixed(1)}px, ${(ruY + pointerY * -5).toFixed(1)}px, 0) rotate(${(-breezeA).toFixed(2)}deg) scale(${bloomScale.toFixed(3)})`;
        }
        if (rightMidRef.current) {
          rightMidRef.current.style.transform = `translate3d(${(pointerX * 14).toFixed(1)}px, ${(rmY + pointerY * -8).toFixed(1)}px, 0) rotate(${(-breezeC).toFixed(2)}deg)`;
        }
        if (rightLowerRef.current) {
          rightLowerRef.current.style.transform = `translate3d(${(pointerX * 18).toFixed(1)}px, ${(rlY + pointerY * -10).toFixed(1)}px, 0) rotate(${(breezeB * 0.65).toFixed(2)}deg) scale(${bloomScale.toFixed(3)})`;
        }
      },
    }));

    return (
      <div
        ref={rootRef}
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
        aria-hidden="true"
      >
        {/* LEFT UPPER — Detailed Cascading Peony & Orchid Vine */}
        <div
          ref={leftUpperRef}
          className="absolute top-[4vh] left-[-22px] h-[360px] w-[190px] origin-top-left opacity-78 will-change-transform md:left-[-4px] md:h-[440px] md:w-[250px] md:opacity-90"
        >
          <svg viewBox="0 0 250 440" className="h-full w-full overflow-visible">
            <path
              d="M -14 0 C 44 64, 88 136, 76 226 C 68 292, 34 348, 12 406"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M 60 128 C 110 118, 152 102, 182 82"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 74 226 C 116 234, 146 254, 168 286"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Delicate curling tendril */}
            <path
              d="M 38 300 C 66 308, 76 332, 62 346 C 50 356, 40 344, 48 334"
              fill="none"
              stroke="var(--fl-leaf)"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.72"
            />

            <DetailedLeaf
              d="M 30 74 C 82 44, 128 56, 146 86 C 102 98, 58 96, 30 74 Z"
              midrib="M 30 74 Q 88 74, 144 85"
              veins={[
                'M 62 72 Q 76 62, 92 58',
                'M 86 74 Q 100 66, 116 64',
                'M 64 78 Q 78 86, 94 90',
                'M 90 79 Q 104 86, 120 88',
              ]}
              fill="var(--fl-leaf)"
              highlightFill="var(--fl-petal-tip)"
            />
            <DetailedLeaf
              d="M 68 182 C 18 160, 0 182, -12 214 C 28 216, 52 204, 68 182 Z"
              midrib="M 68 182 Q 30 194, -10 212"
              veins={[
                'M 42 189 Q 32 178, 18 176',
                'M 40 192 Q 32 202, 18 206',
              ]}
              fill="var(--fl-leaf-soft)"
            />
            <DetailedLeaf
              d="M 58 292 C 104 294, 134 316, 144 344 C 104 346, 78 328, 58 292 Z"
              midrib="M 58 292 Q 102 316, 142 342"
              veins={[
                'M 82 304 Q 98 300, 114 306',
                'M 88 310 Q 88 324, 102 334',
              ]}
              fill="var(--fl-leaf)"
            />

            <OrchidFlower id="lu" cx={182} cy={82} scale={0.78} rotation={18} />
            <PeonyFlower id="lu-main" cx={76} cy={226} radius={54} rotation={-10} />
            <FlowerBud cx={168} cy={286} scale={0.86} rotation={142} />
            <FlowerBud cx={18} cy={398} scale={0.7} rotation={192} />
          </svg>
        </div>

        {/* LEFT MID — Subtle floating fern & cosmos stem */}
        <div
          ref={leftMidRef}
          className="absolute top-[40vh] left-[-18px] hidden h-[260px] w-[150px] origin-left opacity-72 will-change-transform md:block"
        >
          <svg viewBox="0 0 150 260" className="h-full w-full overflow-visible">
            <path
              d="M -10 130 C 32 122, 68 106, 98 82"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M -10 136 C 28 148, 58 172, 74 202"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <DetailedLeaf
              d="M 16 122 C 36 86, 62 66, 86 62 C 68 92, 46 112, 16 122 Z"
              midrib="M 16 122 Q 52 94, 84 64"
              veins={['M 40 104 L 46 84', 'M 56 90 L 66 76']}
              fill="var(--fl-leaf-soft)"
            />
            <PeonyFlower id="lm" cx={98} cy={82} radius={34} rotation={24} />
            <OrchidFlower id="lm-o" cx={74} cy={202} scale={0.56} rotation={38} />
          </svg>
        </div>

        {/* LEFT LOWER — Grounded Lush Multi-Blossom Cluster */}
        <div
          ref={leftLowerRef}
          className="absolute bottom-[-24px] left-[-22px] h-[320px] w-[210px] origin-bottom-left opacity-80 will-change-transform md:left-[-6px] md:h-[400px] md:w-[290px] md:opacity-94"
        >
          <svg viewBox="0 0 290 400" className="h-full w-full overflow-visible">
            <path
              d="M 22 412 C 30 314, 68 214, 124 126"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M 52 412 C 94 336, 146 276, 208 232"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M 10 412 C 2 332, 24 252, 54 196"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <path
              d="M 90 412 C 122 368, 166 334, 218 320"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            <DetailedLeaf
              d="M 42 320 C 8 274, 4 228, 24 176 C 48 220, 62 270, 42 320 Z"
              midrib="M 42 320 Q 28 248, 24 180"
              veins={[
                'M 34 278 Q 20 264, 14 246',
                'M 32 248 Q 44 236, 46 220',
                'M 30 222 Q 20 212, 18 198',
              ]}
              fill="var(--fl-leaf)"
              highlightFill="var(--fl-petal-tip)"
            />
            <DetailedLeaf
              d="M 80 278 C 134 254, 182 266, 216 298 C 166 316, 114 308, 80 278 Z"
              midrib="M 80 278 Q 148 282, 214 296"
              veins={[
                'M 118 280 Q 134 268, 152 268',
                'M 122 284 Q 138 298, 156 302',
                'M 158 288 Q 174 280, 188 284',
              ]}
              fill="var(--fl-leaf-soft)"
            />
            <DetailedLeaf
              d="M 102 362 C 158 326, 212 326, 256 352 C 206 382, 148 386, 102 362 Z"
              midrib="M 102 362 Q 178 352, 252 352"
              veins={[
                'M 142 356 Q 162 340, 184 338',
                'M 148 360 Q 168 372, 192 374',
              ]}
              fill="var(--fl-leaf)"
            />

            <FlowerBud cx={54} cy={196} scale={0.96} rotation={-18} />
            <PeonyFlower id="ll-main" cx={124} cy={126} radius={58} rotation={-12} />
            <OrchidFlower id="ll-orc" cx={208} cy={232} scale={0.78} rotation={24} />
            <PeonyFlower id="ll-sm" cx={218} cy={320} radius={32} rotation={12} />
          </svg>
        </div>

        {/* RIGHT UPPER — Mirrored Detailed Peony & Orchid Vine */}
        <div
          ref={rightUpperRef}
          className="absolute top-[5vh] right-[-22px] h-[360px] w-[190px] origin-top-right opacity-78 will-change-transform md:right-[-4px] md:h-[440px] md:w-[250px] md:opacity-90"
        >
          <svg
            viewBox="0 0 250 440"
            className="h-full w-full overflow-visible"
            style={{ transform: 'scaleX(-1)' }}
          >
            <path
              d="M -12 0 C 48 68, 92 140, 78 232 C 68 296, 36 348, 16 404"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M 64 134 C 114 122, 154 106, 184 86"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 76 230 C 118 238, 148 258, 170 288"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 40 306 C 68 314, 78 338, 64 352 C 52 362, 42 350, 50 340"
              fill="none"
              stroke="var(--fl-leaf)"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.72"
            />

            <DetailedLeaf
              d="M 32 78 C 84 48, 130 60, 148 90 C 104 102, 60 100, 32 78 Z"
              midrib="M 32 78 Q 90 78, 146 89"
              veins={[
                'M 64 76 Q 78 66, 94 62',
                'M 88 78 Q 102 70, 118 68',
                'M 66 82 Q 80 90, 96 94',
              ]}
              fill="var(--fl-leaf)"
              highlightFill="var(--fl-petal-tip)"
            />
            <DetailedLeaf
              d="M 70 188 C 20 166, 2 188, -10 220 C 30 222, 54 210, 70 188 Z"
              midrib="M 70 188 Q 32 200, -8 218"
              veins={[
                'M 44 195 Q 34 184, 20 182',
                'M 42 198 Q 34 208, 20 212',
              ]}
              fill="var(--fl-leaf-soft)"
            />
            <DetailedLeaf
              d="M 60 296 C 106 298, 136 320, 146 348 C 106 350, 80 332, 60 296 Z"
              midrib="M 60 296 Q 104 320, 144 346"
              veins={[
                'M 84 308 Q 100 304, 116 310',
                'M 90 314 Q 90 328, 104 338',
              ]}
              fill="var(--fl-leaf)"
            />

            <PeonyFlower id="ru-orc" cx={184} cy={86} radius={40} rotation={-18} />
            <OrchidFlower id="ru-main" cx={78} cy={230} scale={0.96} rotation={-16} />
            <FlowerBud cx={170} cy={288} scale={0.86} rotation={138} />
            <FlowerBud cx={18} cy={398} scale={0.72} rotation={196} />
          </svg>
        </div>

        {/* RIGHT MID — Subtle floating fern & cosmos stem */}
        <div
          ref={rightMidRef}
          className="absolute top-[42vh] right-[-18px] hidden h-[260px] w-[150px] origin-right opacity-72 will-change-transform md:block"
        >
          <svg
            viewBox="0 0 150 260"
            className="h-full w-full overflow-visible"
            style={{ transform: 'scaleX(-1)' }}
          >
            <path
              d="M -10 130 C 32 122, 68 106, 98 82"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M -10 136 C 28 148, 58 172, 74 202"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <DetailedLeaf
              d="M 16 122 C 36 86, 62 66, 86 62 C 68 92, 46 112, 16 122 Z"
              midrib="M 16 122 Q 52 94, 84 64"
              veins={['M 40 104 L 46 84', 'M 56 90 L 66 76']}
              fill="var(--fl-leaf-soft)"
            />
            <OrchidFlower id="rm" cx={98} cy={82} scale={0.62} rotation={-22} />
            <PeonyFlower id="rm-p" cx={74} cy={202} radius={32} rotation={-18} />
          </svg>
        </div>

        {/* RIGHT LOWER — Grounded Lush Multi-Blossom Cluster */}
        <div
          ref={rightLowerRef}
          className="absolute right-[-22px] bottom-[-24px] h-[320px] w-[210px] origin-bottom-right opacity-80 will-change-transform md:right-[-6px] md:h-[400px] md:w-[290px] md:opacity-94"
        >
          <svg
            viewBox="0 0 290 400"
            className="h-full w-full overflow-visible"
            style={{ transform: 'scaleX(-1)' }}
          >
            <path
              d="M 24 412 C 34 310, 72 210, 128 122"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M 54 412 C 98 332, 150 272, 212 228"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M 12 412 C 4 334, 28 256, 58 202"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <path
              d="M 92 412 C 126 368, 170 334, 222 318"
              fill="none"
              stroke="var(--fl-stem)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            <DetailedLeaf
              d="M 46 322 C 12 276, 8 230, 28 180 C 52 224, 66 274, 46 322 Z"
              midrib="M 46 322 Q 32 252, 28 184"
              veins={[
                'M 38 280 Q 24 266, 18 248',
                'M 36 250 Q 48 238, 50 222',
              ]}
              fill="var(--fl-leaf)"
              highlightFill="var(--fl-petal-tip)"
            />
            <DetailedLeaf
              d="M 84 280 C 138 256, 186 268, 220 300 C 170 318, 118 310, 84 280 Z"
              midrib="M 84 280 Q 152 284, 218 298"
              veins={[
                'M 122 282 Q 138 270, 156 270',
                'M 126 286 Q 142 300, 160 304',
              ]}
              fill="var(--fl-leaf-soft)"
            />
            <DetailedLeaf
              d="M 106 364 C 162 328, 216 328, 260 354 C 210 384, 152 388, 106 364 Z"
              midrib="M 106 364 Q 182 354, 256 354"
              veins={[
                'M 146 358 Q 166 342, 188 340',
                'M 152 362 Q 172 374, 196 376',
              ]}
              fill="var(--fl-leaf)"
            />

            <FlowerBud cx={58} cy={202} scale={0.96} rotation={-18} />
            <PeonyFlower id="rl-main" cx={128} cy={122} radius={60} rotation={16} />
            <PeonyFlower id="rl-sm" cx={212} cy={228} radius={38} rotation={-14} />
            <OrchidFlower id="rl-orc" cx={222} cy={318} scale={0.62} rotation={-26} />
          </svg>
        </div>
      </div>
    );
  }
);
