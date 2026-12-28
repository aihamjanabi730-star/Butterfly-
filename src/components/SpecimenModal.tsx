import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CHAPTER_COPY, UI_STRINGS, type Lang } from '../lib/i18n';
import { CHAPTERS, type ChapterPalette } from '../lib/palette';

interface SpecimenModalProps {
  specimen: ChapterPalette | null;
  thumbUrl?: string;
  lang: Lang;
  onClose: () => void;
  onSelectSpecimen: (spec: ChapterPalette) => void;
  onApplyToStage: (spec: ChapterPalette) => void;
}

export function SpecimenModal({
  specimen,
  thumbUrl,
  lang,
  onClose,
  onSelectSpecimen,
  onApplyToStage,
}: SpecimenModalProps) {
  useEffect(() => {
    if (!specimen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = CHAPTERS.findIndex((c) => c.id === specimen.id);
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + dir + CHAPTERS.length) % CHAPTERS.length;
        onSelectSpecimen(CHAPTERS[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [specimen, onClose, onSelectSpecimen]);

  if (!specimen) return null;

  const isRtl = lang === 'ar';
  const t = UI_STRINGS[lang];
  const copy = CHAPTER_COPY[lang][specimen.id];
  const currentIdx = CHAPTERS.findIndex((c) => c.id === specimen.id);
  const prevSpec = CHAPTERS[(currentIdx - 1 + CHAPTERS.length) % CHAPTERS.length];
  const nextSpec = CHAPTERS[(currentIdx + 1) % CHAPTERS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/68 p-4 backdrop-blur-md md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-[920px] overflow-hidden rounded-2xl border md:grid-cols-2"
        style={{
          backgroundColor: specimen.bgTop,
          borderColor: specimen.borderHairline,
          color: specimen.textPrimary,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isRtl ? 'إغلاق' : 'Close'}
          className="absolute top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            [isRtl ? 'left' : 'right']: '16px',
            borderColor: specimen.borderHairline,
            backgroundColor: specimen.headerBg,
            color: specimen.textPrimary,
          }}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left: Framed full-resolution real butterfly specimen plate */}
        <div
          className="relative flex min-h-[280px] flex-col items-center justify-center p-8 md:min-h-[460px]"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${specimen.auraColor}38 0%, ${specimen.bgMid} 68%, ${specimen.bgTop} 100%)`,
          }}
        >
          <img
            src={thumbUrl || specimen.imageSrc}
            alt={copy.speciesName}
            referrerPolicy="no-referrer"
            className="h-auto max-h-[300px] w-full max-w-[360px] object-contain"
          />
          <div
            className="font-mono-tabular mt-6 text-[11px] tracking-wider"
            style={{ color: specimen.textMuted }}
            dir="ltr"
          >
            PLATE {specimen.index} · {specimen.metrics.wavelength} · {specimen.latinName}
          </div>
        </div>

        {/* Right: Detailed taxonomy & optical notes */}
        <div className="flex flex-col justify-between p-7 md:p-9">
          <div>
            <div
              className="flex flex-wrap items-center gap-2 text-xs"
              style={{ color: specimen.textMuted }}
            >
              <span className="font-mono-tabular">{specimen.index}</span>
              <span aria-hidden="true">·</span>
              <span>{copy.chapterTitle}</span>
            </div>

            <h3
              id="specimen-modal-title"
              className="font-display mt-3 text-3xl font-medium md:text-4xl"
              style={{ color: specimen.textPrimary }}
            >
              {copy.speciesName}
            </h3>
            <p
              className="font-display mt-1 text-base italic"
              style={{ color: specimen.textMuted }}
              dir="ltr"
            >
              {specimen.latinName}
            </p>

            <p
              className="mt-5 text-sm leading-relaxed"
              style={{ color: specimen.textSecondary }}
            >
              {copy.body}
            </p>

            <p
              className="mt-3 text-xs leading-relaxed"
              style={{ color: specimen.textMuted }}
            >
              {copy.detailNote}
            </p>

            <dl
              className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-t pt-5 text-xs"
              style={{ borderColor: specimen.borderHairline }}
            >
              <div>
                <dt style={{ color: specimen.textMuted }}>{t.wavelengthLabel}</dt>
                <dd
                  className="font-mono-tabular mt-1 text-sm font-medium"
                  style={{ color: specimen.textPrimary }}
                  dir="ltr"
                >
                  {specimen.metrics.wavelength}
                </dd>
              </div>
              <div>
                <dt style={{ color: specimen.textMuted }}>{t.wingspanLabel}</dt>
                <dd
                  className="font-mono-tabular mt-1 text-sm font-medium"
                  style={{ color: specimen.textPrimary }}
                >
                  {copy.wingspan}
                </dd>
              </div>
              <div>
                <dt style={{ color: specimen.textMuted }}>{t.habitatLabel}</dt>
                <dd className="mt-1 font-medium" style={{ color: specimen.textSecondary }}>
                  {copy.habitat}
                </dd>
              </div>
              <div>
                <dt style={{ color: specimen.textMuted }}>{t.colorMechanismLabel}</dt>
                <dd className="mt-1 font-medium" style={{ color: specimen.textSecondary }}>
                  {copy.colorMechanism}
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="mt-7 flex items-center justify-between gap-3 border-t pt-5"
            style={{ borderColor: specimen.borderHairline }}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectSpecimen(isRtl ? nextSpec : prevSpec)}
                aria-label={isRtl ? 'النوع التالي' : 'Previous specimen'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-opacity hover:opacity-75"
                style={{
                  borderColor: specimen.borderHairline,
                  color: specimen.textPrimary,
                }}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSpecimen(isRtl ? prevSpec : nextSpec)}
                aria-label={isRtl ? 'النوع السابق' : 'Next specimen'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-opacity hover:opacity-75"
                style={{
                  borderColor: specimen.borderHairline,
                  color: specimen.textPrimary,
                }}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onApplyToStage(specimen);
                onClose();
              }}
              className="inline-flex h-10 items-center rounded-full px-5 text-xs font-semibold whitespace-nowrap shrink-0 transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: specimen.accent,
                color: specimen.accentText,
              }}
            >
              {isRtl ? 'تطبيق على الفراشة الحية' : 'Show on Live Butterfly'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
