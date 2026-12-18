'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { exploreMore, type ExploreProject } from '@/lib/content';
import { lockScroll, prefersReducedMotion, unlockScroll } from '@/lib/motion';
import s from './PlaygroundOverlay.module.css';

type ViewMode = 'grid' | 'shelf';

const PROJECTS = exploreMore.projects;
const COUNT = PROJECTS.length;

function wrapDelta(index: number, current: number, total: number): number {
  let d = (index - current) % total;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

function modIndex(n: number, total: number): number {
  return ((n % total) + total) % total;
}

/* ==========================================================================
   Project Concept Bottom Sheet — Draggable David Theophine Sheet
   ========================================================================== */

function ProjectConceptSheet({
  project,
  onClose,
}: {
  project: ExploreProject;
  onClose: () => void;
}) {
  const [closing, setClosing] = useState(false);
  const [hoverHandle, setHoverHandle] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startY: number; lastY: number; dy: number; velocity: number; lastT: number }>({
    active: false,
    startY: 0,
    lastY: 0,
    dy: 0,
    velocity: 0,
    lastT: 0,
  });

  const triggerClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => onClose(), 270);
  }, [closing, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        triggerClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [triggerClose]);

  const onHandleDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!e.isPrimary) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const now = performance.now();
    dragState.current = {
      active: true,
      startY: e.clientY,
      lastY: e.clientY,
      dy: 0,
      velocity: 0,
      lastT: now,
    };
    if (sheetRef.current) {
      sheetRef.current.style.transition = 'none';
    }
  };

  const onHandleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragState.current;
    if (!st.active || !sheetRef.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - st.lastT);
    const delta = e.clientY - st.lastY;
    st.velocity = delta / dt;
    st.lastY = e.clientY;
    st.lastT = now;
    const dy = Math.max(0, e.clientY - st.startY);
    st.dy = dy;
    sheetRef.current.style.transform = `translate3d(0, ${dy}px, 0)`;
    sheetRef.current.style.setProperty('--sheet-drag-y', `${dy}px`);
  };

  const onHandleUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragState.current;
    if (!st.active) return;
    st.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Quick tap or drag past threshold closes smoothly
    if (st.dy < 6 || st.dy > 96 || st.velocity > 0.55) {
      triggerClose();
      return;
    }

    if (sheetRef.current) {
      sheetRef.current.style.transition = 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)';
      sheetRef.current.style.transform = 'translate3d(0, 0, 0)';
      sheetRef.current.style.setProperty('--sheet-drag-y', '0px');
    }
  };

  const metaLine = [project.kind, ...project.tags].join(' · ');

  return (
    <div
      className={s.sheetBackdrop}
      data-closing={closing ? 'true' : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) triggerClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — Concept`}
    >
      <div ref={sheetRef} className={s.sheet} data-closing={closing ? 'true' : undefined}>
        <button
          type="button"
          className={s.sheetHandleBar}
          aria-label="Drag down or click to close project concept"
          onPointerDown={onHandleDown}
          onPointerMove={onHandleMove}
          onPointerUp={onHandleUp}
          onPointerCancel={onHandleUp}
          onPointerEnter={() => setHoverHandle(true)}
          onPointerLeave={() => setHoverHandle(false)}
        >
          <svg className={s.sheetHandleSvg} viewBox="0 0 48 12" aria-hidden="true">
            <path
              className={s.sheetHandlePath}
              d={hoverHandle ? 'M 6 3.5 L 24 8.5 L 42 3.5' : 'M 6 6 L 24 6 L 42 6'}
            />
          </svg>
        </button>

        <div className={s.sheetBody} data-lenis-prevent>
          <div className={s.sheetMediaFrame} data-studio={project.studio ? 'true' : undefined}>
            <img src={project.src} alt={project.title} className={s.sheetMedia} decoding="async" />
          </div>

          <div className={s.sheetCopy}>
            <h3 className={s.sheetTitle}>{project.title}</h3>
            <div className={s.sheetParagraphs}>
              {project.concept.map((para, i) => (
                <p key={i} className={s.sheetParagraph}>
                  {para}
                </p>
              ))}
            </div>

            <div className={s.sheetFooterRow}>
              <p className={s.sheetMeta}>{metaLine}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={s.sheetVisitBtn}
              >
                <span>Visit Live Project</span>
                <span className={s.sheetVisitArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Main Playground Overlay (Grid + Shelf 3D Cover Flow + Columns Slider)
   ========================================================================== */

export default function PlaygroundOverlay({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<ViewMode>('grid');
  const [isMobile, setIsMobile] = useState(false);
  const [cols, setCols] = useState(4);
  const [activeProject, setActiveProject] = useState<ExploreProject | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const gridCardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const shelfStageRef = useRef<HTMLDivElement>(null);
  const shelfCardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const shelfTitleRefs = useRef<Map<number, HTMLParagraphElement>>(new Map());
  const shelfKindRefs = useRef<Map<number, HTMLParagraphElement>>(new Map());

  // FLIP snapshots for smooth Grid column zoom AND Grid <-> Shelf morphing
  const flipRectsRef = useRef<Map<number, DOMRect> | null>(null);
  const flipSourceModeRef = useRef<ViewMode>('grid');

  // Shelf continuous position & spring target stored in refs for 60fps zero-react-re-render motion
  const shelfStateRef = useRef({
    pos: 0,
    target: 0,
    vel: 0,
    dragging: false,
    dragDist: 0,
    dragStartPos: 0,
    lastX: 0,
    lastMoveT: 0,
    reach: 340,
  });

  // Track mobile viewport cleanly so Grid columns adapt (mobile: 1..3, default 2; desktop: 2..6, default 4)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const apply = (matches: boolean) => {
      setIsMobile(matches);
      setCols((prev) => {
        if (matches) return Math.min(3, Math.max(1, prev > 3 ? 2 : prev));
        return Math.min(6, Math.max(2, prev < 2 ? 4 : prev));
      });
    };
    apply(mq.matches);
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Lock page & Lenis scroll while Playground overlay is open
  useEffect(() => {
    lockScroll();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !activeProject) {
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
  }, [onClose, activeProject]);

  // Measure uniform 16:10 row height for the dense bento grid so 2x2 hero spans align mathematically
  const updateGridRowHeight = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const width = grid.clientWidth;
    if (!width) return;
    const gap = window.innerWidth <= 767 ? 11 : window.innerWidth <= 1024 ? 13 : 16;
    const colW = (width - gap * (cols - 1)) / cols;
    const rowH = Math.max(110, Math.round(colW * (10 / 16)));
    grid.style.setProperty('--pg-cols', String(cols));
    grid.style.setProperty('--pg-row', `${rowH}px`);
  }, [cols]);

  useEffect(() => {
    if (mode !== 'grid') return;
    updateGridRowHeight();
    const ro = new ResizeObserver(() => updateGridRowHeight());
    if (gridRef.current) ro.observe(gridRef.current);
    return () => ro.disconnect();
  }, [mode, updateGridRowHeight]);

  // Capture current card rects before any layout change (column slide or Grid <-> Shelf switch)
  const snapshotVisibleRects = useCallback((sourceMode: ViewMode) => {
    const rects = new Map<number, DOMRect>();
    const map = sourceMode === 'grid' ? gridCardRefs.current : shelfCardRefs.current;
    map.forEach((el, id) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 12 && r.height > 12 && r.bottom > -200 && r.top < window.innerHeight + 200) {
        rects.set(id, r);
      }
    });
    flipRectsRef.current = rects;
    flipSourceModeRef.current = sourceMode;
  }, []);

  const handleColsChange = useCallback(
    (nextCols: number) => {
      if (nextCols === cols) return;
      snapshotVisibleRects('grid');
      setCols(nextCols);
    },
    [cols, snapshotVisibleRects]
  );

  const handleModeSwitch = useCallback(
    (nextMode: ViewMode) => {
      if (nextMode === mode) return;
      snapshotVisibleRects(mode);
      setMode(nextMode);
    },
    [mode, snapshotVisibleRects]
  );

  // FLIP animation in Grid mode (triggered by columns slider OR returning from Shelf!)
  useLayoutEffect(() => {
    if (mode !== 'grid') return;
    updateGridRowHeight();

    const prevRects = flipRectsRef.current;
    if (!prevRects || prevRects.size === 0 || prefersReducedMotion()) {
      flipRectsRef.current = null;
      return;
    }

    const fromShelf = flipSourceModeRef.current === 'shelf';
    flipRectsRef.current = null;

    const tweens: gsap.core.Tween[] = [];
    gridCardRefs.current.forEach((el, id) => {
      const oldRect = prevRects.get(id);
      if (!el) return;
      const newRect = el.getBoundingClientRect();
      if (oldRect && newRect.width > 0 && newRect.height > 0) {
        const dx = oldRect.left - newRect.left;
        const dy = oldRect.top - newRect.top;
        const sx = oldRect.width / newRect.width;
        const sy = oldRect.height / newRect.height;
        tweens.push(
          gsap.fromTo(
            el,
            {
              x: dx,
              y: dy,
              scaleX: sx,
              scaleY: sy,
              transformOrigin: '0% 0%',
            },
            {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              duration: fromShelf ? 0.56 : 0.44,
              ease: 'power3.out',
              clearProps: 'transform,transformOrigin',
            }
          )
        );
      } else if (fromShelf) {
        tweens.push(
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.92 },
            { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' }
          )
        );
      }
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [cols, mode, updateGridRowHeight]);

  // Exact David Theophine 3D Shelf Engine:
  // - Outer-edge pivot (0px 50% left, cardW 50% right), 70deg tilt, -120px Z, 1400px perspective, scale 1
  // - Per-item blurred + sliding title (14px above) & kind (14px below) updated every RAF frame
  // - Critically damped harmonic spring (omega = 2*PI / 0.62) + smooth continuous wheel + flick drag
  useEffect(() => {
    if (mode !== 'shelf') return;
    const stage = shelfStageRef.current;
    if (!stage) return;

    const st = shelfStateRef.current;
    const reduced = prefersReducedMotion();
    const OMEGA = (Math.PI * 2) / 0.62;
    const SHELF_DEPTH = 120;
    const SHELF_PERSPECTIVE = 1400;
    const WHEEL_DIVISOR = 180;
    const WHEEL_SNAP_MS = 140;

    let raf = 0;
    let wheelTimer = 0;
    let wheelScrolling = false;
    let lastTime = performance.now();
    let entryActive = false;

    // Cached stage geometry — measured ONLY on mount and resize (zero layout thrash inside 60fps tick!)
    const geom = {
      cardW: 480,
      cardH: 320,
      visible: 6,
      shelfAngle: 70,
      shelfSpace: 84,
      D: 164,
      stackStep: 28,
    };

    const measureShelf = () => {
      const W = stage.clientWidth || window.innerWidth || 1200;
      const H = stage.clientHeight || window.innerHeight * 0.68 || 540;
      const compact = W < 768;

      const aspect = 1.5;
      const visible = compact ? 4 : Math.min(6, Math.floor((COUNT - 1) / 2));
      const shelfAngle = compact ? 64 : 70;
      const rad = (shelfAngle * Math.PI) / 180;

      const cardH = compact
        ? Math.max(150, Math.min(H * 0.44, (W * 0.72) / aspect))
        : Math.max(170, Math.min(H * 0.58, (W * 0.37) / aspect, 360));
      const cardW = cardH * aspect;

      const centreX = W / 2;
      const centreY = H / 2;
      const shelfSpace = compact
        ? Math.max(14, Math.min(26, W * 0.045))
        : Math.max(48, Math.min(98, W * 0.068));

      const reach = cardW / 2 + shelfSpace;
      st.reach = reach;

      const E = SHELF_PERSPECTIVE / (SHELF_PERSPECTIVE + SHELF_DEPTH);
      const D = cardW * Math.cos(rad);
      const margin = compact ? 14 : 28;
      const room = Math.max(D + 20, centreX - reach - margin);
      const stackStep = Math.max(
        compact ? 8 : 14,
        Math.min(compact ? 18 : 34 * E, (room - D) / Math.max(1, visible - 1))
      );

      geom.cardW = cardW;
      geom.cardH = cardH;
      geom.visible = visible;
      geom.shelfAngle = shelfAngle;
      geom.shelfSpace = shelfSpace;
      geom.D = D;
      geom.stackStep = stackStep;

      const cardLeft = `${(centreX - cardW / 2).toFixed(1)}px`;
      const cardTop = `${(centreY - cardH / 2).toFixed(1)}px`;
      const cardWpx = `${cardW.toFixed(1)}px`;
      const cardHpx = `${cardH.toFixed(1)}px`;
      const centerXpx = `${centreX.toFixed(1)}px`;
      const titleTopPx = `${(centreY - cardH / 2 - 14).toFixed(1)}px`;
      const kindTopPx = `${(centreY + cardH / 2 + 14).toFixed(1)}px`;

      for (let i = 0; i < COUNT; i++) {
        const id = PROJECTS[i].id;
        const el = shelfCardRefs.current.get(id);
        if (el) {
          el.style.width = cardWpx;
          el.style.height = cardHpx;
          el.style.left = cardLeft;
          el.style.top = cardTop;
        }
        const titleEl = shelfTitleRefs.current.get(id);
        if (titleEl) {
          titleEl.style.left = centerXpx;
          titleEl.style.top = titleTopPx;
        }
        const kindEl = shelfKindRefs.current.get(id);
        if (kindEl) {
          kindEl.style.left = centerXpx;
          kindEl.style.top = kindTopPx;
        }
      }
    };

    const layoutShelf = () => {
      const { cardW, visible, shelfAngle, shelfSpace, D, stackStep } = geom;
      const spread = entryAnim.progress;

      for (let i = 0; i < COUNT; i++) {
        const project = PROJECTS[i];
        const d = wrapDelta(i, st.pos, COUNT);
        const absD = Math.abs(d);
        const sign = d < 0 ? -1 : d > 0 ? 1 : 0;

        // 1. GPU-only 3D Card Transform
        const el = shelfCardRefs.current.get(project.id);
        if (el) {
          const cardOpacity = Math.min(1, Math.max(0, 1 - (absD - visible)));
          if (cardOpacity <= 0.002) {
            if (el.style.visibility !== 'hidden') {
              el.style.opacity = '0';
              el.style.visibility = 'hidden';
              el.style.pointerEvents = 'none';
              el.dataset.center = 'false';
            }
          } else if (absD < 0.0005) {
            el.style.visibility = 'visible';
            el.style.transformOrigin = '50% 50%';
            el.style.transform = 'none';
            el.style.opacity = '1';
            el.style.zIndex = '24';
            el.style.pointerEvents = 'auto';
            el.dataset.center = 'true';
          } else {
            const u = Math.min(1, absD);
            const extra = Math.max(0, absD - 1);
            const g = u * u * (3 - 2 * u);

            const outerX = sign * shelfSpace * g * spread;
            const innerX = sign * (D * g + extra * stackStep) * spread;
            const tz = -SHELF_DEPTH * g * spread;
            const ry = -sign * shelfAngle * g * spread;

            el.style.visibility = 'visible';
            el.style.transformOrigin = sign > 0 ? `${cardW.toFixed(1)}px 50%` : '0px 50%';
            el.style.transform = `translateX(${outerX.toFixed(2)}px) perspective(${SHELF_PERSPECTIVE}px) translate3d(${innerX.toFixed(2)}px, 0px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg)`;
            el.style.opacity = (cardOpacity * (0.4 + 0.6 * spread)).toFixed(3);
            el.style.zIndex = String(Math.max(1, 24 - Math.round(absD * 3)));
            el.style.pointerEvents = cardOpacity > 0.25 ? 'auto' : 'none';
            el.dataset.center = absD < 0.35 ? 'true' : 'false';
          }
        }

        // 2. GPU-only Per-Item Title & Kind Captions
        const titleEl = shelfTitleRefs.current.get(project.id);
        const kindEl = shelfKindRefs.current.get(project.id);
        const l = Math.min(1, absD * 1.5);
        const captionOpacity = 1 - l * l * (3 - 2 * l);
        const captionVisible = captionOpacity > 0.004;
        const blurCss = l > 0.02 ? `blur(${(l * 6).toFixed(1)}px)` : 'none';
        const slideX = (d * 32).toFixed(1);

        if (titleEl) {
          if (!captionVisible) {
            if (titleEl.style.visibility !== 'hidden') {
              titleEl.style.opacity = '0';
              titleEl.style.visibility = 'hidden';
              titleEl.style.filter = 'none';
            }
          } else {
            titleEl.style.visibility = 'visible';
            titleEl.style.opacity = captionOpacity.toFixed(3);
            titleEl.style.filter = blurCss;
            titleEl.style.transform = `translate(-50%, -100%) translateX(${slideX}px)`;
          }
        }

        if (kindEl) {
          if (!captionVisible) {
            if (kindEl.style.visibility !== 'hidden') {
              kindEl.style.opacity = '0';
              kindEl.style.visibility = 'hidden';
              kindEl.style.filter = 'none';
            }
          } else {
            kindEl.style.visibility = 'visible';
            kindEl.style.opacity = captionOpacity.toFixed(3);
            kindEl.style.filter = blurCss;
            kindEl.style.transform = `translate(-50%, 0px) translateX(${slideX}px)`;
          }
        }
      }
    };

    const wake = () => {
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    // Smooth entry spread animation when morphing from Grid -> Shelf
    const entryAnim = { progress: flipRectsRef.current ? 0 : 1 };
    let entryTween: gsap.core.Tween | null = null;
    if (flipRectsRef.current && !reduced) {
      flipRectsRef.current = null;
      entryActive = true;
      entryTween = gsap.to(entryAnim, {
        progress: 1,
        duration: 0.56,
        ease: 'power3.out',
        onComplete: () => {
          entryActive = false;
        },
      });
    } else {
      flipRectsRef.current = null;
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      let settled = false;
      if (!st.dragging && !wheelScrolling) {
        if (reduced) {
          st.pos = st.target;
          st.vel = 0;
          settled = true;
        } else {
          const accel = OMEGA * OMEGA * (st.target - st.pos) - 2 * OMEGA * st.vel;
          st.vel += accel * dt;
          st.pos += st.vel * dt;
          if (Math.abs(st.target - st.pos) < 0.0005 && Math.abs(st.vel) < 0.002) {
            st.pos = st.target;
            st.vel = 0;
            settled = true;
          }
        }
      }

      layoutShelf();

      if (settled && !entryActive) {
        raf = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const onDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0 || activeProject) return;
      window.clearTimeout(wheelTimer);
      wheelScrolling = false;
      st.dragging = true;
      st.dragDist = 0;
      st.dragStartPos = st.pos;
      st.lastX = e.clientX;
      st.lastMoveT = performance.now();
      st.vel = 0;
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (!st.dragging) return;
      const now = performance.now();
      const dt = Math.max(0.004, (now - st.lastMoveT) / 1000);
      const dx = e.clientX - st.lastX;
      st.lastX = e.clientX;
      st.lastMoveT = now;
      st.dragDist += Math.abs(dx);
      if (st.dragDist < 6) return;

      const dragScale = Math.max(140, st.reach * 0.9);
      const deltaIdx = -dx / dragScale;
      st.pos += deltaIdx;
      st.target = st.pos;
      st.vel = 0.65 * st.vel + 0.35 * (deltaIdx / dt);
      wake();
    };

    const onUp = () => {
      if (!st.dragging) return;
      st.dragging = false;
      const recent = performance.now() - st.lastMoveT <= 90;
      const projected = recent ? st.pos + st.vel * 0.22 : st.pos;
      const clamped = Math.max(st.dragStartPos - 3, Math.min(st.dragStartPos + 3, projected));
      st.target = Math.round(clamped);
      wake();
    };

    const onWheel = (e: WheelEvent) => {
      if (activeProject) return;
      e.preventDefault();
      let raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) raw *= 40;
      else if (e.deltaMode === 2) raw *= 800;
      if (Math.abs(raw) < 0.5) return;

      wheelScrolling = true;
      st.vel = 0;
      st.pos += raw / WHEEL_DIVISOR;
      st.target = st.pos;
      wake();

      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        wheelScrolling = false;
        st.target = Math.round(st.pos);
        wake();
      }, WHEEL_SNAP_MS);
    };

    const onKey = (e: KeyboardEvent) => {
      if (activeProject) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        wheelScrolling = false;
        st.target = Math.round(st.target) + 1;
        wake();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        wheelScrolling = false;
        st.target = Math.round(st.target) - 1;
        wake();
      } else if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'A') return;
        e.preventDefault();
        setActiveProject(PROJECTS[modIndex(Math.round(st.target), COUNT)]);
      }
    };

    const onWakeEvent = () => wake();
    const onResize = () => {
      measureShelf();
      layoutShelf();
    };

    measureShelf();
    layoutShelf();
    if (entryActive || Math.abs(st.target - st.pos) > 0.0005) wake();

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('pg-shelf-wake', onWakeEvent);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wheelTimer);
      entryTween?.kill();
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('pg-shelf-wake', onWakeEvent);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mode, activeProject]);

  const handleShelfCardClick = useCallback((index: number, project: ExploreProject) => {
    const st = shelfStateRef.current;
    if (st.dragDist > 8) {
      st.dragDist = 0;
      return;
    }
    const d = wrapDelta(index, st.pos, COUNT);
    if (Math.abs(d) < 0.45) {
      setActiveProject(project);
    } else {
      st.target = Math.round(st.pos + d);
      shelfStageRef.current?.dispatchEvent(new Event('pg-shelf-wake'));
    }
  }, []);

  // Responsive slider bounds: mobile 1..3 (3 ticks), desktop 2..6 (5 ticks matching David Theophine)
  const minCols = isMobile ? 1 : 2;
  const maxCols = isMobile ? 3 : 6;
  const tickValues = isMobile ? [1, 2, 3] : [2, 3, 4, 5, 6];
  const sliderPct = ((cols - minCols) / (maxCols - minCols)) * 100;

  return (
    <>
      {createPortal(
        <div
          className={s.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Playground — Multidisciplinary Works"
          data-playground-open="true"
          data-view-cursor-allow="true"
          data-lenis-prevent
        >
          <button type="button" className={s.closeBtn} onClick={onClose} aria-label="Close Playground">
            <span />
            <span />
          </button>

      {/* Controls Row: [Grid | Shelf] Segmented Pill + Collapsible Columns Density Slider */}
      <div className={s.controlsWrap}>
        <div className={s.controlsRow}>
          <div className={s.segmented} data-mode={mode} role="tablist" aria-label="Playground view mode">
            <span className={s.segThumb} aria-hidden="true" />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'grid'}
              data-active={mode === 'grid' ? 'true' : undefined}
              className={s.segBtn}
              onClick={() => handleModeSwitch('grid')}
            >
              <svg className={s.segIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="5.2" height="5.2" rx="1.4" fill="currentColor" />
                <rect x="8.8" y="2" width="5.2" height="12" rx="1.4" fill="currentColor" />
                <rect x="2" y="8.8" width="5.2" height="5.2" rx="1.4" fill="currentColor" />
              </svg>
              <span>Grid</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'shelf'}
              data-active={mode === 'shelf' ? 'true' : undefined}
              className={s.segBtn}
              onClick={() => handleModeSwitch('shelf')}
            >
              <svg className={s.segIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="5" y="2.2" width="6" height="11.6" rx="1.5" fill="currentColor" />
                <rect x="1.8" y="3.8" width="2.2" height="8.4" rx="1" fill="currentColor" opacity="0.65" />
                <rect x="12" y="3.8" width="2.2" height="8.4" rx="1" fill="currentColor" opacity="0.65" />
              </svg>
              <span>Shelf</span>
            </button>
          </div>

          <div className={s.sliderCollapse} data-hidden={mode === 'shelf' ? 'true' : undefined}>
            <div className={s.sliderBox}>
              <div className={s.sliderTrack}>
                <div className={s.sliderFill} style={{ width: `${sliderPct}%` }} />
                <div className={s.sliderTicks} aria-hidden="true">
                  {tickValues.map((val) => (
                    <span key={val} className={s.sliderTick} data-filled={val <= cols ? 'true' : undefined} />
                  ))}
                </div>
                <div className={s.sliderThumb} style={{ left: `${sliderPct}%` }} />
              </div>

              <input
                type="range"
                className={s.sliderInput}
                min={minCols}
                max={maxCols}
                step={1}
                value={cols}
                aria-label="Grid columns density"
                onChange={(e) => handleColsChange(Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      </div>

      {/* GRID VIEW — Dense Bento Layout with FLIP Zoom */}
      {mode === 'grid' ? (
        <>
          <div className={s.gridScroll} data-lenis-prevent>
            <div ref={gridRef} className={s.bentoGrid}>
              {PROJECTS.map((project) => {
                const isFeatured = Boolean(project.featured) && cols >= 3;
                return (
                  <button
                    key={project.id}
                    ref={(el) => {
                      if (el) gridCardRefs.current.set(project.id, el);
                      else gridCardRefs.current.delete(project.id);
                    }}
                    type="button"
                    className={s.gridCard}
                    data-view-cursor="true"
                    data-featured={isFeatured ? 'true' : undefined}
                    data-studio={project.studio ? 'true' : undefined}
                    onClick={() => setActiveProject(project)}
                    aria-label={`View ${project.title} concept`}
                  >
                    <img src={project.src} alt={project.title} className={s.gridImg} loading="lazy" decoding="async" />
                    <span className={s.cardBadges} aria-hidden="true">
                      <span className={s.cardPill}>{project.title}</span>
                      <span className={s.cardKindPill}>{project.kind}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className={s.bottomFade} aria-hidden="true" />
        </>
      ) : (
        /* SHELF VIEW — Exact David Theophine 3D Cover Flow Stage */
        <div
          ref={shelfStageRef}
          className={s.shelfStage}
          data-sheet-open={activeProject ? 'true' : undefined}
          aria-label="Interactive 3D project shelf"
        >
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              ref={(el) => {
                if (el) shelfCardRefs.current.set(project.id, el);
                else shelfCardRefs.current.delete(project.id);
              }}
              type="button"
              className={s.shelfCard}
              data-view-cursor="true"
              data-studio={project.studio ? 'true' : undefined}
              onClick={() => handleShelfCardClick(idx, project)}
              aria-label={`${project.title} — ${project.kind}`}
            >
              <img src={project.src} alt={project.title} className={s.shelfImg} decoding="async" draggable={false} />
            </button>
          ))}

          {PROJECTS.map((project) => (
            <p
              key={`t-${project.id}`}
              ref={(el) => {
                if (el) shelfTitleRefs.current.set(project.id, el);
                else shelfTitleRefs.current.delete(project.id);
              }}
              className={s.shelfHeaderLabel}
              aria-hidden="true"
            >
              {project.title}
            </p>
          ))}

          {PROJECTS.map((project) => (
            <p
              key={`k-${project.id}`}
              ref={(el) => {
                if (el) shelfKindRefs.current.set(project.id, el);
                else shelfKindRefs.current.delete(project.id);
              }}
              className={s.shelfFooterLabel}
              aria-hidden="true"
            >
              {project.kind}
            </p>
          ))}
        </div>
      )}
    </div>,
    document.body
  )}

      {/* Draggable Project Concept Bottom Sheet rendered in its own top-level body portal */}
      {activeProject &&
        createPortal(
          <ProjectConceptSheet project={activeProject} onClose={() => setActiveProject(null)} />,
          document.body
        )}
    </>
  );
}
