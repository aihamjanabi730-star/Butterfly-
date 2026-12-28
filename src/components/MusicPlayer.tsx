import { useState } from 'react';
import { Music2, Volume2, VolumeX } from 'lucide-react';
import type { Lang } from '../lib/i18n';
import { CHAPTER_CHORDS } from '../lib/soundscape';

interface MusicPlayerProps {
  lang: Lang;
  activeIndex: number;
  musicOn: boolean;
  volume: number;
  onToggleMusic: () => void;
  onVolumeChange: (val: number) => void;
  textPrimary: string;
  textMuted: string;
  headerBg: string;
  borderHairline: string;
  accent: string;
}

export function MusicPlayer({
  lang,
  activeIndex,
  musicOn,
  volume,
  onToggleMusic,
  onVolumeChange,
  textPrimary,
  textMuted,
  headerBg,
  borderHairline,
  accent,
}: MusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const isRtl = lang === 'ar';
  const chord = CHAPTER_CHORDS[activeIndex] ?? CHAPTER_CHORDS[0];
  const moodLabel = isRtl ? chord.nameAr : chord.nameEn;

  return (
    <div
      className={`fixed bottom-5 z-40 flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all duration-200 ${
        isRtl ? 'right-5' : 'left-5'
      }`}
      style={{
        backgroundColor: headerBg,
        borderColor: borderHairline,
        color: textPrimary,
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        onClick={onToggleMusic}
        className="inline-flex h-8 items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
        aria-pressed={musicOn}
        aria-label={
          musicOn
            ? isRtl
              ? 'إيقاف الموسيقى'
              : 'Mute ambient music'
            : isRtl
            ? 'تشغيل الموسيقى'
            : 'Play ambient music'
        }
      >
        {musicOn ? (
          <Volume2 className="h-4 w-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
        )}

        {/* Quiet live waveform bars visible while music plays */}
        {musicOn ? (
          <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
            <span
              className="music-bar w-[2px] rounded-full"
              style={{ backgroundColor: accent, animationDelay: '0ms' }}
            />
            <span
              className="music-bar w-[2px] rounded-full"
              style={{ backgroundColor: accent, animationDelay: '180ms' }}
            />
            <span
              className="music-bar w-[2px] rounded-full"
              style={{ backgroundColor: accent, animationDelay: '340ms' }}
            />
          </span>
        ) : (
          <Music2 className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        )}

        <span className="text-xs font-medium tracking-wide">
          {musicOn ? moodLabel : isRtl ? 'تشغيل الموسيقى' : 'Play Music'}
        </span>
      </button>

      {/* Expandable volume slider when active & hovered */}
      {musicOn && expanded && (
        <div className="flex items-center gap-2 border-s ps-2.5" style={{ borderColor: borderHairline }}>
          <input
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label={isRtl ? 'مستوى الصوت' : 'Volume'}
            className="h-1 w-16 cursor-pointer appearance-none rounded-full"
            style={{
              backgroundColor: borderHairline,
              accentColor: accent,
            }}
          />
          <span
            className="font-mono-tabular text-[10px]"
            style={{ color: textMuted }}
            dir="ltr"
          >
            {Math.round(volume * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
