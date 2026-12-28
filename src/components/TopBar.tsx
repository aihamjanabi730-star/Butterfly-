import { Globe } from 'lucide-react';
import { CHAPTER_COPY, UI_STRINGS, type Lang } from '../lib/i18n';
import { CHAPTERS } from '../lib/palette';

interface TopBarProps {
  lang: Lang;
  onToggleLang: () => void;
  activeIndex: number;
  progress: number;
  textPrimary: string;
  textMuted: string;
  headerBg: string;
  borderHairline: string;
  accent: string;
  onJumpToChapter: (index: number) => void;
}

export function TopBar({
  lang,
  onToggleLang,
  activeIndex,
  progress,
  textPrimary,
  textMuted,
  headerBg,
  borderHairline,
  accent,
  onJumpToChapter,
}: TopBarProps) {
  const t = UI_STRINGS[lang];
  const copyMap = CHAPTER_COPY[lang];

  return (
    <header
      className="fixed top-0 right-0 left-0 z-40 transition-colors duration-150"
      style={{
        backgroundColor: headerBg,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: `1px solid ${borderHairline}`,
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 md:gap-8 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#dawn"
          onClick={(e) => {
            e.preventDefault();
            onJumpToChapter(0);
          }}
          className="font-display text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: textPrimary }}
        >
          {t.brand}
        </a>

        {/* Zone 2: Five concise single-line chapter links */}
        <nav
          aria-label={t.chapterAria}
          className="hidden items-center gap-7 md:flex"
        >
          {CHAPTERS.map((chapter, index) => {
            const isActive = index === activeIndex;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToChapter(index);
                }}
                className="relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  color: isActive ? textPrimary : textMuted,
                  opacity: isActive ? 1 : 0.85,
                }}
              >
                {copyMap[chapter.id]?.navLabel ?? chapter.navLabel}
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] transition-transform duration-200"
                  style={{
                    backgroundColor: accent,
                    transformOrigin: lang === 'ar' ? 'right' : 'left',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single clean language switcher */}
        <button
          type="button"
          onClick={onToggleLang}
          className="inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            borderColor: borderHairline,
            color: textPrimary,
          }}
          aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
        >
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
        </button>
      </div>

      {/* Continuous hairline scroll progress bar mirrored in RTL */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{
          backgroundColor: accent,
          transformOrigin: lang === 'ar' ? 'right' : 'left',
          transform: `scaleX(${Math.max(0.015, Math.min(1, progress))})`,
        }}
      />
    </header>
  );
}
