import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Volume2, VolumeX } from 'lucide-react';
import {
  BotanicalSideFlowers,
  type BotanicalSideFlowersHandle,
} from './components/BotanicalSideFlowers';
import { ButterflyStage, type ButterflyStageHandle } from './components/ButterflyStage';
import { ChapterRail } from './components/ChapterRail';
import {
  InteractiveSkyFX,
  type InteractiveSkyFXHandle,
} from './components/InteractiveSkyFX';
import { MusicPlayer } from './components/MusicPlayer';
import {
  ParallaxAtmosphere,
  type ParallaxAtmosphereHandle,
} from './components/ParallaxAtmosphere';
import { ScaleDiagram } from './components/ScaleDiagram';
import { SpecimenModal } from './components/SpecimenModal';
import { TopBar } from './components/TopBar';
import { CHAPTER_COPY, UI_STRINGS, type Lang } from './lib/i18n';
import { CHAPTERS, sampleScene, type ChapterPalette } from './lib/palette';
import {
  playChime,
  setMusicEnabled,
  setMusicVolume,
  updateMusicChapter,
} from './lib/soundscape';

interface UiThemeSnapshot {
  activeIndex: number;
  progress: number;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderHairline: string;
  accent: string;
  accentText: string;
  headerBg: string;
}

const INITIAL_THEME: UiThemeSnapshot = {
  activeIndex: 0,
  progress: 0,
  textPrimary: CHAPTERS[0].textPrimary,
  textSecondary: CHAPTERS[0].textSecondary,
  textMuted: CHAPTERS[0].textMuted,
  borderHairline: CHAPTERS[0].borderHairline,
  accent: CHAPTERS[0].accent,
  accentText: CHAPTERS[0].accentText,
  headerBg: CHAPTERS[0].headerBg,
};

export default function App() {
  const butterflyRef = useRef<ButterflyStageHandle>(null);
  const atmosphereRef = useRef<ParallaxAtmosphereHandle>(null);
  const flowersRef = useRef<BotanicalSideFlowersHandle>(null);
  const skyFxRef = useRef<InteractiveSkyFXHandle>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const chapterTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const overridePaletteRef = useRef<ChapterPalette | null>(null);
  const langRef = useRef<Lang>('en');

  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<UiThemeSnapshot>(INITIAL_THEME);
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string | null>(null);
  const [specimenThumbs, setSpecimenThumbs] = useState<Record<string, string>>({});
  const [inspectedSpecimen, setInspectedSpecimen] = useState<ChapterPalette | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [volume, setVolume] = useState(0.55);

  const isRtl = lang === 'ar';
  const t = UI_STRINGS[lang];
  const copyMap = CHAPTER_COPY[lang];

  useEffect(() => {
    langRef.current = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
    playChime(4);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setMusicEnabled(next);
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((nextVal: number) => {
    setVolume(nextVal);
    setMusicVolume(nextVal);
  }, []);

  // Smoothly cross-fade musical chord voicing whenever active chapter changes
  useEffect(() => {
    updateMusicChapter(theme.activeIndex);
  }, [theme.activeIndex]);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    // Trigger blossom burst only when clicking open space, never interfering with buttons/links/inputs
    if (target.closest('button, a, input, table, [role="dialog"]')) return;
    skyFxRef.current?.burstAt(e.clientX, e.clientY);
    playChime();
  }, []);

  const handleJumpToChapter = useCallback((index: number) => {
    const target = CHAPTERS[index];
    if (!target) return;
    if (index !== CHAPTERS.length - 1) {
      setSelectedSpeciesId(null);
      overridePaletteRef.current = null;
    }
    playChime(index);
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectSpecies = useCallback((chapter: ChapterPalette | null) => {
    if (!chapter) {
      setSelectedSpeciesId(null);
      overridePaletteRef.current = null;
      return;
    }
    setSelectedSpeciesId(chapter.id);
    overridePaletteRef.current = chapter;
    const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
    playChime(idx);
  }, []);

  const handleOpenInspector = useCallback((chapter: ChapterPalette) => {
    setInspectedSpecimen(chapter);
    const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
    playChime(idx + 2);
  }, []);

  const handleThumbsReady = useCallback((thumbs: Record<string, string>) => {
    setSpecimenThumbs(thumbs);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let smoothProgress = 0;
    let lastScrollY = window.scrollY;
    let smoothVelocity = 0;
    let wingPhase = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastUiCommit = 0;
    let lastTime = performance.now();

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    smoothProgress = getScrollProgress();

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetPointerX = (e.clientX / w - 0.5) * 2;
      targetPointerY = (e.clientY / h - 0.5) * 2;
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate3d(${e.clientX - 150}px, ${e.clientY - 150}px, 0)`;
        cursorGlowRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const timeSec = now / 1000;

      const rawProgress = getScrollProgress();
      const scrollY = window.scrollY;
      const instantVelocity = (scrollY - lastScrollY) / dt;
      lastScrollY = scrollY;

      const ease = prefersReduced ? 1 : 1 - Math.exp(-8.5 * dt);
      smoothProgress += (rawProgress - smoothProgress) * ease;
      smoothVelocity += (instantVelocity - smoothVelocity) * (1 - Math.exp(-10 * dt));

      const pEase = 1 - Math.exp(-6 * dt);
      pointerX += (targetPointerX - pointerX) * pEase;
      pointerY += (targetPointerY - pointerY) * pEase;

      const speedBoost = Math.min(10, Math.abs(smoothVelocity) * 0.0055);
      wingPhase += dt * (prefersReduced ? 0 : 2.1 + speedBoost);

      const scrollSweep = smoothProgress * Math.PI * 10;
      const combinedWave = prefersReduced
        ? 0.25
        : 0.5 + 0.5 * Math.sin(wingPhase + scrollSweep * 0.65);
      const wingAngle = 10 + combinedWave * (48 + Math.min(14, speedBoost * 2.1));

      const isMobile = window.innerWidth < 1024;
      const scene = sampleScene(smoothProgress, overridePaletteRef.current);
      const rtl = langRef.current === 'ar';

      atmosphereRef.current?.update(
        scene,
        scrollY,
        smoothVelocity,
        pointerX,
        pointerY,
        rtl
      );
      flowersRef.current?.update(scene, pointerX, pointerY, timeSec);
      skyFxRef.current?.updatePalette(scene);
      butterflyRef.current?.update(
        scene,
        wingAngle,
        smoothVelocity,
        pointerX,
        pointerY,
        timeSec,
        isMobile,
        rtl
      );

      if (!prefersReduced) {
        const vh = window.innerHeight || 900;
        for (let i = 0; i < chapterTextRefs.current.length; i++) {
          const el = chapterTextRefs.current[i];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const distFromCenter = (rect.top + rect.height / 2 - vh / 2) / vh;
          const offsetY = Math.max(-40, Math.min(40, distFromCenter * 34));
          el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
        }
      }

      if (now - lastUiCommit > 36) {
        lastUiCommit = now;
        setTheme({
          activeIndex: scene.activeIndex,
          progress: scene.progress,
          textPrimary: scene.textPrimary,
          textSecondary: scene.textSecondary,
          textMuted: scene.textMuted,
          borderHairline: scene.borderHairline,
          accent: scene.accent,
          accentText: scene.accentText,
          headerBg: scene.headerBg,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip"
      onClick={handleCanvasClick}
    >
      {/* Multi-depth atmospheric sky, sunbeams, canopy vines, stars, botanical silhouettes & wing-shed dust */}
      <ParallaxAtmosphere ref={atmosphereRef} />

      {/* Super-detailed illustrated 2D peonies, orchids, veined leaves, buds & tendrils framing both sides */}
      <BotanicalSideFlowers ref={flowersRef} />

      {/* Delicate cursor-following sunlight glow on desktop */}
      <div
        ref={cursorGlowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 hidden h-[300px] w-[300px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform lg:block"
        style={{
          background: `radial-gradient(circle, ${theme.accent}24 0%, transparent 70%)`,
        }}
      />

      {/* Ambient drifting petals & click-to-bloom burst layer */}
      <InteractiveSkyFX ref={skyFxRef} />

      {/* Scroll-choreographed photorealistic 3D morphing butterfly */}
      <ButterflyStage ref={butterflyRef} onThumbsReady={handleThumbsReady} />

      {/* Slim 3-zone top navigation bar with Arabic/English toggle */}
      <TopBar
        lang={lang}
        onToggleLang={handleToggleLang}
        activeIndex={theme.activeIndex}
        progress={theme.progress}
        textPrimary={theme.textPrimary}
        textMuted={theme.textMuted}
        headerBg={theme.headerBg}
        borderHairline={theme.borderHairline}
        accent={theme.accent}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Minimal side chapter hairline rail */}
      <ChapterRail
        lang={lang}
        activeIndex={theme.activeIndex}
        textPrimary={theme.textPrimary}
        accent={theme.accent}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Foreground editorial scroll chapters */}
      <main className="relative z-30">
        {CHAPTERS.map((chapter, idx) => {
          const copy = copyMap[chapter.id];
          const isFirst = idx === 0;
          const isPrism = chapter.id === 'prism';
          const isLast = idx === CHAPTERS.length - 1;
          const isSecondarySide = chapter.align === 'right';

          return (
            <section
              key={chapter.id}
              id={chapter.id}
              className="relative flex min-h-[118vh] w-full items-end px-6 pt-28 pb-20 md:px-14 lg:min-h-[126vh] lg:items-center lg:py-32"
            >
              <div className="mx-auto flex w-full max-w-[1180px]">
                <div
                  ref={(el) => {
                    chapterTextRefs.current[idx] = el;
                  }}
                  className={`w-full max-w-[540px] will-change-transform ${
                    isSecondarySide ? 'lg:ms-auto' : 'lg:me-auto'
                  }`}
                >
                  {/* Unboxed chapter kicker metadata */}
                  <div
                    className="flex flex-wrap items-center gap-2 text-xs tracking-wide"
                    style={{ color: theme.textMuted }}
                  >
                    <span className="font-mono-tabular font-medium">
                      {chapter.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{copy.chapterTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{copy.speciesName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-display text-[15px] italic" dir="ltr">
                      {chapter.latinName}
                    </span>
                  </div>

                  {/* Display headline */}
                  {isFirst ? (
                    <h1
                      className={`font-display text-balance mt-4 font-medium ${
                        isRtl
                          ? 'text-[clamp(2.8rem,5.4vw,4.5rem)] leading-[1.18]'
                          : 'text-[clamp(2.8rem,5.8vw,4.75rem)] leading-[0.98] tracking-[-0.02em]'
                      }`}
                      style={{ color: theme.textPrimary }}
                    >
                      {copy.headline}
                    </h1>
                  ) : (
                    <h2
                      className={`font-display text-balance mt-4 font-medium ${
                        isRtl
                          ? 'text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.2]'
                          : 'text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02] tracking-[-0.015em]'
                      }`}
                      style={{ color: theme.textPrimary }}
                    >
                      {copy.headline}
                    </h2>
                  )}

                  {/* Primary editorial prose */}
                  <p
                    className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.75] md:text-[16.5px]"
                    style={{ color: theme.textSecondary }}
                  >
                    {copy.body}
                  </p>

                  {/* Micro-structure field detail */}
                  <p
                    className="mt-4 max-w-[50ch] text-sm leading-[1.7]"
                    style={{ color: theme.textMuted }}
                  >
                    {copy.detailNote}
                  </p>

                  {/* Expanded 4-column optical data strip */}
                  <dl
                    className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-5 sm:grid-cols-4"
                    style={{ borderColor: theme.borderHairline }}
                  >
                    <div>
                      <dt
                        className="text-[11px] tracking-wide"
                        style={{ color: theme.textMuted }}
                      >
                        {t.wavelengthLabel}
                      </dt>
                      <dd
                        className="font-mono-tabular mt-1 text-sm font-medium"
                        style={{ color: theme.textPrimary }}
                        dir="ltr"
                      >
                        {chapter.metrics.wavelength}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[11px] tracking-wide"
                        style={{ color: theme.textMuted }}
                      >
                        {t.wingbeatLabel}
                      </dt>
                      <dd
                        className="font-mono-tabular mt-1 text-sm font-medium"
                        style={{ color: theme.textPrimary }}
                        dir="ltr"
                      >
                        {chapter.metrics.wingbeat}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[11px] tracking-wide"
                        style={{ color: theme.textMuted }}
                      >
                        {t.elevationLabel}
                      </dt>
                      <dd
                        className="font-mono-tabular mt-1 text-sm font-medium"
                        style={{ color: theme.textPrimary }}
                        dir="ltr"
                      >
                        {chapter.metrics.elevation}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[11px] tracking-wide"
                        style={{ color: theme.textMuted }}
                      >
                        {t.wingspanLabel}
                      </dt>
                      <dd
                        className="font-mono-tabular mt-1 text-sm font-medium"
                        style={{ color: theme.textPrimary }}
                      >
                        {copy.wingspan}
                      </dd>
                    </div>
                  </dl>

                  {/* Unboxed ecological context line */}
                  <dl
                    className="mt-5 grid gap-3 border-t pt-4 text-xs sm:grid-cols-3"
                    style={{ borderColor: theme.borderHairline }}
                  >
                    <div>
                      <dt style={{ color: theme.textMuted }}>{t.habitatLabel}</dt>
                      <dd className="mt-1 font-medium" style={{ color: theme.textSecondary }}>
                        {copy.habitat}
                      </dd>
                    </div>
                    <div>
                      <dt style={{ color: theme.textMuted }}>{t.lightHourLabel}</dt>
                      <dd className="mt-1 font-medium" style={{ color: theme.textSecondary }}>
                        {copy.lightHour}
                      </dd>
                    </div>
                    <div>
                      <dt style={{ color: theme.textMuted }}>{t.flightLabel}</dt>
                      <dd className="mt-1 font-medium" style={{ color: theme.textSecondary }}>
                        {copy.flightBehavior}
                      </dd>
                    </div>
                  </dl>

                  {/* Structural optics note */}
                  <div
                    className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4 text-xs"
                    style={{
                      borderColor: theme.borderHairline,
                      color: theme.textMuted,
                    }}
                  >
                    <span>{t.colorMechanismLabel}:</span>
                    <span className="font-medium" style={{ color: theme.textPrimary }}>
                      {copy.colorMechanism}
                    </span>
                  </div>

                  {/* Interactive viewing-angle iridescence lab in Noon Prism */}
                  {isPrism && (
                    <ScaleDiagram
                      strings={t}
                      textPrimary={theme.textPrimary}
                      textMuted={theme.textMuted}
                      borderHairline={theme.borderHairline}
                      accent={theme.accent}
                      isRtl={isRtl}
                    />
                  )}

                  {/* Quiet poetic field pull note & sensory scent/key signature */}
                  <p
                    className="font-display mt-6 text-lg italic leading-snug"
                    style={{ color: theme.textSecondary }}
                  >
                    {copy.pullNote}
                  </p>
                  <p
                    className="mt-2 text-[11px] tracking-wide"
                    style={{ color: theme.textMuted }}
                  >
                    {copy.sensoryMood}
                  </p>

                  {/* Hero primary CTA + quiet ambient chime toggle + petal hint */}
                  {isFirst && (
                    <div className="mt-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => handleJumpToChapter(1)}
                          className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
                          style={{
                            backgroundColor: theme.accent,
                            color: theme.accentText,
                          }}
                        >
                          <span>{t.beginDescent}</span>
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={handleToggleSound}
                          className="inline-flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                          style={{
                            borderColor: theme.borderHairline,
                            color: theme.textPrimary,
                          }}
                          aria-pressed={soundOn}
                        >
                          {soundOn ? (
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {soundOn
                              ? isRtl
                                ? 'الموسيقى مفعّلة'
                                : 'Music On'
                              : isRtl
                              ? 'تشغيل الموسيقى'
                              : 'Play Music'}
                          </span>
                        </button>
                      </div>

                      <p
                        className="text-xs tracking-wide"
                        style={{ color: theme.textMuted }}
                      >
                        {isRtl
                          ? 'انقر في أي مساحة مفتوحة لنثر بتلات مضيئة'
                          : 'Click anywhere on open sky to scatter glowing petals'}
                      </p>
                    </div>
                  )}

                  {/* Micro scale density footnote on canopy */}
                  {chapter.id === 'canopy' && (
                    <p
                      className="mt-5 text-[11px] tracking-wide"
                      style={{ color: theme.textMuted }}
                    >
                      {t.wingScaleNote}
                    </p>
                  )}

                  {/* Interactive Live Specimen Selector in Dusk */}
                  {isLast && (
                    <div
                      className="mt-8 border-t pt-6"
                      style={{ borderColor: theme.borderHairline }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className="text-xs font-medium tracking-wide"
                          style={{ color: theme.textMuted }}
                        >
                          {t.previewPigment}
                        </span>
                        {selectedSpeciesId && (
                          <button
                            type="button"
                            onClick={() => handleSelectSpecies(null)}
                            className="text-xs underline underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
                            style={{ color: theme.textSecondary }}
                          >
                            {t.resetToScroll}
                          </button>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {CHAPTERS.map((spec) => {
                          const isSelected = selectedSpeciesId === spec.id;
                          const thumb = specimenThumbs[spec.id];
                          return (
                            <button
                              key={spec.id}
                              type="button"
                              onClick={() => handleSelectSpecies(spec)}
                              className="inline-flex h-11 items-center gap-2.5 rounded-full border px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
                              style={{
                                borderColor: isSelected
                                  ? spec.wingOuter
                                  : theme.borderHairline,
                                backgroundColor: isSelected
                                  ? `${spec.wingOuter}30`
                                  : 'rgba(255, 255, 255, 0.06)',
                                color: theme.textPrimary,
                              }}
                            >
                              {thumb ? (
                                <img
                                  src={thumb}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  className="h-5 w-7 object-contain shrink-0"
                                />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="h-3 w-3 rounded-full shrink-0"
                                  style={{
                                    background: `linear-gradient(135deg, ${spec.wingInner}, ${spec.wingOuter}, ${spec.wingMid})`,
                                  }}
                                />
                              )}
                              <span>{copyMap[spec.id]?.speciesName ?? spec.speciesName}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-8">
                        <button
                          type="button"
                          onClick={() => handleJumpToChapter(0)}
                          className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
                          style={{
                            backgroundColor: theme.accent,
                            color: theme.accentText,
                          }}
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          <span>{t.returnToDawn}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}

        {/* Detailed Five-Specimen Comparative Monograph Table with close-up inspector */}
        <section
          className="relative px-6 pt-8 pb-24 md:px-14"
          aria-labelledby="specimen-table-heading"
        >
          <div className="mx-auto max-w-[1180px]">
            <div
              className="border-t pt-12"
              style={{ borderColor: theme.borderHairline }}
            >
              <div className="max-w-xl">
                <h2
                  id="specimen-table-heading"
                  className="font-display text-3xl font-medium md:text-4xl"
                  style={{ color: theme.textPrimary }}
                >
                  {t.tableHeading}
                </h2>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  {t.tableSubheading}
                </p>
              </div>

              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[660px] border-collapse text-start">
                  <thead>
                    <tr
                      className="border-b text-xs font-medium"
                      style={{
                        borderColor: theme.borderHairline,
                        color: theme.textMuted,
                      }}
                    >
                      <th className="py-3 pe-4 text-start font-medium">{t.colSpecies}</th>
                      <th className="py-3 px-4 text-start font-medium">{t.colWavelength}</th>
                      <th className="py-3 px-4 text-start font-medium">{t.colWingspan}</th>
                      <th className="py-3 px-4 text-start font-medium">{t.colHabitat}</th>
                      <th className="py-3 ps-4 text-end font-medium">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CHAPTERS.map((spec) => {
                      const sc = copyMap[spec.id];
                      const active = selectedSpeciesId === spec.id;
                      const thumb = specimenThumbs[spec.id];
                      return (
                        <tr
                          key={spec.id}
                          className="border-b transition-colors"
                          style={{
                            borderColor: theme.borderHairline,
                            backgroundColor: active
                              ? 'rgba(255, 255, 255, 0.08)'
                              : 'transparent',
                          }}
                        >
                          <td className="py-4 pe-4">
                            <button
                              type="button"
                              onClick={() => handleOpenInspector(spec)}
                              className="flex items-center gap-3.5 text-start transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                              {thumb ? (
                                <img
                                  src={thumb}
                                  alt={sc.speciesName}
                                  referrerPolicy="no-referrer"
                                  className="h-9 w-12 object-contain shrink-0"
                                />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 rounded-full shrink-0"
                                  style={{
                                    background: `linear-gradient(135deg, ${spec.wingInner}, ${spec.wingOuter}, ${spec.wingMid})`,
                                  }}
                                />
                              )}
                              <div>
                                <div
                                  className="text-sm font-medium"
                                  style={{ color: theme.textPrimary }}
                                >
                                  {sc.speciesName}
                                </div>
                                <div
                                  className="font-display text-xs italic"
                                  style={{ color: theme.textMuted }}
                                  dir="ltr"
                                >
                                  {spec.latinName}
                                </div>
                              </div>
                            </button>
                          </td>
                          <td
                            className="font-mono-tabular py-4 px-4 text-xs"
                            style={{ color: theme.textSecondary }}
                            dir="ltr"
                          >
                            {spec.metrics.wavelength}
                          </td>
                          <td
                            className="font-mono-tabular py-4 px-4 text-xs"
                            style={{ color: theme.textSecondary }}
                          >
                            {sc.wingspan}
                          </td>
                          <td
                            className="py-4 px-4 text-xs"
                            style={{ color: theme.textSecondary }}
                          >
                            {sc.habitat}
                          </td>
                          <td className="py-4 ps-4 text-end">
                            <div className="inline-flex items-center gap-4">
                              <button
                                type="button"
                                onClick={() => handleOpenInspector(spec)}
                                className="text-xs underline underline-offset-4 whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
                                style={{ color: theme.textMuted }}
                              >
                                {isRtl ? 'فحص' : 'Inspect'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectSpecies(active ? null : spec)}
                                className="border-b pb-0.5 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
                                style={{
                                  color: active ? theme.accent : theme.textPrimary,
                                  borderColor: active ? theme.accent : theme.borderHairline,
                                }}
                              >
                                {active ? t.activeAction : t.previewAction}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet minimal footer */}
      <footer
        className="relative z-30 border-t px-6 py-8 md:px-14"
        style={{ borderColor: theme.borderHairline }}
      >
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-xs" style={{ color: theme.textMuted }}>
            <span className="font-display text-lg font-medium" style={{ color: theme.textPrimary }}>
              {t.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footerSubtitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs" style={{ color: theme.textMuted }}>
            {CHAPTERS.map((chapter, index) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleJumpToChapter(index)}
                className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: theme.textMuted }}
              >
                {copyMap[chapter.id]?.navLabel ?? chapter.navLabel}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Compact floating ambient music bar syncing chords with scroll chapters */}
      <MusicPlayer
        lang={lang}
        activeIndex={theme.activeIndex}
        musicOn={soundOn}
        volume={volume}
        onToggleMusic={handleToggleSound}
        onVolumeChange={handleVolumeChange}
        textPrimary={theme.textPrimary}
        textMuted={theme.textMuted}
        headerBg={theme.headerBg}
        borderHairline={theme.borderHairline}
        accent={theme.accent}
      />

      {/* Museum-grade close-up specimen sheet modal */}
      <SpecimenModal
        specimen={inspectedSpecimen}
        thumbUrl={inspectedSpecimen ? specimenThumbs[inspectedSpecimen.id] : undefined}
        lang={lang}
        onClose={() => setInspectedSpecimen(null)}
        onSelectSpecimen={setInspectedSpecimen}
        onApplyToStage={handleSelectSpecies}
      />
    </div>
  );
}
