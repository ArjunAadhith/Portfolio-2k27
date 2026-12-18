'use client';

import { useEffect, useRef, useState } from 'react';
import s from '@/styles/selected-reel.module.css';
import { useLightbox } from './Lightbox';

const SLIDE = 3.4;

export type ShowreelItem = {
  src: string;
  alt: string;
  label?: string;
  title?: string;
  context?: string;
  href?: string;
};

/** Clean Frontend projects showcase banner with the exact circular difference-blend `VIEW ↗` hover cursor from arjunaadhith.com. */
export default function Showreel({ items, active }: { items: ShowreelItem[]; active: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const timeRef = useRef(0);
  const idxRef = useRef(0);
  const duration = items.length * SLIDE;
  const { open } = useLightbox();

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    let visible = false;

    const loop = (t: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      timeRef.current = (timeRef.current + dt) % duration;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${timeRef.current / duration})`;
      const nextIdx = Math.floor(timeRef.current / SLIDE) % items.length;
      if (nextIdx !== idxRef.current) {
        idxRef.current = nextIdx;
        setIdx(nextIdx);
      }
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio >= 0.4;
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        } else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: [0, 0.4, 1] }
    );
    io.observe(stageRef.current!);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [active, duration, items.length]);

  // Exact arjunaadhith.com circular difference-blend `VIEW ↗` cursor tracking with smooth lerp
  useEffect(() => {
    const stage = stageRef.current;
    const cursor = cursorRef.current;
    if (!stage || !cursor) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const target = { x: 0, y: 0, s: 0.4 };
    const pos = { x: 0, y: 0, s: 0.4 };
    let raf = 0;
    let inside = false;
    let last = performance.now();

    const applyTransform = () => {
      cursor.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0px) scale(${pos.s.toFixed(3)})`;
    };

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const d = Math.hypot(target.x - pos.x, target.y - pos.y);
      const ds = Math.abs(target.s - pos.s);
      const k = 1 - Math.exp(-16 * dt);
      const ks = 1 - Math.exp(-14 * dt);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (target.s - pos.s) * ks;
      applyTransform();
      if (inside || d > 0.5 || ds > 0.01) raf = requestAnimationFrame(loop);
      else raf = 0;
    };

    const updateTarget = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      target.x = Math.min(r.width, Math.max(0, e.clientX - r.left));
      target.y = Math.min(r.height, Math.max(0, e.clientY - r.top));
    };

    const enter = (e: PointerEvent) => {
      inside = true;
      updateTarget(e);
      pos.x = target.x;
      pos.y = target.y;
      pos.s = 0.4;
      target.s = 1;
      applyTransform();
      setCursorVisible(true);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const move = (e: PointerEvent) => {
      updateTarget(e);
      if (!inside) {
        inside = true;
        target.s = 1;
        setCursorVisible(true);
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const leave = () => {
      inside = false;
      target.s = 0.4;
      setCursorVisible(false);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    stage.addEventListener('pointerenter', enter);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener('pointerenter', enter);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, []);

  const activeItem = items[idx] ?? items[0];

  return (
    <figure className={s.reel} data-cover-reveal="true" data-cover-media="true">
      <div ref={stageRef} className={s.stage}>
        <button
          type="button"
          className={s.frame}
          aria-label={`View ${activeItem?.title || activeItem?.alt || 'frontend project'}`}
          onClick={(e) =>
            open({
              items: items.map((it) => ({ src: it.src, alt: it.alt, href: it.href })),
              origin: e.currentTarget,
              index: idx,
              hideBar: true,
              cleanFrame: true,
              viewCursorRedirect: true,
            })
          }
        >
          {items.map((it, i) => (
            <img
              key={it.src}
              src={it.src}
              alt={it.alt}
              className={s.film}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                position: 'absolute',
                inset: 0,
                opacity: i === idx ? 1 : 0,
                transition: 'opacity 0.65s cubic-bezier(.16,1,.3,1)',
              }}
            />
          ))}
        </button>

        {/* Exact circular difference-blend VIEW ↗ cursor from arjunaadhith.com/#projects */}
        <div ref={cursorRef} className={s.pjCursor} data-visible={cursorVisible} aria-hidden="true">
          <span className={s.pjCursorLabel}>
            VIEW
            <svg
              width="11"
              height="11"
              viewBox="0 0 11 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={s.pjCursorArrow}
            >
              <line x1="1" y1="10" x2="10" y2="1" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
              <polyline points="4,1 10,1 10,7" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        <span className={s.edge} aria-hidden="true">
          <span ref={fillRef} className={s.edgeFill} />
        </span>
      </div>
    </figure>
  );
}
