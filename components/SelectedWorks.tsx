'use client';

import { useEffect, useRef, useState } from 'react';
import sw from '@/styles/selected-works.module.css';
import { projects, type Project } from '@/lib/content';
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToTarget, clamp01 } from '@/lib/motion';
import CaseStudyModal from './CaseStudyModal';

// ~2.15 screens per case study (scrub all 10 screens first, then glide right->left to next) + 0.7 screen tail
const RAIL_SCREENS = 13.6;
const REEL_END = 0.92;
const HOLD_RATIO = 0.78;

type Rect = { x: number; y: number; w: number; h: number };

export default function SelectedWorks() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clearanceRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const railHeadRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const [immersive, setImmersive] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeScreen, setActiveScreen] = useState(0);
  const [infoOpen, setInfoOpen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tail, setTail] = useState(false);
  const [cuePhase, setCuePhase] = useState<'invite' | 'keep' | 'play' | 'tail' | 'none'>('invite');
  const [box, setBox] = useState<Rect>({ x: 160, y: 140, w: 720, h: 405 });
  const [openedProject, setOpenedProject] = useState<Project | null>(null);

  const progressRef = useRef(0);
  const activeIdxRef = useRef(0);
  const activeScreenRef = useRef(0);
  const visibleRef = useRef(false);
  const boxRef = useRef<Rect>(box);

  useEffect(() => {
    if (prefersReducedMotion()) setImmersive(false);
  }, []);

  // Close info popover when changing active project
  useEffect(() => {
    setInfoOpen(false);
  }, [activeIndex]);

  // Close info popover on Escape or outside pointerdown
  useEffect(() => {
    if (!infoOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setInfoOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('[data-work-info]')) setInfoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [infoOpen]);

  // Exact arjunaadhith.com circular difference-blend VIEW ↗ cursor over the active Moviola banner
  useEffect(() => {
    if (!immersive) return;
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

    const inActiveBanner = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const b = boxRef.current;
      return {
        x,
        y,
        hit: x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h,
      };
    };

    const onMove = (e: PointerEvent) => {
      const { x, y, hit } = inActiveBanner(e);
      target.x = x;
      target.y = y;
      if (hit && !inside) {
        inside = true;
        pos.x = x;
        pos.y = y;
        pos.s = 0.4;
        target.s = 1;
        applyTransform();
        setHovering(true);
      } else if (!hit && inside) {
        inside = false;
        target.s = 0.4;
        setHovering(false);
      }
      if (!raf && (inside || Math.abs(target.s - pos.s) > 0.01)) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const onLeave = () => {
      inside = false;
      target.s = 0.4;
      setHovering(false);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, [immersive]);

  // Moviola canvas + ScrollTrigger: scrub ALL frames of current case study, THEN slide right -> left into next case study
  useEffect(() => {
    if (!immersive) return;
    const root = rootRef.current!;
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    // Lazy-load Moviola frames ONLY when approaching #work (prevents 50 concurrent image fetches during Hero boot!)
    let framesLoaded = false;
    const imgs: HTMLImageElement[][] = projects.map((p) => p.frames.map(() => new Image()));
    let dirty = true;

    const triggerLoadFrames = () => {
      if (framesLoaded) return;
      framesLoaded = true;
      projects.forEach((p, pi) => {
        p.frames.forEach((src, fi) => {
          const im = imgs[pi][fi];
          im.decoding = 'async';
          im.onload = () => {
            dirty = true;
          };
          im.src = src;
        });
      });
    };

    const preloadIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerLoadFrames();
          preloadIo.disconnect();
        }
      },
      { rootMargin: '1400px 0px' }
    );
    preloadIo.observe(root);

    let vw = 1280;
    let vh = 800;
    let dpr = 1;
    let raf = 0;
    let smoothTrack = 0;
    let lastDrawnFrameProg = -1;
    let lastDrawnSlot = -1;
    let tailRef = false;
    let cueRef: 'invite' | 'keep' | 'play' | 'tail' | 'none' = 'invite';

    const computeBox = () => {
      const clearH = clearanceRef.current?.offsetHeight || 96;
      const topReserve = Math.max(88, vh * 0.14);
      const bottomReserve = clearH + Math.max(96, vh * 0.12);
      const availH = Math.max(180, vh - topReserve - bottomReserve);
      const maxW = Math.min(vw * (vw < 768 ? 0.88 : 0.56), 760);
      let w = maxW;
      let h = w * (9 / 16);
      if (h > availH) {
        h = availH;
        w = h * (16 / 9);
      }
      const x = (vw - w) / 2;
      const y = topReserve + (availH - h) / 2;
      const next = { x, y, w, h };
      boxRef.current = next;
      setBox(next);
    };

    const resize = () => {
      dpr = Math.min(1.75, window.devicePixelRatio || 1);
      vw = stage.clientWidth || window.innerWidth;
      vh = stage.clientHeight || window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      dirty = true;
      computeBox();
    };
    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (img: HTMLImageElement, dx: number, dy: number, dw: number, dh: number) => {
      ctx.fillStyle = '#070910';
      ctx.fillRect(dx, dy, dw, dh);
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const dr = dw / dh;
      // Cover for landscape 16:9 covers; contain cleanly if a vertical/square slide would otherwise crop key UI text
      if (Math.abs(ir - dr) < 0.35) {
        let sx = 0,
          sy = 0,
          sw = img.naturalWidth,
          sh = img.naturalHeight;
        if (ir > dr) {
          sw = img.naturalHeight * dr;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / dr;
          sy = (img.naturalHeight - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      } else {
        let tw = dw;
        let th = dw / ir;
        if (th > dh) {
          th = dh;
          tw = dh * ir;
        }
        const tx = dx + (dw - tw) / 2;
        const ty = dy + (dh - th) / 2;
        ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, tx, ty, tw, th);
      }
    };

    /**
     * Exact reference Moviola phase math:
     * Each project i occupies [i/N, (i+1)/N] of reelNorm.
     * - For local in [0, HOLD_RATIO] (or [0, 1] on last project): pinned centered (track = i) while scrubbing 0 -> 1 through ALL frames of project i.
     * - For local in (HOLD_RATIO, 1] (projects 0..N-2): holds final frame of project i and smoothly slides track i -> i+1 (next project glides in from the right).
     */
    const evaluateMoviola = (p: number) => {
      const n = projects.length;
      const reelNorm = clamp01(p / REEL_END);
      const scaled = reelNorm * n;
      const slot = Math.min(n - 1, Math.floor(scaled));
      const local = slot === n - 1 ? clamp01(scaled - slot) : scaled - slot;
      const isLast = slot === n - 1;
      const holdSpan = isLast ? 1 : HOLD_RATIO;

      let track = slot;
      let frameProgress = 1;

      if (local <= holdSpan) {
        track = slot;
        frameProgress = clamp01(local / holdSpan);
      } else {
        const slideT = clamp01((local - holdSpan) / (1 - holdSpan));
        const eased = slideT * slideT * (3 - 2 * slideT);
        track = slot + eased;
        frameProgress = 1;
      }

      const displayIdx = Math.min(n - 1, Math.max(0, Math.round(track)));
      const inTransition = !isLast && local > holdSpan;
      const localProgressForRail = inTransition ? (displayIdx > slot ? 0 : 1) : frameProgress;

      return { slot, track, displayIdx, frameProgress, localProgressForRail };
    };

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (visibleRef.current) {
        const { slot, track, frameProgress } = evaluateMoviola(progressRef.current);

        const trackDelta = Math.abs(track - smoothTrack);
        if (trackDelta > 0.75) smoothTrack = track;
        else smoothTrack += (track - smoothTrack) * (1 - Math.exp(-18 * dt));

        // Skip redundant full-canvas redraw when stationary on the exact same frame
        if (!dirty && trackDelta < 0.0003 && Math.abs(frameProgress - lastDrawnFrameProg) < 0.0005 && slot === lastDrawnSlot) {
          raf = requestAnimationFrame(render);
          return;
        }
        dirty = false;
        lastDrawnFrameProg = frameProgress;
        lastDrawnSlot = slot;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#01040b';
        ctx.fillRect(0, 0, vw, vh);

        const b = boxRef.current;
        const gap = Math.max(28, vw * 0.068);
        const pitch = b.w + gap;

        for (let i = 0; i < projects.length; i++) {
          const dist = i - smoothTrack;
          if (Math.abs(dist) > 2.2) continue;
          const focus = Math.max(0, 1 - Math.abs(dist));
          const scale = 0.94 + 0.06 * focus;
          const cw = b.w * scale;
          const ch = b.h * scale;
          const cx = b.x + b.w / 2 + dist * pitch - cw / 2;
          const cy = b.y + b.h / 2 - ch / 2;

          ctx.save();
          ctx.beginPath();
          ctx.rect(cx, cy, cw, ch);
          ctx.clip();

          const frameSet = imgs[i];
          let frameIdx = 0;
          if (i < slot) {
            // Projects already finished to the left rest on their final frame
            frameIdx = frameSet.length - 1;
          } else if (i === slot) {
            // Current active project scrubs cleanly across ALL frames 0 .. len-1
            frameIdx = Math.min(frameSet.length - 1, Math.floor(frameProgress * frameSet.length));
          } else {
            // Upcoming projects peeking from the right show their cover frame (0)
            frameIdx = 0;
          }

          const chosen = frameSet[frameIdx]?.complete ? frameSet[frameIdx] : frameSet[0];
          drawFrame(chosen, cx, cy, cw, ch);

          // Dim off-center frames to keep center frame unmistakable (reference moviola look)
          const dim = 0.64 * (1 - focus);
          if (dim > 0.01) {
            ctx.fillStyle = `rgba(1, 4, 11, ${dim.toFixed(3)})`;
            ctx.fillRect(cx, cy, cw, ch);
          }

          // Subtle film vignette on active frame
          const grad = ctx.createRadialGradient(cx + cw / 2, cy + ch / 2, cw * 0.28, cx + cw / 2, cy + ch / 2, cw * 0.72);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, 'rgba(1,4,11,0.2)');
          ctx.fillStyle = grad;
          ctx.fillRect(cx, cy, cw, ch);

          ctx.restore();

          // Subtle hairline border around active frame
          ctx.strokeStyle = `rgba(243, 243, 239, ${(0.04 + 0.1 * focus).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1);
        }
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onToggle: (self) => {
        visibleRef.current = self.isActive || (self.progress > 0 && self.progress < 1);
      },
      onUpdate: (self) => {
        visibleRef.current = true;
        const p = self.progress;
        progressRef.current = p;

        const { displayIdx, frameProgress, localProgressForRail } = evaluateMoviola(p);
        if (displayIdx !== activeIdxRef.current) {
          activeIdxRef.current = displayIdx;
          setActiveIndex(displayIdx);
        }

        const totalFrames = projects[displayIdx]?.frames.length || 1;
        const screenIdx = Math.min(totalFrames - 1, Math.floor(localProgressForRail * totalFrames));
        if (screenIdx !== activeScreenRef.current) {
          activeScreenRef.current = screenIdx;
          setActiveScreen(screenIdx);
        }

        const isTail = p >= REEL_END + 0.01;
        if (isTail !== tailRef) {
          tailRef = isTail;
          setTail(isTail);
        }

        // Per-project horizontal scrub rail (0% -> 100% per case study, matching suho.studio)
        const railPct = isTail ? 1 : clamp01(localProgressForRail);
        if (railFillRef.current) railFillRef.current.style.transform = `scaleX(${railPct})`;
        if (railHeadRef.current) railHeadRef.current.style.left = `${railPct * 100}%`;

        const nextCue = isTail ? 'tail' : p < 0.025 && frameProgress < 0.15 ? 'invite' : 'keep';
        if (nextCue !== cueRef) {
          cueRef = nextCue;
          setCuePhase(nextCue);
        }
        dirty = true;
      },
    });

    const io = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
      if (e.isIntersecting) {
        triggerLoadFrames();
        dirty = true;
      }
    });
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      st.kill();
      io.disconnect();
      preloadIo.disconnect();
    };
  }, [immersive]);

  const current = projects[activeIndex] || projects[0];
  const effectiveCue = hovering && !tail ? 'play' : cuePhase;

  const openProject = (projIndex: number) => {
    const p = projects[projIndex];
    if (!p) return;
    setOpenedProject(p);
  };

  const jumpToProject = (idx: number) => {
    const root = rootRef.current;
    if (!root) return;
    const start = root.getBoundingClientRect().top + window.scrollY;
    const span = root.offsetHeight - window.innerHeight;
    const targetP = (idx / projects.length) * REEL_END + 0.002;
    scrollToTarget(start + span * targetP, false);
  };

  return (
    <>
      <section
        id="work"
        ref={rootRef}
        className={sw.works}
        data-nav-tone="dark"
        data-immersive={immersive}
        data-live={hovering && !tail}
        data-scene="selected-works"
        style={{ ['--rail-screens' as string]: String(RAIL_SCREENS) }}
        aria-label="Selected work"
      >
        <div ref={stageRef} className={sw.stage}>
          <div ref={clearanceRef} className={sw.clearance} aria-hidden="true" />

          {immersive ? (
            <>
              <canvas ref={canvasRef} className={sw.moviola} aria-hidden="true" />

              {/* Top-left aligned project discipline & interactive info popover */}
              <div
                className={sw.caption}
                data-work-info="true"
                style={{
                  left: `${box.x}px`,
                  top: `${Math.max(24, box.y - 54)}px`,
                  maxWidth: `${box.w}px`,
                }}
              >
                <div className={sw.infoControl}>
                  <button
                    type="button"
                    className={sw.infoTrigger}
                    aria-expanded={infoOpen}
                    aria-label={`About ${current.title}`}
                    onClick={() => setInfoOpen((v) => !v)}
                  >
                    <span className={sw.infoMark} aria-hidden="true">
                      i
                    </span>
                    <span>
                      {current.title} — {current.discipline}
                    </span>
                  </button>
                  {infoOpen && (
                    <div className={sw.infoDescription} role="region" aria-label={`${current.title} details`}>
                      <span className={sw.infoTooltipInner}>
                        {current.context}
                        <span
                          style={{
                            display: 'block',
                            marginTop: '0.45rem',
                            opacity: 0.62,
                            fontSize: 'var(--type-label)',
                            letterSpacing: 'var(--tracking-label)',
                            textTransform: 'uppercase',
                          }}
                        >
                          {current.credit}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive targets over active & peeking cards */}
              <div className={sw.targets}>
                <button
                  type="button"
                  className={`${sw.target} ${sw.targetActive}`}
                  style={{ left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px` }}
                  aria-label={`Open ${current.title} case study (${current.frames.length} screens)`}
                  onFocus={() => setHovering(true)}
                  onBlur={() => setHovering(false)}
                  onClick={() => openProject(activeIndex)}
                >
                  Open {current.title}
                </button>
                {activeIndex > 0 && (
                  <button
                    type="button"
                    className={sw.target}
                    style={{ left: 0, top: `${box.y}px`, width: `${Math.max(0, box.x - 16)}px`, height: `${box.h}px` }}
                    aria-label={`Previous project: ${projects[activeIndex - 1].title}`}
                    onClick={() => jumpToProject(activeIndex - 1)}
                  >
                    Previous project
                  </button>
                )}
                {activeIndex < projects.length - 1 && (
                  <button
                    type="button"
                    className={sw.target}
                    style={{
                      left: `${box.x + box.w + 16}px`,
                      top: `${box.y}px`,
                      width: `calc(100% - ${box.x + box.w + 16}px)`,
                      height: `${box.h}px`,
                    }}
                    aria-label={`Next project: ${projects[activeIndex + 1].title}`}
                    onClick={() => jumpToProject(activeIndex + 1)}
                  >
                    Next project
                  </button>
                )}
              </div>

              {/* Exact arjunaadhith.com circular difference-blend VIEW ↗ hover cursor */}
              <div
                ref={cursorRef}
                className={sw.csCursor}
                data-visible={hovering && !openedProject}
                aria-hidden="true"
              >
                <span className={sw.csCursorLabel}>
                  VIEW
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 11 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={sw.csCursorArrow}
                  >
                    <line x1="1" y1="10" x2="10" y2="1" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
                    <polyline
                      points="4,1 10,1 10,7"
                      fill="none"
                      stroke="#000"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              {/* Bottom horizontal per-project scrub rail */}
              <div
                className={sw.rail}
                data-beat={tail ? 'tail' : 'reel'}
                style={{ left: `${box.x}px`, top: `${box.y + box.h}px`, width: `${box.w}px` }}
              >
                <span className={sw.railLine}>
                  <span ref={railFillRef} className={sw.railFill} />
                  <span ref={railHeadRef} className={sw.railHead} />
                </span>
                <span className={sw.railClock}>
                  <span>
                    {tail
                      ? 'End of reel'
                      : `${String(activeIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')} · ${current.title}`}
                  </span>
                  <span className={sw.railTotal}>
                    {tail
                      ? `${String(projects.length).padStart(2, '0')} case studies`
                      : `${String(activeScreen + 1).padStart(2, '0')} / ${String(current.frames.length).padStart(2, '0')} screens`}
                  </span>
                </span>
              </div>

              {/* Bottom scroll / view cue */}
              <p
                className={sw.cue}
                data-phase={effectiveCue}
                style={{ left: `${box.x}px`, width: `${box.w}px`, top: `${box.y + box.h + 54}px` }}
                aria-hidden="true"
              >
                <span className={sw.cueGlyph}>
                  <svg className={sw.cueArrow} viewBox="0 0 14 20" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M7 2v14M2.5 11.5 7 16l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg className={sw.cuePlay} viewBox="0 0 14 20" fill="currentColor">
                    <path d="M3 5l9 5-9 5V5z" />
                  </svg>
                </span>
                <span className={sw.cueLabel}>
                  <span data-cue-copy="invite">
                    <span className={sw.cueMouse}>Scroll to explore case study</span>
                    <span className={sw.cueTouch}>Swipe to explore case study</span>
                  </span>
                  <span data-cue-copy="keep">
                    <span className={sw.cueMouse}>Keep scrolling</span>
                    <span className={sw.cueTouch}>Keep swiping</span>
                  </span>
                  <span data-cue-copy="play">Click to view full {current.title} case study</span>
                  <span data-cue-copy="tail">Design explorations</span>
                </span>
              </p>
            </>
          ) : (
            /* Reduced-motion / accessible static list fallback */
            <ul className={sw.list}>
              {projects.map((p, i) => (
                <li key={p.id} className={sw.listItem}>
                  <button type="button" className={sw.listButton} onClick={() => openProject(i)}>
                    <div className={sw.listDetails}>
                      <img src={p.cover} alt={p.title} className={sw.listPoster} style={{ objectFit: 'cover' }} loading="lazy" />
                      <div className={sw.listLine}>
                        <span className={sw.listDiscipline}>{p.title}</span>
                        <span className={sw.listTitle}>{p.discipline}</span>
                      </div>
                      <p className={sw.listContext}>{p.context}</p>
                      <p className={sw.listCredit}>{p.credit}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CaseStudyModal project={openedProject} onClose={() => setOpenedProject(null)} />
    </>
  );
}
