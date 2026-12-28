import { useState } from 'react';
import type { UiStrings } from '../lib/i18n';

interface ScaleDiagramProps {
  strings: UiStrings;
  textPrimary: string;
  textMuted: string;
  borderHairline: string;
  accent: string;
  isRtl: boolean;
}

function wavelengthForAngle(deg: number): { nm: number; hex: string } {
  // Bragg interference shift across chitin lamellae: 0 deg -> 418 nm (violet), 65 deg -> 514 nm (aqua)
  const t = Math.max(0, Math.min(1, deg / 65));
  const nm = Math.round(418 + t * 96);
  const hue = 256 - t * 88; // 256 (indigo/violet) -> 168 (aqua emerald)
  return { nm, hex: `hsl(${hue.toFixed(0)}, 92%, 66%)` };
}

export function ScaleDiagram({
  strings,
  textPrimary,
  textMuted,
  borderHairline,
  accent,
  isRtl,
}: ScaleDiagramProps) {
  const [angleDeg, setAngleDeg] = useState(24);
  const { nm, hex } = wavelengthForAngle(angleDeg);

  // Rotate reflected exit ray visually from steep vertical (0 deg) to wide oblique (65 deg)
  const rad = ((12 + angleDeg * 0.72) * Math.PI) / 180;
  const hitX = 166;
  const hitY = 70;
  const rayLen = 84;
  const exitX = hitX + Math.sin(rad) * rayLen;
  const exitY = Math.max(10, hitY - Math.cos(rad) * rayLen);

  return (
    <figure
      className="mt-8 border-t pt-6"
      style={{ borderColor: borderHairline }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className="text-xs font-medium tracking-wide"
          style={{ color: textPrimary }}
        >
          {strings.diagramTitle}
        </span>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full shrink-0"
            style={{ backgroundColor: hex }}
          />
          <span
            className="font-mono-tabular text-[11px] font-medium"
            style={{ color: textPrimary }}
            dir="ltr"
          >
            {angleDeg}° · {nm} nm
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 420 132"
        className="mt-4 h-auto w-full overflow-visible"
        role="img"
        aria-label={strings.diagramTitle}
      >
        <defs>
          <linearGradient id="diagram-ray-in" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.58" />
          </linearGradient>
        </defs>

        {/* Base membrane */}
        <rect
          x="18"
          y="104"
          width="384"
          height="10"
          rx="2"
          fill={textPrimary}
          fillOpacity="0.16"
        />

        {/* Repeating microscopic chitin lamellae trees */}
        {[58, 108, 158, 208, 258, 308, 358].map((cx) => (
          <g key={cx} stroke={textPrimary} strokeOpacity="0.5" strokeWidth="1.5">
            <line x1={cx} y1="104" x2={cx} y2="48" />
            <line x1={cx - 11} y1="58" x2={cx + 11} y2="58" />
            <line x1={cx - 13} y1="69" x2={cx + 13} y2="69" />
            <line x1={cx - 14} y1="80" x2={cx + 14} y2="80" />
            <line x1={cx - 15} y1="91" x2={cx + 15} y2="91" />
          </g>
        ))}

        {/* Incident sunlight ray */}
        <line
          x1="74"
          y1="10"
          x2={hitX}
          y2={hitY}
          stroke="url(#diagram-ray-in)"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
        <polygon
          points={`${hitX},${hitY} ${hitX - 10},${hitY - 2} ${hitX - 4},${hitY - 9}`}
          fill="#FEF08A"
        />

        {/* Live angle-shifted reflected structural light rays */}
        <line
          x1={hitX}
          y1={hitY}
          x2={exitX}
          y2={exitY}
          stroke={hex}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx={exitX} cy={exitY} r="3.4" fill={hex} />

        <line
          x1={hitX + 50}
          y1={hitY + 10}
          x2={Math.min(396, exitX + 54)}
          y2={Math.max(12, exitY + 8)}
          stroke={hex}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Subtle angle arc */}
        <circle cx={hitX} cy={hitY} r="3" fill={accent} opacity="0.9" />

        {/* Anchored labels safe in LTR and RTL */}
        <text
          x="18"
          y="18"
          textAnchor="start"
          direction="ltr"
          fill={textMuted}
          fontSize="10"
          fontFamily="var(--font-sans)"
        >
          {strings.diagramIncident}
        </text>
        <text
          x="402"
          y="18"
          textAnchor="end"
          direction="ltr"
          fill={textPrimary}
          fontSize="10"
          fontFamily="var(--font-sans)"
        >
          {`${nm} nm`}
        </text>
        <text
          x="210"
          y="128"
          textAnchor="middle"
          fill={textMuted}
          fontSize="10"
          fontFamily="var(--font-sans)"
        >
          {strings.diagramRidges}
        </text>
      </svg>

      {/* Interactive viewing-angle slider */}
      <div className="mt-4 flex items-center gap-4">
        <label
          htmlFor="iridescence-angle-slider"
          className="text-[11px] font-medium whitespace-nowrap shrink-0"
          style={{ color: textMuted }}
        >
          {isRtl ? 'زاوية النظر' : 'Viewing angle'}
        </label>
        <input
          id="iridescence-angle-slider"
          type="range"
          min={0}
          max={65}
          step={1}
          value={angleDeg}
          onChange={(e) => setAngleDeg(Number(e.target.value))}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full"
          style={{
            background: `linear-gradient(90deg, hsl(256,92%,66%), hsl(204,92%,66%), hsl(168,92%,66%))`,
            accentColor: hex,
          }}
        />
      </div>

      <figcaption
        className="mt-3 text-xs leading-relaxed"
        style={{ color: textMuted }}
      >
        {strings.diagramCaption}
      </figcaption>
    </figure>
  );
}
