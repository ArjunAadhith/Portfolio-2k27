'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import s from './PageTransition.module.css';
import { gsap, ScrollTrigger, getLenis, prefersReducedMotion } from '@/lib/motion';

export type TransitionOptions = {
  label?: string;
  eyebrow?: string;
  onCovered?: () => void;
};

type TransitionContextValue = {
  transitionTo: (href: string, opts?: TransitionOptions) => void;
  isTransitioning: boolean;
};

const PageTransitionContext = createContext<TransitionContextValue>({
  transitionTo: () => {},
  isTransitioning: false,
});

export const usePageTransition = () => useContext(PageTransitionContext);

const COLUMNS = [0, 1, 2, 3, 4];

function normalizePath(href: string) {
  const clean = href.split('#')[0].split('?')[0];
  return clean === '' ? '/' : clean;
}

function defaultLabelFor(href: string) {
  const path = normalizePath(href);
  if (path === '/about') return 'About Me';
  if (href.includes('#about')) return 'About';
  if (href.includes('#contact')) return 'Contact';
  return 'Portfolio';
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const colsRef = useRef<(HTMLDivElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const hairlineRef = useRef<HTMLSpanElement>(null);

  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('About Me');
  const [eyebrow, setEyebrow] = useState('Arjun Aadhith');

  const phaseRef = useRef<'idle' | 'entering' | 'waiting' | 'exiting'>('idle');
  const targetPathRef = useRef<string | null>(null);
  const targetHashRef = useRef<string>('');
  const fallbackTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Warmly prefetch sibling route immediately so clicking has zero network fetch stall
  useEffect(() => {
    if (pathname === '/') router.prefetch('/about');
    else if (pathname === '/about') router.prefetch('/');
  }, [pathname, router]);

  const openTopLayer = useCallback(() => {
    const el = overlayRef.current as (HTMLDivElement & { showPopover?: () => void }) | null;
    if (!el) return;
    try {
      if (typeof el.showPopover === 'function' && !el.matches(':popover-open')) {
        el.showPopover();
      }
    } catch {
      // Fallback to z-index: 99999
    }
  }, []);

  const closeTopLayer = useCallback(() => {
    const el = overlayRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
    if (!el) return;
    try {
      if (typeof el.hidePopover === 'function' && el.matches(':popover-open')) {
        el.hidePopover();
      }
    } catch {
      // Ignore
    }
  }, []);

  const revealOut = useCallback(() => {
    if (phaseRef.current !== 'waiting') return;
    phaseRef.current = 'exiting';
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }

    const cols = colsRef.current.filter(Boolean) as HTMLDivElement[];
    const eb = eyebrowRef.current;
    const ti = titleRef.current;
    const hl = hairlineRef.current;

    // Notify newly mounted route right as the 5 ribbons begin peeling upward
    window.dispatchEvent(new CustomEvent('page-transition:reveal'));

    tlRef.current?.kill();
    const tl = gsap.timeline({
      onComplete: () => {
        phaseRef.current = 'idle';
        targetPathRef.current = null;
        targetHashRef.current = '';
        setActive(false);
        closeTopLayer();
        document.documentElement.dataset.pageTransition = 'idle';
      },
    });
    tlRef.current = tl;

    if (hl) {
      tl.to(hl, { scaleX: 0, transformOrigin: '100% 50%', opacity: 0, duration: 0.24, ease: 'power3.in' }, 0);
    }
    if (ti) {
      tl.to(ti, { y: 0, yPercent: -115, opacity: 0, duration: 0.3, ease: 'power3.in', force3D: true }, 0.02);
    }
    if (eb) {
      tl.to(eb, { y: 0, yPercent: -115, opacity: 0, duration: 0.26, ease: 'power3.in', force3D: true }, 0.04);
    }

    // 5 staggered ribbons glide continuously upward via GPU translate3d
    tl.to(
      cols,
      {
        y: 0,
        yPercent: -102,
        duration: 0.62,
        ease: 'expo.inOut',
        force3D: true,
        stagger: { each: 0.042, from: 'center' },
      },
      0.12
    );
  }, [closeTopLayer]);

  /* Settle new route + WebGL compile cleanly behind the 5 solid ribbons before peeling upward at 60fps */
  useEffect(() => {
    if (phaseRef.current !== 'waiting') return;
    if (targetPathRef.current && pathname === targetPathRef.current) {
      let raf1 = 0;
      let raf2 = 0;

      const jumpToHash = () => {
        const hash = targetHashRef.current;
        if (!hash) {
          getLenis()?.scrollTo(0, { immediate: true, force: true });
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          return;
        }
        const el = document.querySelector<HTMLElement>(hash);
        if (!el) return;
        const y = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + 2));
        getLenis()?.scrollTo(y, { immediate: true, force: true });
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        ScrollTrigger.update();
      };

      raf1 = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        jumpToHash();
        settleTimerRef.current = window.setTimeout(() => {
          jumpToHash();
          raf2 = requestAnimationFrame(() => {
            revealOut();
          });
        }, 180);
      });

      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
        if (settleTimerRef.current !== null) {
          window.clearTimeout(settleTimerRef.current);
          settleTimerRef.current = null;
        }
      };
    }
  }, [pathname, revealOut]);

  const transitionTo = useCallback(
    (href: string, opts?: TransitionOptions) => {
      const targetPath = normalizePath(href);
      const hashIdx = href.indexOf('#');
      const targetHash = hashIdx >= 0 ? href.slice(hashIdx) : '';

      if (prefersReducedMotion()) {
        opts?.onCovered?.();
        router.push(href);
        return;
      }

      if (phaseRef.current !== 'idle') return;
      phaseRef.current = 'entering';
      targetPathRef.current = targetPath;
      targetHashRef.current = targetHash;

      setLabel(opts?.label ?? defaultLabelFor(href));
      setEyebrow(opts?.eyebrow ?? 'Arjun Aadhith');
      document.documentElement.dataset.pageTransition = 'active';

      // Set exact starting transforms BEFORE making overlay visible (zero flash frame or residual offset!)
      const cols = colsRef.current.filter(Boolean) as HTMLDivElement[];
      const eb = eyebrowRef.current;
      const ti = titleRef.current;
      const hl = hairlineRef.current;
      tlRef.current?.kill();
      gsap.set(cols, { x: 0, y: 0, yPercent: 102, scaleY: 1, force3D: true });
      if (eb) gsap.set(eb, { x: 0, y: 0, yPercent: 115, opacity: 0, force3D: true });
      if (ti) gsap.set(ti, { x: 0, y: 0, yPercent: 115, opacity: 0, force3D: true });
      if (hl) gsap.set(hl, { scaleX: 0, transformOrigin: '0% 50%', opacity: 0 });

      setActive(true);
      openTopLayer();
      router.prefetch(targetPath);

      requestAnimationFrame(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            phaseRef.current = 'waiting';
            opts?.onCovered?.();
            if (targetPath === pathname) {
              if (targetHash) {
                const el = document.querySelector<HTMLElement>(targetHash);
                if (el) {
                  const y = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + 2));
                  getLenis()?.scrollTo(y, { immediate: true, force: true });
                  window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
                }
              }
              settleTimerRef.current = window.setTimeout(() => revealOut(), 160);
            } else {
              router.push(href, { scroll: false });
              fallbackTimerRef.current = window.setTimeout(() => {
                revealOut();
              }, 1500);
            }
          },
        });
        tlRef.current = tl;

        // 5 staggered obsidian ribbons sweep seamlessly upward from bottom -> full coverage
        tl.to(
          cols,
          {
            y: 0,
            yPercent: 0,
            duration: 0.56,
            ease: 'expo.inOut',
            force3D: true,
            stagger: { each: 0.04, from: 'center' },
          },
          0
        );
        if (eb) {
          tl.to(eb, { y: 0, yPercent: 0, opacity: 1, duration: 0.34, ease: 'power3.out', force3D: true }, 0.28);
        }
        if (ti) {
          tl.to(ti, { y: 0, yPercent: 0, opacity: 1, duration: 0.42, ease: 'power4.out', force3D: true }, 0.31);
        }
        if (hl) {
          tl.to(hl, { scaleX: 1, opacity: 1, duration: 0.38, ease: 'power3.inOut' }, 0.36);
        }
        tl.to({}, { duration: 0.1 });
      });
    },
    [openTopLayer, pathname, revealOut, router]
  );

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
      if (fallbackTimerRef.current !== null) window.clearTimeout(fallbackTimerRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, []);

  return (
    <PageTransitionContext.Provider value={{ transitionTo, isTransitioning: active }}>
      {children}
      <div
        ref={overlayRef}
        popover="manual"
        className={s.overlay}
        data-active={active}
        data-page-transition-overlay="true"
        aria-hidden="true"
      >
        <div className={s.columns}>
          {COLUMNS.map((i) => (
            <div
              key={i}
              ref={(el) => {
                colsRef.current[i] = el;
              }}
              className={s.column}
            />
          ))}
        </div>
        <div className={s.centerpiece}>
          <span className={s.eyebrowMask}>
            <span ref={eyebrowRef} className={s.eyebrow}>
              {eyebrow}
            </span>
          </span>
          <span className={s.titleMask}>
            <span ref={titleRef} className={s.title}>
              {label}
            </span>
          </span>
          <span ref={hairlineRef} className={s.hairline} />
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}
