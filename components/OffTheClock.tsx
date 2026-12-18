'use client';

import { useEffect, useRef, useState } from 'react';
import us from '@/styles/universe-shift.module.css';
import eu from '@/styles/experimental-universe.module.css';
import { offTheClock, type Film } from '@/lib/content';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { useLightbox } from './Lightbox';

/* Deadlock-inspired magazine cut-out (knocked-out ransom note) lettering */
const RANSOM_PRESETS = [
  { font: "'Bebas Neue', Impact, sans-serif", weight: 400, italic: false, size: 70, rot: -3.2, dy: -2, poly: '2,4 97,1 99,97 1,99', y: 74 },
  { font: "Georgia, 'Times New Roman', serif", weight: 900, italic: false, size: 58, rot: 2.1, dy: 2, poly: '1,2 98,5 96,98 3,96', y: 69 },
  { font: "'Syne', sans-serif", weight: 700, italic: false, size: 54, rot: -2.4, dy: -1, poly: '4,1 99,3 95,99 0,95', y: 68 },
  { font: "'Cinzel', Georgia, serif", weight: 700, italic: false, size: 56, rot: 3.1, dy: 2, poly: '0,5 96,0 99,96 3,99', y: 69 },
  { font: "'Figtree Variable', 'Helvetica Neue', sans-serif", weight: 900, italic: true, size: 58, rot: -3.8, dy: -2, poly: '3,2 99,4 96,99 1,96', y: 70 },
  { font: "'Bebas Neue', Impact, sans-serif", weight: 400, italic: false, size: 72, rot: 1.9, dy: 1, poly: '1,3 97,0 98,97 4,99', y: 75 },
  { font: "Georgia, 'Times New Roman', serif", weight: 900, italic: true, size: 57, rot: -1.8, dy: 2, poly: '4,3 98,1 97,98 0,97', y: 69 },
  { font: "'Syne', sans-serif", weight: 700, italic: false, size: 56, rot: 2.8, dy: -2, poly: '2,0 99,4 96,97 2,99', y: 69 },
];

function RansomTitle({ text, idPrefix }: { text: string; idPrefix: string }) {
  const words = text.toUpperCase().split(/\s+/);
  let charIndex = 0;

  return (
    <>
      <span className={eu.srOnly}>{text}</span>
      <span className={eu.ransomTitle} aria-hidden="true">
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className={eu.ransomWord}>
            {word.split('').map((ch) => {
              const idx = charIndex++;
              const p = RANSOM_PRESETS[idx % RANSOM_PRESETS.length];
              const isNarrow = ch === 'I' || ch === 'J' || ch === '1';
              const isWide = ch === 'W' || ch === 'M';
              const vbW = isNarrow ? 58 : isWide ? 94 : 76;
              const maskId = `ransom-${idPrefix}-${idx}`;
              const scaledPoly = p.poly
                .split(' ')
                .map((pt) => {
                  const [px, py] = pt.split(',').map(Number);
                  return `${((px / 100) * vbW).toFixed(1)},${((py / 100) * 92).toFixed(1)}`;
                })
                .join(' ');

              return (
                <svg
                  key={maskId}
                  className={eu.ransomTile}
                  viewBox={`0 0 ${vbW} 92`}
                  style={{
                    width: `${(vbW / 92).toFixed(3)}em`,
                    transform: `rotate(${p.rot}deg) translateY(${p.dy}px)`,
                  }}
                >
                  <defs>
                    <mask id={maskId}>
                      <polygon points={scaledPoly} fill="#ffffff" />
                      <text
                        x={vbW / 2}
                        y={p.y}
                        textAnchor="middle"
                        fill="#000000"
                        fontFamily={p.font}
                        fontWeight={p.weight}
                        fontStyle={p.italic ? 'italic' : 'normal'}
                        fontSize={p.size}
                      >
                        {ch}
                      </text>
                    </mask>
                  </defs>
                  <rect width={vbW} height="92" fill="currentColor" mask={`url(#${maskId})`} />
                </svg>
              );
            })}
          </span>
        ))}
      </span>
    </>
  );
}

export default function OffTheClock() {
  const cardRunwayRef = useRef<HTMLDivElement>(null);
  const filmsRef = useRef<HTMLElement>(null);
  const [stagePaint, setStagePaint] = useState<'waiting' | 'ready'>('waiting');
  const [activeFilm, setActiveFilm] = useState(0);
  const [coverInteractive, setCoverInteractive] = useState(false);
  const { open } = useLightbox();

  /* Part A: Card-flip runway from Light Table into OFF THE CLOCK cover */
  useEffect(() => {
    if (prefersReducedMotion()) {
      setCoverInteractive(true);
      return;
    }
    const runway = cardRunwayRef.current!;
    const voidEl = runway.querySelector('[data-shift-void]') as HTMLElement;
    const toFace = runway.querySelector('[data-shift-face=to]') as HTMLElement;
    const titleInner = runway.querySelector('[data-otc-title]') as HTMLElement | null;
    const descGroup = runway.querySelector('[data-otc-desc]') as HTMLElement | null;
    const mediaBox = runway.querySelector('[data-otc-media]') as HTMLElement | null;
    const html = document.documentElement;

    const ctx = gsap.context(() => {
      gsap.set(voidEl, { autoAlpha: 0 });
      gsap.set(toFace, {
        transformPerspective: 1400,
        transformOrigin: '50% 50%',
        autoAlpha: 0,
        rotationY: 180,
        rotationZ: 5,
        scale: 0.48,
        borderRadius: 26,
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'personal-card',
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.05,
          onUpdate: (self) => {
            const flipped = self.progress > 0.56;
            setCoverInteractive(flipped);
            runway.dataset.shiftBackdrop = String(self.progress > 0.22);
          },
        },
      });

      // Keep top portion transparent so #shorts remains completely visible & clickable
      tl.to(voidEl, { autoAlpha: 1, duration: 0.16, ease: 'power2.inOut' }, 0.24);
      tl.call(() => (html.dataset.shiftImmersive = 'false'), [], 0.26);
      tl.call(() => (html.dataset.shiftImmersive = 'true'), [], 0.28);
      tl.set(toFace, { autoAlpha: 1 }, 0.32);
      tl.to(toFace, { rotationY: 0, rotationZ: 0, duration: 0.22, ease: 'power2.out' }, 0.32);
      tl.to(toFace, { scale: 1, borderRadius: 0, duration: 0.18, ease: 'sine.inOut' }, 0.44);
      tl.call(() => (html.dataset.shiftImmersive = 'false'), [], 0.62);

      if (titleInner) {
        tl.fromTo(titleInner, { yPercent: 105 }, { yPercent: 0, duration: 0.14, ease: 'power3.out' }, 0.48);
      }
      if (mediaBox) {
        tl.fromTo(mediaBox, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.46);
      }
      if (descGroup) {
        tl.fromTo(descGroup, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.54);
      }
      tl.set({}, {}, 1);
    }, runway);

    return () => {
      ctx.revert();
      html.dataset.shiftImmersive = 'false';
    };
  }, []);

  /* Part B: Pinned experimental chapters (WallStack / Highway Rush / Duplicate Finder Pro)
     Matches suho.studio's buttery-smooth scrubbed transitions across all 3 chapters:
     - Smooth ground + glow scale-in + layout glide on entry (no harsh sudden snap)
     - Clean exit-to-paper dissolve beat between chapters
     - Dissolve + blur(14px -> 0) + glow scale(1.3 -> 1) into Chapter 2
     - Soft bottom-to-top --film-wipe gradient mask reveal into Chapter 3
     - Clean fade back to gallery paper (#ebebeb) before Experience */
  useEffect(() => {
    if (prefersReducedMotion()) {
      setStagePaint('ready');
      return;
    }
    const root = filmsRef.current!;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-film-chapter]'));
    const html = document.documentElement;

    const ctx = gsap.context(() => {
      const els = chapters.map((el) => ({
        el,
        ground: el.querySelector<HTMLElement>('[data-film-ground]')!,
        glow: el.querySelector<HTMLElement>('[data-film-glow]')!,
        layout: el.querySelector<HTMLElement>('[data-film-layout]')!,
      }));

      // Initialize all chapters hidden cleanly before scroll enters stage
      els.forEach(({ el, ground, glow, layout }, i) => {
        el.style.pointerEvents = 'none';
        gsap.set([ground, glow, layout], { autoAlpha: 0 });
        if (offTheClock.films[i].cut === 'wipe') {
          ground.style.setProperty('--film-wipe', '0');
        }
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'personal-films',
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            if (p <= 0.005) {
              setStagePaint('waiting');
              html.style.removeProperty('--personal-nav-color');
            } else {
              setStagePaint('ready');
              if (p < 0.32) {
                setActiveFilm(0);
                html.style.setProperty('--personal-nav-color', offTheClock.films[0].theme.accent);
              } else if (p < 0.65) {
                setActiveFilm(1);
                html.style.setProperty('--personal-nav-color', offTheClock.films[1].theme.accent);
              } else if (p < 0.94) {
                setActiveFilm(2);
                html.style.setProperty('--personal-nav-color', offTheClock.films[2].theme.accent);
              } else {
                html.style.removeProperty('--personal-nav-color');
              }
            }

            // Keep pointer events enabled strictly on the currently visible chapter
            els.forEach(({ el, layout }) => {
              const alpha = Number(gsap.getProperty(layout, 'opacity') || 0);
              el.style.pointerEvents = alpha > 0.35 ? 'auto' : 'none';
            });
          },
          onLeave: () => html.style.removeProperty('--personal-nav-color'),
          onLeaveBack: () => {
            setStagePaint('waiting');
            html.style.removeProperty('--personal-nav-color');
          },
        },
      });

      // ---- Chapter 0 (WallStack): smooth ground + glow scale(1.4->1) + layout rise(6%->0) ----
      const c0 = els[0];
      if (c0) {
        tl.fromTo(c0.ground, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06, ease: 'power2.out' }, 0.01);
        tl.fromTo(
          c0.glow,
          { autoAlpha: 0, scale: 1.4 },
          { autoAlpha: 0.55, scale: 1, duration: 0.09, ease: 'power2.out' },
          0.015
        );
        tl.fromTo(
          c0.layout,
          { autoAlpha: 0, yPercent: 6 },
          { autoAlpha: 1, yPercent: 0, duration: 0.08, ease: 'power2.out' },
          0.025
        );
        // Exit Chapter 0 smoothly: layout exits first, then ground & glow dissolve to paper
        tl.to(c0.layout, { autoAlpha: 0, yPercent: -3, duration: 0.05, ease: 'power2.in' }, 0.25);
        tl.to([c0.ground, c0.glow], { autoAlpha: 0, duration: 0.055, ease: 'power2.inOut' }, 0.27);
      }

      // ---- Chapter 1 (Highway Rush, dissolve): glow leads scale(1.3->1), ground fades, layout blur(14px->0) + rise(4%->0) ----
      const c1 = els[1];
      if (c1) {
        tl.fromTo(
          c1.glow,
          { autoAlpha: 0, scale: 1.3 },
          { autoAlpha: 0.55, scale: 1, duration: 0.09, ease: 'power2.out' },
          0.325
        );
        tl.fromTo(c1.ground, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08, ease: 'power2.inOut' }, 0.34);
        tl.fromTo(
          c1.layout,
          { autoAlpha: 0, yPercent: 4, filter: 'blur(14px)' },
          { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: 0.09, ease: 'power2.out' },
          0.35
        );
        // Exit Chapter 1 smoothly
        tl.to(c1.layout, { autoAlpha: 0, yPercent: -3, duration: 0.05, ease: 'power2.in' }, 0.58);
        tl.to([c1.ground, c1.glow], { autoAlpha: 0, duration: 0.055, ease: 'power2.inOut' }, 0.60);
      }

      // ---- Chapter 2 (Duplicate Finder Pro, wipe): soft bottom-to-top --film-wipe mask + glow fade + layout rise(3%->0) ----
      const c2 = els[2];
      if (c2) {
        const wipeProxy = { v: 0 };
        tl.set(c2.ground, { autoAlpha: 1 }, 0.655);
        tl.to(
          wipeProxy,
          {
            v: 1,
            duration: 0.1,
            ease: 'power2.inOut',
            onUpdate: () => c2.ground.style.setProperty('--film-wipe', wipeProxy.v.toFixed(4)),
          },
          0.655
        );
        tl.fromTo(c2.glow, { autoAlpha: 0 }, { autoAlpha: 0.55, duration: 0.09, ease: 'power2.out' }, 0.675);
        tl.fromTo(
          c2.layout,
          { autoAlpha: 0, yPercent: 3 },
          { autoAlpha: 1, yPercent: 0, duration: 0.085, ease: 'power2.out' },
          0.685
        );
        // Exit Chapter 2 smoothly back onto gallery paper (#ebebeb) before Experience
        tl.to(c2.layout, { autoAlpha: 0, yPercent: -3, duration: 0.05, ease: 'power2.in' }, 0.90);
        tl.to([c2.ground, c2.glow], { autoAlpha: 0, duration: 0.055, ease: 'power2.inOut' }, 0.92);
      }

      // Pin timeline total duration cleanly to 1.0
      tl.set({}, {}, 1);
    }, root);

    return () => {
      ctx.revert();
      html.style.removeProperty('--personal-nav-color');
    };
  }, []);

  const openFilm = (film: Film, origin: HTMLElement) => {
    open({
      items: [{ src: film.media, alt: film.title, label: film.title, href: film.href }],
      origin,
      caption: film.title,
      context: film.kicker,
      href: film.href,
      viewCursorRedirect: true,
      studioStage: film.id === 'aston-martin-3d',
    });
  };

  return (
    <>
      {/* Part A: 3D Card-flip runway into OFF THE CLOCK cover */}
      <div
        id="personal-edits"
        ref={cardRunwayRef}
        className={us.runway}
        data-universe-shift="card"
        data-shift-gesture="card"
        data-nav-section="personal"
      >
        <div className={us.viewport}>
          <div className={us.void} data-shift-void="true" aria-hidden="true" />
          <div
            className={us.face}
            data-shift-face="to"
            data-nav-tone="light"
            style={{ pointerEvents: coverInteractive ? 'auto' : 'none' }}
          >
            <section className={eu.cover} aria-label={offTheClock.title} data-scene="off-the-clock-cover">
              <div className={eu.coverMedia} data-otc-media="true" aria-hidden="true">
                <img src={offTheClock.cover} alt="" className={eu.coverImage} loading="lazy" decoding="async" />
                <span className={eu.coverChromatic} />
              </div>
              <h2 className={eu.coverTitle}>
                <span className={eu.coverLine}>
                  <span className={eu.coverLineInner} data-otc-title="true" data-text={offTheClock.title.toUpperCase()}>
                    {offTheClock.title.toUpperCase()}
                  </span>
                </span>
              </h2>
              <div className={eu.coverDescriptionGroup}>
                <p className={eu.coverDescription}>
                  <span className={eu.coverDescriptionText} data-otc-desc="true" data-text={offTheClock.description}>
                    {offTheClock.description}
                  </span>
                </p>
                <span className={eu.coverDescriptionEmoji} aria-hidden="true">
                  {offTheClock.emoji}
                </span>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Part B: Pinned experimental chapters */}
      <section
        id="personal-films"
        ref={filmsRef}
        className={eu.films}
        data-stage="pinned"
        data-stage-paint={stagePaint}
        data-film-fonts="ready"
        data-nav-tone="dark"
        data-scene="personal-films"
        aria-label="Personal projects"
        style={{ ['--film-scroll-screens' as string]: '4.82' }}
      >
        <div className={eu.stage}>
          <ol className={eu.chapters}>
            {offTheClock.films.map((film, i) => (
              <li
                key={film.id}
                className={eu.chapter}
                data-film-chapter={film.id}
                data-cut={film.cut}
                style={{
                  ['--film-paper' as string]: film.theme.paper,
                  ['--film-ink' as string]: film.theme.ink,
                  ['--film-accent' as string]: film.theme.accent,
                  ['--film-glow' as string]: film.theme.glow,
                  ['--film-font' as string]: film.theme.font,
                  ['--film-title-case' as string]: film.theme.titleCase,
                  ['--film-title-tracking' as string]: film.theme.tracking,
                  ['--film-title-scale' as string]: String(film.theme.scale),
                  ['--film-frame-ratio' as string]: film.ratio,
                }}
              >
                <div className={eu.chapterInner}>
                  <div className={eu.chapterGround} data-film-ground="true" aria-hidden="true" />
                  <div className={eu.chapterGlow} data-film-glow="true" aria-hidden="true" />
                  <div className={eu.chapterLayout} data-film-layout="true">
                    <div className={eu.chapterHead}>
                      <h3 className={eu.chapterTitle} data-title-style={film.titleStyle}>
                        {film.titleImage ? (
                          <>
                            <span className={eu.srOnly}>{film.title}</span>
                            <img src={film.titleImage} alt="" aria-hidden="true" className={eu.titleImage} decoding="async" />
                          </>
                        ) : film.titleStyle === 'ransom' ? (
                          <RansomTitle text={film.title} idPrefix={film.id} />
                        ) : (
                          film.title
                        )}
                      </h3>
                      <p className={eu.chapterKicker}>{film.kicker}</p>
                    </div>
                    <button
                      type="button"
                      className={eu.chapterFrame}
                      data-active={activeFilm === i}
                      data-view-cursor="true"
                      style={{ aspectRatio: film.ratio }}
                      aria-label={`Inspect ${film.title}`}
                      onClick={(e) => openFilm(film, e.currentTarget)}
                    >
                      <img src={film.media} alt={film.title} className={eu.chapterVideo} loading="lazy" decoding="async" />
                      <span className={eu.chapterPlay} aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
