'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import s from '@/styles/explore-more.module.css';
import { exploreMore, type ExploreCategory } from '@/lib/content';
import { lockScroll, prefersReducedMotion, unlockScroll } from '@/lib/motion';

function ExploreArchiveOverlay({ onClose }: { onClose: () => void }) {
  const [category, setCategory] = useState<ExploreCategory>('All');
  const [cursorVisible, setCursorVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lockScroll();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      unlockScroll();
    };
  }, [onClose]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const grid = gridRef.current;
    const cursor = cursorRef.current;
    if (!grid || !cursor) return;

    const target = { x: -200, y: -200, s: 0.4 };
    const pos = { x: -200, y: -200, s: 0.4 };
    let raf = 0;
    let active = false;
    let last = performance.now();

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const k = 1 - Math.exp(-16 * dt);
      const ks = 1 - Math.exp(-14 * dt);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (target.s - pos.s) * ks;
      cursor.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) scale(${pos.s.toFixed(3)})`;
      if (active || Math.hypot(target.x - pos.x, target.y - pos.y) > 0.5 || Math.abs(target.s - pos.s) > 0.01) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const overPlate = e.target instanceof HTMLElement && Boolean(e.target.closest('[data-archive-plate]'));
      target.x = e.clientX;
      target.y = e.clientY;
      if (overPlate) {
        if (!active) {
          pos.x = target.x;
          pos.y = target.y;
          pos.s = 0.4;
          active = true;
          setCursorVisible(true);
        }
        target.s = 1;
      } else if (active) {
        active = false;
        target.s = 0.4;
        setCursorVisible(false);
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const onLeave = () => {
      active = false;
      target.s = 0.4;
      setCursorVisible(false);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    grid.addEventListener('pointermove', onMove);
    grid.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      grid.removeEventListener('pointermove', onMove);
      grid.removeEventListener('pointerleave', onLeave);
    };
  }, [category]);

  const visible = useMemo(
    () => (category === 'All' ? exploreMore.projects : exploreMore.projects.filter((p) => p.category === category)),
    [category]
  );

  return createPortal(
    <div
      className={s.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Explore More — Archive"
      data-lenis-prevent
    >
      <div ref={cursorRef} className={s.viewCursor} data-visible={cursorVisible} aria-hidden="true">
        <span className={s.viewCursorLabel}>
          VIEW
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="1" y1="10" x2="10" y2="1" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
            <polyline points="4,1 10,1 10,7" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <button type="button" className={s.closeBtn} onClick={onClose} aria-label="Close Explore More">
        <span />
        <span />
      </button>

      <div className={s.overlayInner}>
        <header className={s.archiveHead}>
          <h2 className={s.archiveTitle}>Explore More</h2>
          <nav className={s.filters} role="tablist" aria-label="Filter projects">
            {exploreMore.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                data-active={category === cat ? 'true' : undefined}
                className={s.filterTab}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </nav>
        </header>

        <div ref={gridRef} className={s.grid} key={category}>
          {visible.map((project, i) => (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className={s.item}
              style={{ animationDelay: `${Math.min(i * 36, 260)}ms` }}
            >
              <div
                className={s.itemMediaWrap}
                data-archive-plate="true"
                data-studio={project.studio ? 'true' : undefined}
              >
                <img src={project.src} alt={project.title} className={s.itemMedia} loading="lazy" />
              </div>
              <div className={s.itemMeta}>
                <h3 className={s.itemTitle}>{project.title}</h3>
                <span className={s.itemLabel}>{project.label}</span>
              </div>
            </a>
          ))}
        </div>

        <footer className={s.archiveFooter}>
          <button type="button" className={s.cta} onClick={onClose}>
            <span aria-hidden="true">←</span>
            <span>Back to Portfolio</span>
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}

export default function ExploreMore() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const openArchive = useCallback(() => setModalOpen(true), []);

  /* Silky Premotio-style continuously revolving 3D orbital ring of all 12 project cards:
     - Smooth auto-orbit with gentle hover deceleration
     - Interactive horizontal pointer drag with velocity inertia
     - Crisp depth-sorted front cards + atmospheric back-arc softness */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const count = exploreMore.projects.length;
    const reduced = prefersReducedMotion();
    let angle = 0;
    let velocity = 0;
    let dragging = false;
    let draggedDistance = 0;
    let lastPointerX = 0;
    let hovered = false;
    let tiltX = -5.5;
    let targetTiltX = -5.5;
    let raf = 0;
    let lastTime = performance.now();

    const layout = () => {
      const w = stage.clientWidth || 1200;
      const radiusX = Math.min(Math.max(w * 0.44, 340), 620);
      const radiusZ = Math.min(Math.max(w * 0.34, 240), 460);

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const theta = angle + (i / count) * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        // cosT = 1 at front center, -1 at rear of ring
        const x = sinT * radiusX;
        const z = (cosT - 1) * radiusZ;
        const y = cosT * 24 + (1 - cosT) * tiltX * 1.6;
        const rotY = sinT * 34;
        const depth = (cosT + 1) * 0.5; // 0 (back) -> 1 (front)
        const scale = 0.68 + depth * 0.36;
        const opacity = 0.14 + Math.pow(depth, 1.55) * 0.86;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.pointerEvents = depth > 0.32 ? 'auto' : 'none';
      }
    };

    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) lastTime = performance.now();
      },
      { rootMargin: '220px 0px' }
    );
    io.observe(stage);

    const tick = (now: number) => {
      if (visible) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!dragging) {
          const baseSpeed = reduced ? 0 : hovered ? 0.04 : 0.17;
          angle += (baseSpeed + velocity) * dt;
          velocity *= Math.pow(0.08, dt);
          if (Math.abs(velocity) < 0.001) velocity = 0;
        }

        tiltX += (targetTiltX - tiltX) * (1 - Math.exp(-8 * dt));
        layout();
      }
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      draggedDistance = 0;
      lastPointerX = e.clientX;
      velocity = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      const r = stage.getBoundingClientRect();
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      targetTiltX = -5.5 + ny * 3.5;

      if (!dragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      draggedDistance += Math.abs(dx);
      const deltaAngle = dx * 0.0038;
      angle += deltaAngle;
      velocity = deltaAngle * 24;
    };

    const onUp = () => {
      dragging = false;
    };

    const onEnter = () => {
      hovered = true;
    };

    const onLeave = () => {
      hovered = false;
      dragging = false;
      targetTiltX = -5.5;
    };

    const onClickCapture = (e: MouseEvent) => {
      // Prevent accidental link navigation right after dragging the ring
      if (draggedDistance > 8) {
        e.preventDefault();
        e.stopPropagation();
        draggedDistance = 0;
      }
    };

    layout();
    raf = requestAnimationFrame(tick);

    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('click', onClickCapture, true);
    window.addEventListener('resize', layout, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('resize', layout);
    };
  }, []);

  return (
    <section
      id="explore-more"
      className={s.section}
      data-nav-tone="light"
      data-scene="explore-more"
      aria-label="Explore More"
    >
      <h2 className={s.heading}>Explore More</h2>

      <div ref={stageRef} className={s.ringStage} aria-label="Interactive 3D project ring">
        <div className={s.ringWorld}>
          {exploreMore.projects.map((project, i) => (
            <a
              key={project.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className={s.ringCard}
              data-studio={project.studio ? 'true' : undefined}
              draggable={false}
              aria-label={`Open ${project.title}`}
            >
              <img src={project.src} alt={project.title} className={s.ringImg} loading="lazy" draggable={false} />
              <span className={s.ringLabel}>
                <span className={s.ringLabelText}>{project.title}</span>
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>

      <button type="button" className={s.cta} onClick={openArchive}>
        <span>Explore More</span>
        <span className={s.ctaArrow} aria-hidden="true">
          ↗
        </span>
      </button>

      {modalOpen && <ExploreArchiveOverlay onClose={() => setModalOpen(false)} />}
    </section>
  );
}
