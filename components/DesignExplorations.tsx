'use client';

import { useEffect, useRef, useState } from 'react';
import lt from '@/styles/light-table.module.css';
import { explorations, type Strip } from '@/lib/content';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { useLightbox } from './Lightbox';

function StripCard({ strip }: { strip: Strip }) {
  const [frameIdx, setFrameIdx] = useState(strip.posterFrame);
  const { open } = useLightbox();

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const t = Math.min(0.999, Math.max(0, (e.clientX - r.left) / r.width));
    const idx = Math.floor(t * strip.frames.length);
    if (idx !== frameIdx) setFrameIdx(idx);
  };

  const onLeave = () => {
    setFrameIdx(strip.posterFrame);
  };

  const onOpen = (el: HTMLElement) => {
    open({
      items: strip.frames.map((src, i) => ({
        src,
        alt: explorations.labels[src] || `${strip.caption} ${i + 1}`,
        label: explorations.labels[src] || `${strip.caption} — ${String(i + 1).padStart(2, '0')}`,
        href: explorations.links[src],
      })),
      origin: el,
      caption: strip.caption,
      context: explorations.note,
      index: frameIdx,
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
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={(e) => onOpen(e.currentTarget)}
      >
        <span className={lt.frameReveal} data-strip-reveal="true">
          <span className={lt.frameMedia}>
            <img
              src={strip.frames[frameIdx]}
              alt={explorations.labels[strip.frames[frameIdx]] || strip.caption}
              className={lt.frame}
              style={{ objectFit: 'cover' }}
              loading="lazy"
            />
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
