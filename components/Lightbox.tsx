'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import s from './Lightbox.module.css';
import { gsap, lockScroll, unlockScroll } from '@/lib/motion';
import { usePageTransition } from './PageTransition';

export type LightboxItem = { src: string; alt: string; label?: string; href?: string };
type OpenArgs = {
  items: LightboxItem[];
  origin?: HTMLElement | null;
  caption?: string;
  context?: string;
  href?: string;
  ctaLabel?: string;
  ctaHref?: string;
  index?: number;
  hideBar?: boolean;
  hideCount?: boolean;
  cleanFrame?: boolean;
  studioStage?: boolean;
  frameRadius?: string;
  viewCursorRedirect?: boolean;
  autoPlayMs?: number;
};
const Ctx = createContext<{ open: (a: OpenArgs) => void }>({ open: () => {} });
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [args, setArgs] = useState<OpenArgs | null>(null);
  const [index, setIndex] = useState(0);
  const [navDir, setNavDir] = useState<-1 | 0 | 1>(0);
  const [viewCursorVisible, setViewCursorVisible] = useState(false);
  const { transitionTo } = usePageTransition();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const viewCursorRef = useRef<HTMLDivElement>(null);
  const originRect = useRef<DOMRect | null>(null);
  const closing = useRef(false);

  const open = useCallback((a: OpenArgs) => {
    originRect.current = a.origin ? a.origin.getBoundingClientRect() : null;
    setIndex(a.index ?? 0);
    setNavDir(0);
    setViewCursorVisible(false);
    setArgs(a);
  }, []);

  const stepSlide = useCallback((dir: -1 | 1) => {
    setArgs((current) => {
      if (!current || current.items.length <= 1) return current;
      const len = current.items.length;
      setNavDir(dir);
      setIndex((i) => (i + dir + len) % len);
      return current;
    });
  }, []);

  useEffect(() => {
    if (!args) return;
    const dialog = dialogRef.current!;
    const frame = frameRef.current!;
    if (!dialog.open) dialog.showModal();
    lockScroll();
    document.documentElement.style.overflow = 'hidden';

    gsap.fromTo(backdropRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.38, ease: 'power2.out' });
    if (closeBtnRef.current) {
      gsap.fromTo(
        closeBtnRef.current,
        { autoAlpha: 0, scale: 0.78, rotate: -45 },
        { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.46, delay: 0.1, ease: 'power3.out', clearProps: 'transform' }
      );
    }
    if (prevBtnRef.current) {
      gsap.fromTo(
        prevBtnRef.current,
        { autoAlpha: 0, x: -26 },
        { autoAlpha: 1, x: 0, duration: 0.48, delay: 0.12, ease: 'power3.out', clearProps: 'transform' }
      );
    }
    if (nextBtnRef.current) {
      gsap.fromTo(
        nextBtnRef.current,
        { autoAlpha: 0, x: 26 },
        { autoAlpha: 1, x: 0, duration: 0.48, delay: 0.12, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    const o = originRect.current;
    const r = frame.getBoundingClientRect();
    // Use uniform proportional scale only (never non-uniform scaleX/scaleY distortion)
    if (o && r.width > 40 && r.height > 40) {
      const uniformScale = Math.min(0.92, Math.max(0.24, Math.min(o.width / r.width, o.height / r.height)));
      gsap.fromTo(
        frame,
        {
          x: o.left + o.width / 2 - (r.left + r.width / 2),
          y: o.top + o.height / 2 - (r.top + r.height / 2),
          scale: uniformScale,
          autoAlpha: 0.65,
        },
        { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 0.56, ease: 'power3.out' }
      );
    } else {
      gsap.fromTo(frame, { autoAlpha: 0, scale: 0.92, y: 14 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.44, ease: 'power3.out' });
    }
  }, [args]);

  const item = args?.items[index];
  const itemHref = item?.href || args?.href;
  const redirectEnabled = Boolean(args?.viewCursorRedirect && itemHref);
  const isInternalHref = Boolean(itemHref && itemHref.startsWith('/'));

  /* Circular difference-blend VIEW ↗ cursor inside Lightbox when redirectEnabled is active */
  useEffect(() => {
    if (!redirectEnabled) return;
    const frame = frameRef.current;
    const cursor = viewCursorRef.current;
    if (!frame || !cursor) return;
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

    const isOverControl = (el: EventTarget | null) =>
      el instanceof HTMLElement && Boolean(el.closest('button'));

    const updateTarget = (e: PointerEvent) => {
      const r = frame.getBoundingClientRect();
      target.x = Math.min(r.width, Math.max(0, e.clientX - r.left));
      target.y = Math.min(r.height, Math.max(0, e.clientY - r.top));
    };

    const enter = (e: PointerEvent) => {
      updateTarget(e);
      if (isOverControl(e.target)) {
        inside = false;
        target.s = 0.4;
        setViewCursorVisible(false);
        return;
      }
      inside = true;
      pos.x = target.x;
      pos.y = target.y;
      pos.s = 0.4;
      target.s = 1;
      applyTransform();
      setViewCursorVisible(true);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const move = (e: PointerEvent) => {
      updateTarget(e);
      if (isOverControl(e.target)) {
        if (inside) {
          inside = false;
          target.s = 0.4;
          setViewCursorVisible(false);
        }
      } else if (!inside) {
        inside = true;
        target.s = 1;
        setViewCursorVisible(true);
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const leave = () => {
      inside = false;
      target.s = 0.4;
      setViewCursorVisible(false);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    frame.addEventListener('pointerenter', enter);
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      frame.removeEventListener('pointerenter', enter);
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerleave', leave);
    };
  }, [args, redirectEnabled]);

  const close = useCallback(() => {
    if (!args || closing.current) return;
    closing.current = true;
    setViewCursorVisible(false);
    const frame = frameRef.current!;
    const r = frame.getBoundingClientRect();
    const o = originRect.current;
    const done = () => {
      dialogRef.current?.close();
      document.documentElement.style.overflow = '';
      unlockScroll();
      closing.current = false;
      setArgs(null);
    };
    gsap.to(backdropRef.current, { autoAlpha: 0, duration: 0.36, ease: 'power2.inOut' });
    if (closeBtnRef.current) {
      gsap.to(closeBtnRef.current, { autoAlpha: 0, scale: 0.8, duration: 0.24, ease: 'power2.in' });
    }
    if (prevBtnRef.current) {
      gsap.to(prevBtnRef.current, { autoAlpha: 0, x: -20, duration: 0.24, ease: 'power2.in' });
    }
    if (nextBtnRef.current) {
      gsap.to(nextBtnRef.current, { autoAlpha: 0, x: 20, duration: 0.24, ease: 'power2.in' });
    }
    if (o && r.width > 40 && r.height > 40) {
      const uniformScale = Math.min(0.92, Math.max(0.24, Math.min(o.width / r.width, o.height / r.height)));
      gsap.to(frame, {
        x: o.left + o.width / 2 - (r.left + r.width / 2),
        y: o.top + o.height / 2 - (r.top + r.height / 2),
        scale: uniformScale,
        autoAlpha: 0,
        duration: 0.42,
        ease: 'power3.inOut',
        onComplete: done,
      });
    } else {
      gsap.to(frame, { autoAlpha: 0, scale: 0.94, duration: 0.32, ease: 'power2.in', onComplete: done });
    }
  }, [args]);

  useEffect(() => {
    if (!args) return;
    const len = args.items.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (len > 1 && e.key === 'ArrowRight') stepSlide(1);
      if (len > 1 && e.key === 'ArrowLeft') stepSlide(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [args, close, stepSlide]);

  // Seamless auto-advance (e.g. every 3000ms) resetting cleanly whenever index changes
  useEffect(() => {
    if (!args?.autoPlayMs || args.items.length <= 1) return;
    const id = window.setTimeout(() => {
      stepSlide(1);
    }, args.autoPlayMs);
    return () => window.clearTimeout(id);
  }, [args, index, stepSlide]);

  // Preload adjacent slides so continuous arrow stepping & auto-advance have zero flicker
  useEffect(() => {
    if (!args || args.items.length <= 1) return;
    const len = args.items.length;
    const nextSrc = args.items[(index + 1) % len]?.src;
    const prevSrc = args.items[(index - 1 + len) % len]?.src;
    [nextSrc, prevSrc].forEach((src) => {
      if (src) {
        const img = new window.Image();
        img.src = src;
      }
    });
  }, [args, index]);

  const navigateInternal = useCallback(
    (href: string) => {
      setViewCursorVisible(false);
      transitionTo(href, {
        label: href === '/about' ? 'About Me' : undefined,
        onCovered: () => {
          dialogRef.current?.close();
          document.documentElement.style.overflow = '';
          unlockScroll();
          closing.current = false;
          setArgs(null);
        },
      });
    },
    [transitionTo]
  );

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {args &&
        createPortal(
          <dialog
            ref={dialogRef}
            className={s.dialog}
            data-lenis-prevent
            onCancel={(e) => {
              e.preventDefault();
              close();
            }}
            aria-label={args.caption || item?.alt || 'Media viewer'}
          >
            <div ref={backdropRef} className={s.backdrop} onClick={close} />

            {/* External Close Button — positioned cleanly outside the image */}
            <button ref={closeBtnRef} type="button" className={s.close} onClick={close} aria-label="Close">
              <span className={s.closeLines} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>

            {/* External Left / Right Navigation Arrows — positioned outside the image for unobstructed viewing */}
            {args.items.length > 1 && (
              <>
                <button
                  ref={prevBtnRef}
                  type="button"
                  className={`${s.nav} ${s.prev}`}
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous image"
                >
                  <span className={s.navGlyph} aria-hidden="true">
                    <svg className={`${s.navSvg} ${s.navSvgPrimary}`} viewBox="0 0 28 28" fill="none">
                      <path d="M22 14H6M12.5 7.5L6 14L12.5 20.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg className={`${s.navSvg} ${s.navSvgSecondary}`} viewBox="0 0 28 28" fill="none">
                      <path d="M22 14H6M12.5 7.5L6 14L12.5 20.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <button
                  ref={nextBtnRef}
                  type="button"
                  className={`${s.nav} ${s.next}`}
                  onClick={() => stepSlide(1)}
                  aria-label="Next image"
                >
                  <span className={s.navGlyph} aria-hidden="true">
                    <svg className={`${s.navSvg} ${s.navSvgPrimary}`} viewBox="0 0 28 28" fill="none">
                      <path d="M6 14H22M15.5 7.5L22 14L15.5 20.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg className={`${s.navSvg} ${s.navSvgSecondary}`} viewBox="0 0 28 28" fill="none">
                      <path d="M6 14H22M15.5 7.5L22 14L15.5 20.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              </>
            )}

            <div className={s.stage} data-has-nav={args.items.length > 1 ? 'true' : undefined}>
              <div
                ref={frameRef}
                className={s.frame}
                data-clean={args.cleanFrame ? 'true' : undefined}
                data-studio={args.studioStage ? 'true' : undefined}
                data-no-bar={args.hideBar ? 'true' : undefined}
                style={
                  args.frameRadius
                    ? ({ ['--frame-radius' as string]: args.frameRadius } as React.CSSProperties)
                    : undefined
                }
              >
                {item &&
                  (redirectEnabled ? (
                    <a
                      key={item.src}
                      href={itemHref}
                      target={isInternalHref ? undefined : '_blank'}
                      rel={isInternalHref ? undefined : 'noopener noreferrer'}
                      onClick={
                        isInternalHref
                          ? (e) => {
                              e.preventDefault();
                              navigateInternal(itemHref!);
                            }
                          : undefined
                      }
                      className={s.mediaLink}
                      aria-label={`Open ${item.alt}`}
                    >
                      <img src={item.src} alt={item.alt} className={s.media} data-dir={navDir} decoding="async" draggable={false} />
                    </a>
                  ) : (
                    <img key={item.src} src={item.src} alt={item.alt} className={s.media} data-dir={navDir} decoding="async" />
                  ))}

                {redirectEnabled && (
                  <div ref={viewCursorRef} className={s.viewCursor} data-visible={viewCursorVisible} aria-hidden="true">
                    <span className={s.viewCursorLabel}>
                      VIEW
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 11 11"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={s.viewCursorArrow}
                      >
                        <line x1="1" y1="10" x2="10" y2="1" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
                        <polyline points="4,1 10,1 10,7" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                )}
              </div>

              {!args.hideBar && (args.caption || args.context || args.ctaHref || (!redirectEnabled && itemHref) || (!args.hideCount && args.items.length > 1)) && (
                <div className={s.bar}>
                  <div className={s.meta}>
                    {args.caption && <p className={s.caption}>{item?.label || args.caption}</p>}
                    {args.context && <p className={s.context}>{args.context}</p>}
                    {args.ctaHref && args.ctaLabel && (
                      <button type="button" className={s.ctaPrompt} onClick={() => navigateInternal(args.ctaHref!)}>
                        <span>{args.ctaLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    )}
                  </div>
                  <div className={s.actions}>
                    {!args.hideCount && args.items.length > 1 && (
                      <span className={s.count}>
                        {String(index + 1).padStart(2, '0')} / {String(args.items.length).padStart(2, '0')}
                      </span>
                    )}
                    {!redirectEnabled && itemHref && (
                      <a className={s.link} href={itemHref} target="_blank" rel="noopener noreferrer">
                        View project ↗
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </dialog>,
          document.body
        )}
    </Ctx.Provider>
  );
}
