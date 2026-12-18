'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import s from '@/styles/explore-more.module.css';
import { exploreMore } from '@/lib/content';
import { prefersReducedMotion } from '@/lib/motion';
import PlaygroundOverlay from './PlaygroundOverlay';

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
    let cachedW = stage.clientWidth || window.innerWidth || 1200;
    let cachedCardW = cardRefs.current[0]?.offsetWidth || (cachedW < 640 ? Math.min(250, Math.max(205, cachedW * 0.6)) : 280);

    const measure = () => {
      cachedW = stage.clientWidth || window.innerWidth || 1200;
      cachedCardW =
        cardRefs.current[0]?.offsetWidth || (cachedW < 640 ? Math.min(250, Math.max(205, cachedW * 0.6)) : 280);
    };

    const layout = () => {
      const w = cachedW;
      const isCompact = w < 640;
      const cardW = cachedCardW;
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
    const startLoop = () => {
      if (!raf && visible && !document.querySelector('[data-playground-open="true"]')) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) startLoop();
        else stopLoop();
      },
      { rootMargin: '180px 0px' }
    );
    io.observe(stage);

    const tick = (now: number) => {
      if (!visible || document.querySelector('[data-playground-open="true"]')) {
        raf = 0;
        return;
      }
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
      raf = requestAnimationFrame(tick);
    };

    const mo = new MutationObserver(() => {
      if (document.querySelector('[data-playground-open="true"]')) stopLoop();
      else if (visible) startLoop();
    });
    mo.observe(document.body, { childList: true });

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

    const onResize = () => {
      measure();
      layout();
    };

    measure();
    layout();

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('click', onClickCapture, true);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      stopLoop();
      io.disconnect();
      mo.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const selectedProject = selectedIdx !== null ? exploreMore.projects[selectedIdx] : null;

  return (
    <section
      id="explore-more"
      className={s.section}
      data-nav-tone="light"
      data-scene="explore-more"
      aria-label={exploreMore.title}
    >
      <h2 className={s.heading}>{exploreMore.title}</h2>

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
              <img src={project.src} alt={project.title} className={s.ringImg} loading="lazy" decoding="async" draggable={false} />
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
        <span>{exploreMore.cta}</span>
        <svg
          className={s.ctaArrow}
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.25 8H12.75M12.75 8L8.75 4M12.75 8L8.75 12"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {modalOpen && <PlaygroundOverlay onClose={() => setModalOpen(false)} />}
    </section>
  );
}
