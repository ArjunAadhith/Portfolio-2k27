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
  const [selectedIdx, setSelectedIdx] = useState<number | null>(0);
  const [typedText, setTypedText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const openArchive = useCallback(() => setModalOpen(true), []);

  /* Typewriter reveal synchronized strictly with center auto-selection:
     - Only types once a card locks into center and becomes selected (selectedIdx !== null)
     - Clears cleanly when transitioning between cards */
  useEffect(() => {
    if (selectedIdx === null) {
      setTypedText('');
      return;
    }
    const fullTitle = exploreMore.projects[selectedIdx]?.title ?? '';
    if (prefersReducedMotion()) {
      setTypedText(fullTitle);
      return;
    }
    setTypedText('');
    let pos = 0;
    const perCharMs = Math.max(22, Math.min(36, Math.round(520 / Math.max(1, fullTitle.length))));
    const id = window.setInterval(() => {
      pos += 1;
      setTypedText(fullTitle.slice(0, pos));
      if (pos >= fullTitle.length) {
        window.clearInterval(id);
      }
    }, perCharMs);
    return () => window.clearInterval(id);
  }, [selectedIdx]);

  /* True 3D cylindrical curved gallery orbit (Premotio-inspired):
     - Arc radius auto-locks to measured card width so neighboring cards ALWAYS have clean breathing space
     - Rear half cleanly fades out before wrapping behind front cards
     - Center card auto-selects (blue ring + lift) when entering the center zone, triggering the typed title below */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const count = exploreMore.projects.length;
    const stepAngle = (Math.PI * 2) / count;
    const twoPi = Math.PI * 2;
    const reduced = prefersReducedMotion();

    let angle = 0;
    let velocity = 0;
    let dragging = false;
    let draggedDistance = 0;
    let lastPointerX = 0;
    let hovered = false;
    let tiltX = 0;
    let targetTiltX = 0;
    let lastSelectedIdx: number | null = 0;
    let raf = 0;
    let lastTime = performance.now();

    const layout = () => {
      const w = stage.clientWidth || window.innerWidth || 1200;
      const isCompact = w < 640;
      const cardW = cardRefs.current[0]?.offsetWidth || (isCompact ? Math.min(250, Math.max(205, w * 0.6)) : 280);
      const R = (cardW * (isCompact ? 1.09 : 1.17)) / Math.sin(stepAngle);
      const arcDrop = isCompact ? 16 : 24;
      const maxVisibleAngle = isCompact ? 1.38 : 1.44;
      const centerSelectZone = stepAngle * 0.36; // locks selection cleanly once card reaches center

      let bestIdx = 0;
      let bestAbs = Infinity;
      const angles = new Float64Array(count);

      for (let i = 0; i < count; i++) {
        let a = (angle + i * stepAngle) % twoPi;
        if (a > Math.PI) a -= twoPi;
        if (a < -Math.PI) a += twoPi;
        angles[i] = a;
        const absA = Math.abs(a);
        if (absA < bestAbs) {
          bestAbs = absA;
          bestIdx = i;
        }
      }

      const nextSelected: number | null = bestAbs <= centerSelectZone ? bestIdx : null;
      if (nextSelected !== lastSelectedIdx) {
        lastSelectedIdx = nextSelected;
        setSelectedIdx(nextSelected);
      }

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = angles[i];
        const absA = Math.abs(a);

        if (absA > maxVisibleAngle) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          el.style.setProperty('--focus', '0');
          el.dataset.front = 'false';
          continue;
        }

        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const norm = absA / maxVisibleAngle;
        // Continuous C1-smooth focus curve (0 -> 1 -> 0) as each card glides through dead-center (zero sudden snap!)
        const rawFocus = Math.max(0, 1 - absA / (stepAngle * 0.65));
        const focus = rawFocus * rawFocus * (3 - 2 * rawFocus);
        const isSelected = nextSelected === i;

        const x = sinA * R;
        const z = (cosA - 1) * R * (isCompact ? 0.78 : 0.88) + focus * 20;
        const y = (1 - cosA) * arcDrop + (1 - cosA) * tiltX * 4;
        const rotY = ((a * 180) / Math.PI) * 0.82;
        const scale = (1 - norm * (isCompact ? 0.2 : 0.24)) * (1 + focus * 0.042);
        const fade = Math.max(0, 1 - Math.pow(norm, 2.35));

        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = fade.toFixed(3);
        el.style.zIndex = String(Math.round((1 - norm) * 100 + focus * 20));
        el.style.pointerEvents = norm < 0.72 ? 'auto' : 'none';
        el.style.setProperty('--focus', focus.toFixed(3));
        el.dataset.front = isSelected ? 'true' : 'false';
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
          const baseSpeed = reduced ? 0 : hovered ? 0.03 : 0.135;
          angle += (-baseSpeed + velocity) * dt;
          velocity *= Math.pow(0.06, dt);
          if (Math.abs(velocity) < 0.001) velocity = 0;
        }

        tiltX += (targetTiltX - tiltX) * (1 - Math.exp(-8 * dt));
        layout();
      }
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      dragging = true;
      draggedDistance = 0;
      lastPointerX = e.clientX;
      velocity = 0;
    };

    const onWheel = (e: WheelEvent) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horiz && !e.shiftKey) return;
      e.preventDefault();
      const raw = horiz ? e.deltaX : e.deltaY;
      const deltaAngle = -raw * 0.0022;
      angle += deltaAngle;
      velocity = deltaAngle * 14;
    };

    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      if (e.pointerType === 'mouse') {
        const r = stage.getBoundingClientRect();
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        targetTiltX = ny * 2.2;
      }

      if (!dragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      draggedDistance += Math.abs(dx);
      const dragFactor = (stage.clientWidth || 1200) < 640 ? 0.0036 : 0.0024;
      const deltaAngle = dx * dragFactor;
      angle += deltaAngle;
      velocity = deltaAngle * 20;
    };

    const onUp = () => {
      dragging = false;
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovered = true;
    };

    const onLeave = () => {
      hovered = false;
      dragging = false;
      targetTiltX = 0;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (draggedDistance > 8) {
        e.preventDefault();
        e.stopPropagation();
        draggedDistance = 0;
      }
    };

    layout();
    raf = requestAnimationFrame(tick);

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('click', onClickCapture, true);
    window.addEventListener('resize', layout, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('resize', layout);
    };
  }, []);

  const selectedProject = selectedIdx !== null ? exploreMore.projects[selectedIdx] : null;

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
              data-view-cursor="true"
              data-studio={project.studio ? 'true' : undefined}
              draggable={false}
              aria-label={`Open ${project.title}`}
            >
              <img src={project.src} alt={project.title} className={s.ringImg} loading="lazy" draggable={false} />
            </a>
          ))}
        </div>
      </div>

      {/* Typewriter title revealed only while the centered card is auto-selected */}
      <div className={s.activeSlot} data-selected={selectedProject ? 'true' : 'false'}>
        {selectedProject ? (
          <a
            href={selectedProject.href}
            target="_blank"
            rel="noopener noreferrer"
            className={s.activeMeta}
            aria-label={selectedProject.title}
          >
            <span className={s.activeTitle}>
              {typedText}
              <span className={s.typeCaret} aria-hidden="true" />
            </span>
          </a>
        ) : (
          <span className={s.activePlaceholder} aria-hidden="true" />
        )}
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
