'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import s from './ViewCursor.module.css';

/**
 * Portfolio-wide signature circular difference-blend `VIEW ↗` cursor tooltip.
 * Activates automatically whenever the pointer hovers any major project showcase
 * or the #about section marked with `data-view-cursor="true"`.
 */
export default function ViewCursor() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 64rem)').matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const target = { x: -120, y: -120, s: 0.4 };
    const pos = { x: -120, y: -120, s: 0.4 };
    let raf = 0;
    let inside = false;
    let last = performance.now();
    let pointerDown = false;
    let downX = 0;
    let downY = 0;
    let dragging = false;

    const applyTransform = () => {
      cursor.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) scale(${pos.s.toFixed(3)})`;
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
      if (inside || d > 0.5 || ds > 0.01) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const showAt = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (!inside) {
        inside = true;
        pos.x = x;
        pos.y = y;
        pos.s = 0.4;
        target.s = 1;
        applyTransform();
        setVisible(true);
      } else {
        target.s = 1;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const hide = () => {
      if (!inside) return;
      inside = false;
      target.s = 0.4;
      setVisible(false);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const shouldActivateAt = (el: Element | null): boolean => {
      if (!el || dragging) return false;
      if (document.documentElement.dataset.pageTransition === 'active') return false;
      // Never show over navigation chrome, or over dialogs unless explicitly opted in (e.g. Playground gallery)
      if (el.closest('[data-nav-shell], [data-nav-panel]')) return false;
      const dialog = el.closest('[role="dialog"]');
      if (dialog && dialog.getAttribute('data-view-cursor-allow') !== 'true') return false;
      return Boolean(el.closest('[data-view-cursor="true"]'));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        hide();
        return;
      }
      if (pointerDown && Math.hypot(e.clientX - downX, e.clientY - downY) > 7) {
        dragging = true;
        hide();
        return;
      }
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (shouldActivateAt(el)) {
        showAt(e.clientX, e.clientY);
      } else {
        hide();
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerDown = true;
      dragging = false;
      downX = e.clientX;
      downY = e.clientY;
    };

    const onUp = () => {
      pointerDown = false;
      dragging = false;
    };

    const onScroll = () => {
      if (!inside) return;
      const el = document.elementFromPoint(target.x, target.y);
      if (!shouldActivateAt(el)) hide();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', hide);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', hide);
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div ref={cursorRef} className={s.cursor} data-visible={visible} aria-hidden="true">
      <span className={s.label}>
        VIEW
        <svg
          className={s.arrow}
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>,
    document.body
  );
}
