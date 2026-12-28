import { CHAPTER_COPY, UI_STRINGS, type Lang } from '../lib/i18n';
import { CHAPTERS } from '../lib/palette';

interface ChapterRailProps {
  lang: Lang;
  activeIndex: number;
  textPrimary: string;
  accent: string;
  onJumpToChapter: (index: number) => void;
}

export function ChapterRail({
  lang,
  activeIndex,
  textPrimary,
  accent,
  onJumpToChapter,
}: ChapterRailProps) {
  const isRtl = lang === 'ar';
  const t = UI_STRINGS[lang];
  const copyMap = CHAPTER_COPY[lang];

  return (
    <nav
      aria-label={t.chapterAria}
      className={`fixed top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-4 lg:flex ${
        isRtl ? 'left-6 items-start' : 'right-6 items-end'
      }`}
    >
      {CHAPTERS.map((chapter, index) => {
        const active = index === activeIndex;
        const label = copyMap[chapter.id]?.chapterTitle ?? chapter.chapterTitle;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => onJumpToChapter(index)}
            className={`group flex items-center gap-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isRtl ? 'flex-row-reverse' : 'flex-row'
            }`}
            aria-label={label}
            aria-current={active ? 'step' : undefined}
          >
            <span
              className="font-mono-tabular text-[11px] tracking-wider whitespace-nowrap transition-opacity duration-200"
              style={{
                color: textPrimary,
                opacity: active ? 0.92 : 0,
              }}
            >
              {chapter.index}
            </span>
            <span
              className="block h-[2px] transition-all duration-200"
              style={{
                width: active ? '32px' : '14px',
                backgroundColor: active ? accent : textPrimary,
                opacity: active ? 1 : 0.35,
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
