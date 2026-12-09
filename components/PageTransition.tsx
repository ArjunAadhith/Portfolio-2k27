'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import s from './PageTransition.module.css';
import { gsap, prefersReducedMotion } from '@/lib/motion';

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
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const openTopLayer = useCallback(() => {
    const el = overlayRef.current as (HTMLDivElement & { showPopover?: () => void }) | null;
    if (!el) return;
    try {
      if (typeof el.showPopover === 'function' && !el.matches(':popover-open')) {
        el.showPopover();
      }
    } catch {
      // Ignore browsers without popover API; fixed z-index 99999 handles stacking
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

    const cols = colsRef.current.filter(Boolean) as HTMLDivElement[];
    const eb = eyebrowRef.current;
    const ti = titleRef.current;
    const hl = hairlineRef.current;

    // Notify newly mounted page (e.g. AboutPageView) right as the curtain starts peeling open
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
      tl.to(ti, { yPercent: -115, opacity: 0, duration: 0.3, ease: 'power3.in' }, 0.02);
    }
    if (eb) {
      tl.to(eb, { yPercent: -115, opacity: 0, duration: 0.26, ease: 'power3.in' }, 0.04);
    }

    tl.set(cols, { transformOrigin: '50% 0%' }, 0.14);
    tl.to(
      cols,
      {
        scaleY: 0,
        duration: 0.62,
        ease: 'expo.inOut',
        stagger: { each: 0.042, from: 'center' },
      },
      0.14
    );
  }, [closeTopLayer]);

  /* Trigger seamless curtain peel-open once Next.js mounts the destination pathname */
  useEffect(() => {
    if (phaseRef.current !== 'waiting') return;
    if (targetPathRef.current && pathname === targetPathRef.current) {
      // Wait 2 frames so the new route paints cleanly beneath the obsidian veil before peeling up
      let raf1 = 0;
      let raf2 = 0;
      raf1 = requestAnimationFrame(() => {
        if (targetHashRef.current) {
          const el = document.querySelector(targetHashRef.current);
          if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        } else {
          window.scrollTo(0, 0);
        }
        raf2 = requestAnimationFrame(() => {
          revealOut();
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
  }, [pathname, revealOut]);

  const transitionTo = useCallback(
    (href: string, opts?: TransitionOptions) => {
      const targetPath = normalizePath(href);
      const hashIdx = href.indexOf('#');
      const targetHash = hashIdx >= 0 ? href.slice(hashIdx) : '';

      // Reduced motion or already on same path without hash -> instant clean navigation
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
      setActive(true);
      document.documentElement.dataset.pageTransition = 'active';

      // Prefetch destination immediately while curtains sweep in
      router.prefetch(targetPath);

      requestAnimationFrame(() => {
        openTopLayer();
        const cols = colsRef.current.filter(Boolean) as HTMLDivElement[];
        const eb = eyebrowRef.current;
        const ti = titleRef.current;
        const hl = hairlineRef.current;

        tlRef.current?.kill();
        gsap.set(cols, { scaleY: 0, transformOrigin: '50% 100%' });
        if (eb) gsap.set(eb, { yPercent: 115, opacity: 0 });
        if (ti) gsap.set(ti, { yPercent: 115, opacity: 0 });
        if (hl) gsap.set(hl, { scaleX: 0, transformOrigin: '0% 50%', opacity: 0 });

        const tl = gsap.timeline({
          onComplete: () => {
            phaseRef.current = 'waiting';
            // Close any open modal/lightbox invisibly behind the solid curtain
            opts?.onCovered?.();
            if (targetPath === pathname) {
              if (targetHash) {
                const el = document.querySelector(targetHash);
                if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
              }
              window.setTimeout(() => revealOut(), 160);
            } else {
              router.push(href);
              // Safety fallback so curtain can never get stuck even on slow hydration
              fallbackTimerRef.current = window.setTimeout(() => {
                revealOut();
              }, 1400);
            }
          },
        });
        tlRef.current = tl;

        // 5 staggered obsidian ribbons sweep seamlessly upward
        tl.to(
          cols,
          {
            scaleY: 1,
            duration: 0.56,
            ease: 'expo.inOut',
            stagger: { each: 0.04, from: 'center' },
          },
          0
        );
        if (eb) {
          tl.to(eb, { yPercent: 0, opacity: 1, duration: 0.34, ease: 'power3.out' }, 0.28);
        }
        if (ti) {
          tl.to(ti, { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power4.out' }, 0.31);
        }
        if (hl) {
          tl.to(hl, { scaleX: 1, opacity: 1, duration: 0.38, ease: 'power3.inOut' }, 0.36);
        }
        // Subtle 140ms hold so the editorial centerpiece breathes cleanly before route reveal
        tl.to({}, { duration: 0.14 });
      });
    },
    [openTopLayer, pathname, revealOut, router]
  );

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
      if (fallbackTimerRef.current !== null) window.clearTimeout(fallbackTimerRef.current);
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
