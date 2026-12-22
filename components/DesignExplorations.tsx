'use client';

import { useEffect, useRef, useState } from 'react';
import lt from '@/styles/light-table.module.css';
import { explorations, type Strip } from '@/lib/content';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { useLightbox } from './Lightbox';

function StripCard({ strip }: { strip: Strip }) {
  const [frameIdx, setFrameIdx] = useState(strip.posterFrame);
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { open } = useLightbox();
  const hasHoverGif = Boolean(strip.posterStill && strip.posterGif);
  const hasHoverVideo = Boolean(strip.posterStill && strip.posterVideo);
  const hasHoverMedia = hasHoverGif || hasHoverVideo;

  // Quietly preload hover GIF so switching from static still -> animated GIF on hover is instant
  useEffect(() => {
    if (!strip.posterGif) return;
    const img = new window.Image();
    img.src = strip.posterGif;
  }, [strip.posterGif]);

  // Play hover video ONLY while hovered; pause & reset cleanly to still poster on leave
  useEffect(() => {
    const vid = videoRef.current;
    if (!hasHoverVideo || !vid) return;
    if (hovered) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
      if (vid.currentTime > 0) {
        try {
          vid.currentTime = 0;
        } catch {
          // ignore if metadata not yet loaded
        }
      }
    }
  }, [hovered, hasHoverVideo]);

  const onEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    setHovered(true);
  };

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    if (hasHoverMedia) {
      if (!hovered) setHovered(true);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const t = Math.min(0.999, Math.max(0, (e.clientX - r.left) / r.width));
    const idx = Math.floor(t * strip.frames.length);
    if (idx !== frameIdx) setFrameIdx(idx);
  };

  const onLeave = () => {
    setHovered(false);
    if (!hasHoverMedia) setFrameIdx(strip.posterFrame);
  };

  const onOpen = (el: HTMLElement) => {
    open({
      items: strip.frames.map((src) => ({
        src,
        alt: explorations.labels[src] || strip.caption,
        label: explorations.labels[src] || strip.caption,
        href: explorations.links[src],
      })),
      origin: el,
      caption: strip.caption,
      context: explorations.note,
      index: frameIdx,
      hideCount: true,
      cleanFrame: strip.id === 'interfaces',
      frameRadius: strip.id === 'interfaces' ? '6.78% / 12.14%' : undefined,
      viewCursorRedirect: strip.id === 'wallpaper' || strip.id === 'interfaces',
      autoPlayMs: 3000,
    });
  };

  return (
    <li className={lt.strip} data-strip-item="true">
      <button
        type="button"
        className={lt.frameButton}
        data-view-cursor="true"
        style={{ aspectRatio: '9 / 16' }}
        aria-label={`Open ${strip.caption} exploration gallery (${strip.frames.length} pieces)`}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={(e) => onOpen(e.currentTarget)}
      >
        <span className={lt.frameReveal} data-strip-reveal="true">
          <span className={lt.frameMedia}>
            {hasHoverVideo ? (
              <>
                <img
                  src={strip.posterStill!}
                  alt={strip.caption}
                  className={lt.frame}
                  style={{ objectFit: 'cover' }}
                  loading="lazy"
                  decoding="async"
                />
                <video
                  ref={videoRef}
                  src={strip.posterVideo}
                  poster={strip.posterStill}
                  className={lt.frame}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    objectFit: 'cover',
                    opacity: hovered ? 1 : 0,
                    pointerEvents: 'none',
                  }}
                />
              </>
            ) : (
              <img
                src={hasHoverGif ? (hovered ? strip.posterGif! : strip.posterStill!) : strip.frames[frameIdx]}
                alt={explorations.labels[strip.frames[frameIdx]] || strip.caption}
                className={lt.frame}
                style={{ objectFit: 'cover' }}
                loading="lazy"
                decoding="async"
              />
            )}
          </span>
        </span>
      </button>
      <div className={lt.caption}>
        <p className={lt.word} data-strip-word="true">
          {strip.caption}
        </p>
      </div>
    </li>
  );
}

export default function DesignExplorations() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): keep exact sticky horizontal scrubbed reveal
    mm.add('(min-width: 64rem)', () => {
      const reveals = root.querySelectorAll('[data-strip-reveal]');
      const words = root.querySelectorAll('[data-strip-word]');
      const head = root.querySelector('[data-lt-head]');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          end: 'top 15%',
          scrub: 0.9,
        },
      });
      if (head) tl.fromTo(head, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0);
      tl.fromTo(
        reveals,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, stagger: 0.14, ease: 'power3.out' },
        0.08
      );
      tl.fromTo(words, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12, ease: 'power2.out' }, 0.35);
    });

    // Mobile & Tablet (< 1024px): reveal heading and EVERY individual card (1, 2, AND 3) cleanly as scrolled into view
    mm.add('(max-width: 63.99rem)', () => {
      const head = root.querySelector('[data-lt-head]');
      if (head) {
        gsap.fromTo(
          head,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: head, start: 'top 88%', once: true } }
        );
      }
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-strip-item]'));
      items.forEach((item) => {
        const reveal = item.querySelector('[data-strip-reveal]');
        const word = item.querySelector('[data-strip-word]');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: item, start: 'top 88%', once: true },
        });
        if (reveal) {
          tl.fromTo(reveal, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.72, ease: 'power3.out' }, 0);
        }
        if (word) {
          tl.fromTo(word, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out' }, 0.25);
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="shorts" ref={rootRef} className={lt.table} data-nav-tone="light" data-scene="design-explorations" aria-label="Design explorations">
      <div className={lt.stage}>
        <div className={lt.inner}>
          <header className={lt.head} data-lt-head="true">
            <h2 className={lt.title}>{explorations.title}</h2>
            <p className={lt.note}>{explorations.note}</p>
          </header>
          <ul className={lt.strips}>
            {explorations.strips.map((strip) => (
              <StripCard key={strip.id} strip={strip} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
