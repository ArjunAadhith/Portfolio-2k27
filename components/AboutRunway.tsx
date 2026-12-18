'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import us from '@/styles/universe-shift.module.css';
import ar from '@/styles/about-reel.module.css';
import so from '@/styles/statement-outro.module.css';
import pt from '@/styles/professional-threshold.module.css';
import sw from '@/styles/selected-works.module.css';
import { gsap, ScrollTrigger, createWriteTextTween, splitChars, WRITE_TEXT_SCROLL_SCREENS_PER_UNIT, prefersReducedMotion } from '@/lib/motion';
import { about, frontendProjects, onTheClock } from '@/lib/content';
import Showreel from './Showreel';
import { useLightbox } from './Lightbox';
import { usePageTransition } from './PageTransition';

const SHORT_TRAIL = [
  { src: '/media/ill/i5.webp', w: 'clamp(5.5rem, 7.5vw, 7.2rem)' },
  { src: '/media/ill/i9.webp', w: 'clamp(6rem, 8.5vw, 8rem)' },
  { src: '/media/ill/i11.webp', w: 'clamp(5rem, 7vw, 6.7rem)' },
];
const WIDE_TRAIL = [
  { src: '/media/ui/1.webp', w: 'clamp(10rem, 15vw, 14.5rem)' },
  { src: '/media/ui/7.webp', w: 'clamp(11rem, 17vw, 16rem)' },
  { src: '/media/ui/3.webp', w: 'clamp(9rem, 14vw, 13rem)' },
];

function Words({ text }: { text: string }) {
  const list = text.split(' ');
  return (
    <>
      {list.map((w, i) => (
        <span key={i}>
          <span className={ar.word} aria-hidden="true">
            <span className={ar.wordInner} data-reveal="word">
              {w}
            </span>
          </span>
          {i < list.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

function ChipButton({
  label,
  src,
  objectPosition,
  feature,
  onOpen,
}: {
  label: string;
  src: string;
  objectPosition?: string;
  feature?: boolean;
  onOpen: (el: HTMLElement) => void;
}) {
  return (
    <button
      type="button"
      className={`${ar.chip} ${feature ? ar.chipFeature : ''}`}
      data-hidden="false"
      aria-label={`Open ${label}`}
      onClick={(e) => {
        e.stopPropagation();
        onOpen(e.currentTarget);
      }}
    >
      <span className={ar.chipMedia} aria-hidden="true">
        <img src={src} alt="" loading="lazy" style={{ objectPosition: objectPosition || '50% 50%' }} />
        <span className={ar.chipPlay}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M10 4H4v6h2V6h4V4Zm10 0h-6v2h4v4h2V4ZM6 14H4v6h6v-2H6v-4Zm14 0h-2v4h-4v2h6v-6Z" />
          </svg>
        </span>
      </span>
      <span className={ar.chipLabel} aria-hidden="true">
        {label}
      </span>
    </button>
  );
}

function Outro({ tone, duplicate, media }: { tone: 'light' | 'dark'; duplicate?: boolean; media?: React.ReactNode }) {
  const Title = duplicate ? 'p' : 'h2';
  return (
    <section className={so.outro} aria-label={duplicate ? undefined : onTheClock.title} aria-hidden={duplicate || undefined} data-outro-tone={tone} data-scene={duplicate ? undefined : 'on-the-clock'}>
      {media && <div className={so.outroMedia}>{media}</div>}
      <div className={so.outroLayout} data-outro-content={duplicate ? 'duplicate' : 'base'} data-threshold-copy={duplicate || undefined}>
        <Title className={so.outroTitle}>{onTheClock.title}</Title>
        <p className={so.outroHandoff} data-outro-handoff="true">
          {onTheClock.handoff}
        </p>
      </div>
    </section>
  );
}

export default function AboutRunway() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const [threshold, setThreshold] = useState<'idle' | 'opening' | 'active' | 'closing' | 'complete'>('idle');
  const [mediaActive, setMediaActive] = useState(false);
  const { open } = useLightbox();
  const { transitionTo } = usePageTransition();

  /* About word + chip reveal */
  useEffect(() => {
    const section = reelRef.current!;
    const ctx = gsap.context(() => {
      const words = section.querySelectorAll('[data-reveal=word]');
      const chips = section.querySelectorAll('[data-reveal=chip]');
      const cta = section.querySelector('[data-reveal=cta]');
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: section, start: 'top 86%', end: 'top 24%', scrub: 0.65 } });
      tl.fromTo(words, { yPercent: 114 }, { yPercent: 0, duration: 0.56, stagger: 0.032 }, 0);
      tl.fromTo(chips, { autoAlpha: 0, scale: 0.82, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.54, ease: 'power3.out', stagger: 0.07 }, 0.16);
      if (cta) tl.fromTo(cta, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.44, ease: 'power3.out' }, 0.48);
    }, section);
    return () => ctx.revert();
  }, []);

  /* Universe shift — panel gesture */
  useEffect(() => {
    const runway = runwayRef.current!;
    if (prefersReducedMotion()) return;
    const q = (sel: string) => runway.querySelector(sel) as HTMLElement;
    const enter = q('[data-shift-face=enter]');
    const from = q('[data-shift-face=from]');
    const to = q('[data-shift-face=to]');
    const voidEl = q('[data-shift-void]');
    const thr = q('[data-work-threshold]');
    const white = q('[data-threshold-white]');
    const copies = runway.querySelectorAll('[data-threshold-copy]');
    const title = q('[data-cover-title]');
    const media = q('[data-cover-media]');
    const R = 1.38;
    const shadow = '0rem 3.5rem 7rem rgba(2,2,6,.62)';
    const noShadow = '0rem 0rem 0rem rgba(2,2,6,0)';
    const html = document.documentElement;
    const portrait = () => window.matchMedia('(max-width: 46rem) and (orientation: portrait)').matches;
    const diag = () => {
      if (!portrait()) return 'polygon(0% 100%, 16% 86%, 34% 69%, 55% 49%, 76% 28%, 100% 0%, 100% 100%, 0% 100%)';
      const r = Math.min(100, (window.innerWidth / window.innerHeight) * Math.tan((40 * Math.PI) / 180) * 100);
      const pts = [0, 16, 34, 55, 76, 100].map((x) => `${x}% ${100 - (x * r) / 100}%`);
      return `polygon(${pts.join(', ')}, 100% 100%, 0% 100%)`;
    };
    const ctx = gsap.context(() => {
      const split = splitChars(title);
      gsap.set([enter, from, to], { transformPerspective: 1400, transformOrigin: '50% 50%' });
      gsap.set(from, { autoAlpha: 0, rotationY: -90, rotationZ: -7, scale: 0.46, borderRadius: 26, boxShadow: shadow });
      gsap.set(to, { autoAlpha: 0 });
      gsap.set(thr, { autoAlpha: 0 });
      gsap.set(media, { autoAlpha: 0, y: 30 });
      const total = R + 2.2;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'universe-panel',
          trigger: runway,
          start: 'top top',
          end: () => `+=${Math.round(total * WRITE_TEXT_SCROLL_SCREENS_PER_UNIT * 100)}%`,
          scrub: portrait() ? 1.32 : 1.05,
          invalidateOnRefresh: true,
          onToggle: (self) => (runway.dataset.shiftBackdrop = String(self.isActive)),
        },
      });
      // Brief full-scale reading settle beat (0..0.14) before About turns away into the 3D card
      const hold = 0.14;
      tl.fromTo(enter, { scale: 1, borderRadius: 0 }, { scale: 0.46, borderRadius: 26, duration: 0.46, ease: 'sine.inOut' }, hold);
      tl.fromTo(enter, { boxShadow: noShadow }, { boxShadow: shadow, duration: 0.46 }, hold);
      tl.fromTo(enter, { rotationZ: 0 }, { rotationZ: -7, duration: 0.32, ease: 'sine.inOut' }, hold + 0.11);
      tl.to(enter, { rotationZ: 0, duration: 0.28, ease: 'sine.inOut' }, hold + 0.42);
      tl.fromTo(enter, { rotationY: 0 }, { rotationY: 90, duration: 0.3, ease: 'power2.in' }, hold + 0.25);
      tl.set(enter, { autoAlpha: 0 }, hold + 0.55);
      // void
      tl.fromTo(voidEl, { autoAlpha: 0.25, scale: 1.22 }, { autoAlpha: 1, scale: 1, duration: 0.56, ease: 'power2.out' }, hold);
      // from face (On the clock) turns in
      tl.to(from, { rotationZ: 0, duration: 0.28, ease: 'sine.inOut' }, hold + 0.42);
      tl.set(from, { autoAlpha: 1 }, hold + 0.55);
      tl.to(from, { rotationY: 0, duration: 0.3, ease: 'power2.out' }, hold + 0.55);
      tl.to(from, { scale: 1, borderRadius: 0, boxShadow: noShadow, duration: 0.3, ease: 'sine.inOut' }, hold + 0.62);
      // immersive flag hides the nav during the turn
      tl.call(() => (html.dataset.shiftImmersive = 'false'), [], hold + 0.02);
      tl.call(() => (html.dataset.shiftImmersive = 'true'), [], hold + 0.03);
      tl.call(() => (html.dataset.shiftImmersive = 'true'), [], hold + 0.91);
      tl.call(() => (html.dataset.shiftImmersive = 'false'), [], hold + 0.92);
      // threshold wipe
      tl.call(() => setThreshold('idle'), [], R + 0.01);
      tl.set(thr, { autoAlpha: 1 }, R + 0.02);
      tl.call(() => setThreshold('opening'), [], R + 0.021);
      tl.fromTo(white, { clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%)' }, { clipPath: diag, duration: 0.5, ease: 'sine.in' }, R + 0.04);
      tl.call(() => setThreshold('opening'), [], R + 0.51);
      tl.call(() => setThreshold('active'), [], R + 0.52);
      tl.to(white, { clipPath: 'polygon(0% 0%, 16% 0%, 34% 0%, 55% 0%, 76% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.5, ease: 'sine.out' }, R + 0.54);
      tl.call(() => setThreshold('active'), [], R + 0.81);
      tl.call(() => setThreshold('closing'), [], R + 0.82);
      tl.set(to, { autoAlpha: 1 }, R + 0.98);
      tl.to(copies, { autoAlpha: 0, duration: 0.14, ease: 'power2.out' }, R + 1.0);
      tl.to(thr, { autoAlpha: 0, duration: 0.18, ease: 'power1.out' }, R + 1.14);
      tl.set(from, { autoAlpha: 0 }, R + 1.3);
      // cover title writes in, then the reel rises
      tl.add(createWriteTextTween(split.chars), R + 1.2);
      tl.fromTo(
        media,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
          onUpdate() {
            setMediaActive(this.progress() > 0);
          },
        },
        R + 1.84
      );
      tl.call(() => setThreshold('complete'), [], R + 1.8);
      tl.set({}, {}, total);
    }, runway);
    return () => {
      ctx.revert();
      html.dataset.shiftImmersive = 'false';
    };
  }, []);

  /* cursor trail inside the threshold */
  useEffect(() => {
    if (threshold !== 'active') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || prefersReducedMotion()) return;
    const runway = runwayRef.current!;
    const shorts = Array.from(runway.querySelectorAll<HTMLElement>('[data-trail-kind=short]'));
    const wides = Array.from(runway.querySelectorAll<HTMLElement>('[data-trail-kind=landscape]'));
    let lastX = -999;
    let lastY = -999;
    const lerp = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ptr = { ...lerp };
    let si = 0;
    let wi = 0;
    let z = 10;
    const visible: HTMLElement[] = [];
    const tick = () => {
      lerp.x += (ptr.x - lerp.x) * 0.1;
      lerp.y += (ptr.y - lerp.y) * 0.1;
    };
    gsap.ticker.add(tick);
    const onMove = (e: PointerEvent) => {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 118) return;
      lastX = e.clientX;
      lastY = e.clientY;
      const wide = e.clientX / window.innerWidth + e.clientY / window.innerHeight >= 1;
      const pool = wide ? wides : shorts;
      const item = pool[(wide ? wi++ : si++) % pool.length];
      if (visible.length >= 2) {
        const old = visible.shift()!;
        gsap.to(old, { autoAlpha: 0, scale: 0.92, duration: 0.18, overwrite: true });
      }
      visible.push(item);
      gsap.killTweensOf(item);
      gsap.set(item, { autoAlpha: 1, rotation: gsap.utils.random(-4, 4), scale: 0.96, x: lerp.x, y: lerp.y, xPercent: -50, yPercent: -50, zIndex: ++z });
      gsap.to(item, { x: e.clientX, y: e.clientY, scale: 1, duration: 0.78, ease: 'expo.out' });
      gsap.to(item, { autoAlpha: 0, duration: 0.66, ease: 'power1.out', delay: 1.48 });
      gsap.to(item, { scale: 0.9, duration: 0.66, ease: 'power2.out', delay: 1.48 });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.ticker.remove(tick);
      [...shorts, ...wides].forEach((el) => gsap.to(el, { autoAlpha: 0, duration: 0.2 }));
    };
  }, [threshold]);

  const openFeature = (el: HTMLElement) =>
    open({
      items: [{ src: about.feature.src, alt: 'Arjun Aadhith — Creative Designer', href: '/about' }],
      origin: el,
      caption: 'Arjun Aadhith',
      context: 'Creative Designer',
      href: '/about',
      viewCursorRedirect: true,
    });

  const openChip = (chip: { label: string; src: string; context?: string }) => (el: HTMLElement) =>
    open({
      items: [{ src: chip.src, alt: chip.label }],
      origin: el,
      caption: chip.label,
      context: chip.context,
    });

  return (
    <div id="about" ref={runwayRef} className={us.runway} data-universe-shift="panel" data-shift-gesture="panel" data-nav-section="about" data-shift-enter="true" data-threshold-state={threshold}>
      <div className={us.viewport}>
        <div className={us.void} data-shift-void="true" aria-hidden="true">
          <span
            style={{
              position: 'absolute',
              inset: '-20%',
              background: 'radial-gradient(circle at 50% 45%, #0b1030 0%, #000 60%)',
              opacity: 0.9,
            }}
          />
        </div>
        <div className={us.face} data-shift-face="enter" data-nav-tone="light">
          <div className={us.gateShape}>
            <div className={us.gateInner}>
              <section ref={reelRef} className={ar.reel} aria-label="About Arjun" data-scene="about">
                <h2 className="sr-only">About Arjun</h2>
                <div className={ar.inner} data-about-inner="true">
                  <p className={ar.lead}>
                    <span className="sr-only">{about.leadWords.join(' ')} Arjun.</span>
                    {about.leadWords.map((w, i) => (
                      <span key={i}>
                        <span className={ar.word} aria-hidden="true">
                          <span className={ar.wordInner} data-reveal="word">
                            {w}
                          </span>
                        </span>{' '}
                      </span>
                    ))}
                    <span className={ar.chipWrap} data-reveal="chip">
                      <ChipButton
                        label={about.feature.label}
                        src={about.feature.src}
                        objectPosition={about.feature.objectPosition}
                        feature
                        onOpen={openFeature}
                      />
                    </span>
                  </p>
                  <p className={ar.paragraph}>
                    <span className="sr-only">{about.segments.map((s) => s.text).join(' ')}</span>
                    {about.segments.map((seg, i) => {
                      const isLast = i === about.segments.length - 1;
                      const words = seg.text.split(' ');
                      const leadingText = isLast && words.length > 1 ? words.slice(0, -1).join(' ') : seg.text;
                      const trailingWord = isLast && words.length > 1 ? words[words.length - 1] : null;
                      return (
                        <span key={i}>
                          <Words text={leadingText} />{' '}
                          {trailingWord ? (
                            <span style={{ whiteSpace: 'nowrap' }}>
                              <span className={ar.word} aria-hidden="true">
                                <span className={ar.wordInner} data-reveal="word">
                                  {trailingWord}
                                </span>
                              </span>{' '}
                              <span className={`${ar.chipWrap} ${ar.chipWrapInline}`} data-reveal="chip">
                                <ChipButton
                                  label={seg.chip.label}
                                  src={seg.chip.src}
                                  objectPosition={seg.chip.objectPosition}
                                  onOpen={openChip(seg.chip)}
                                />
                              </span>
                            </span>
                          ) : (
                            <>
                              <span className={`${ar.chipWrap} ${ar.chipWrapInline}`} data-reveal="chip">
                                <ChipButton
                                  label={seg.chip.label}
                                  src={seg.chip.src}
                                  objectPosition={seg.chip.objectPosition}
                                  onOpen={openChip(seg.chip)}
                                />
                              </span>{' '}
                            </>
                          )}
                        </span>
                      );
                    })}
                  </p>
                  <div className={ar.ctaRow} data-reveal="cta">
                    <Link
                      href="/about"
                      className={ar.moreCta}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        e.stopPropagation();
                        transitionTo('/about', { label: 'About Me' });
                      }}
                    >
                      <span className={ar.moreCtaText}>More about me</span>
                      <span className={ar.moreCtaArrow} aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
        <div className={us.face} data-shift-face="from" data-nav-tone="dark">
          <div className={us.gateShape}>
            <div className={us.gateInner}>
              <Outro tone="light" />
            </div>
          </div>
        </div>
        <div className={us.face} data-shift-face="to" data-nav-tone="light">
          <div className={us.gateShape}>
            <div className={us.gateInner}>
              <section className={sw.cover} data-scene="selected-cover">
                <div className={sw.coverCopy} data-cover-copy="true">
                  <h2 className={sw.coverTitle}>
                    <span data-cover-title="true">{onTheClock.coverTitle}</span>
                  </h2>
                  <Showreel
                    items={frontendProjects.map((p) => ({
                      src: p.src,
                      alt: p.alt,
                      label: p.label,
                      title: p.title,
                      context: p.context,
                      href: p.href,
                    }))}
                    active={mediaActive}
                  />
                </div>
              </section>
            </div>
          </div>
        </div>
        <div className={pt.threshold} data-work-threshold="true" aria-hidden="true">
          <div className={pt.blackField} data-threshold-black="true">
            <Outro
              tone="light"
              duplicate
              media={
                <div className={pt.trail} aria-hidden="true">
                  {SHORT_TRAIL.map((t, i) => (
                    <figure key={i} className={pt.trailItem} data-trail-kind="short" style={{ ['--trail-ratio' as string]: '9 / 16', ['--trail-width' as string]: t.w }}>
                      <img className={pt.trailVideo} src={t.src} alt="" loading="lazy" decoding="async" />
                    </figure>
                  ))}
                </div>
              }
            />
          </div>
          <div className={pt.whiteField} data-threshold-white="true">
            <Outro
              tone="dark"
              duplicate
              media={
                <div className={pt.trail} aria-hidden="true">
                  {WIDE_TRAIL.map((t, i) => (
                    <figure
                      key={i}
                      className={pt.trailItem}
                      data-trail-kind="landscape"
                      style={{
                        ['--trail-ratio' as string]: '664 / 379',
                        ['--trail-width' as string]: t.w,
                        ['--trail-radius' as string]: '6.02% / 10.55%',
                      }}
                    >
                      <img className={pt.trailVideo} src={t.src} alt="" loading="lazy" decoding="async" />
                    </figure>
                  ))}
                </div>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
