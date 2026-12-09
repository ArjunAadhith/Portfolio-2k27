'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import s from '@/styles/home-interface.module.css';
import g from '@/styles/glass-slice-transition.module.css';
import { gsap, ScrollTrigger, scrollToTarget } from '@/lib/motion';

type SectionKey = 'home' | 'about' | 'work' | 'shorts' | 'personal' | 'explore' | 'clients' | 'contact';
const LABELS: Record<SectionKey, string> = {
  home: 'Home',
  about: 'About',
  work: 'Work',
  shorts: 'Explorations',
  personal: 'Off the Clock',
  explore: 'Explore More',
  clients: 'Experience',
  contact: 'Contact',
};
const MENU: { key: SectionKey; target: string }[] = [
  { key: 'about', target: '#about' },
  { key: 'work', target: '#work' },
  { key: 'shorts', target: '#shorts' },
  { key: 'personal', target: '#personal-films' },
  { key: 'explore', target: '#explore-more' },
  { key: 'clients', target: '#clients' },
];

function fnv(str: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function SlotLabel({ text, line }: { text: string; line: number }) {
  const chars = useMemo(() => {
    const arr = Array.from(text);
    const order = arr.map((_, i) => i).sort((a, b) => fnv(`${text}:${a}`) - fnv(`${text}:${b}`));
    const rank: number[] = [];
    order.forEach((idx, r) => (rank[idx] = r));
    return arr.map((c, i) => ({ c, i, rank: rank[i] }));
  }, [text]);
  const words: (typeof chars)[] = [[]];
  chars.forEach((ch) => (ch.c === ' ' ? words.push([]) : words[words.length - 1].push(ch)));
  return (
    <span className={s.slotLabel} aria-hidden="true">
      {words.map((w, wi) => (
        <span key={wi} className={s.slotWord}>
          {w.map((ch) => (
            <span key={ch.i} className={s.slotWindow} data-menu-character="true" data-line={line} data-order={ch.rank}>
              <span className={s.slotGlyph} style={{ transitionDelay: `${22 * ch.i}ms` }}>
                <span>{ch.c}</span>
                <span>{ch.c}</span>
              </span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function Navigation({ active }: { active: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [section, setSection] = useState<SectionKey>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [open, setOpen] = useState(false);
  const [heroScrolling, setHeroScrolling] = useState(false);
  const [footerEnd, setFooterEnd] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => setMounted(true), []);

  // mirror hero walk state
  useEffect(() => {
    const html = document.documentElement;
    const mo = new MutationObserver(() => setHeroScrolling(html.dataset.heroScrolling === 'true'));
    mo.observe(html, { attributes: true, attributeFilter: ['data-hero-scrolling'] });
    return () => mo.disconnect();
  }, []);

  // section tracking
  useEffect(() => {
    if (!mounted) return;
    const order: [SectionKey, string, string][] = [
      ['about', '#about', 'top bottom'],
      ['work', '#work', 'top center'],
      ['shorts', '#shorts', 'top center'],
      ['personal', '#personal-edits', 'top -20%'],
      ['explore', '#explore-more', 'top center'],
      ['clients', '#clients', 'top -56%'],
      ['contact', '#contact', 'top 35%'],
    ];
    const triggers: ScrollTrigger[] = [];
    const id = window.setTimeout(() => {
      order.forEach(([key, sel, start], i) => {
        const el = document.querySelector(sel);
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start,
            end: 'bottom center',
            refreshPriority: -1,
            onEnter: () => setSection(key),
            onEnterBack: () => setSection(key),
            onLeaveBack: () => setSection(i === 0 ? 'home' : order[i - 1][0]),
          })
        );
      });
      const marker = document.querySelector('[data-navigation-exit-marker]') as HTMLElement | null;
      if (marker)
        triggers.push(
          ScrollTrigger.create({
            trigger: marker,
            start: () => `top bottom-=${Math.max(0, marker.offsetHeight - 24)}px`,
            onEnter: () => setFooterEnd(true),
            onLeaveBack: () => setFooterEnd(false),
          })
        );
      ScrollTrigger.refresh();
    }, 300);
    return () => {
      window.clearTimeout(id);
      triggers.forEach((t) => t.kill());
    };
  }, [mounted]);

  // nav theme: sample what's behind the pill ONLY on scroll/resize (throttled, zero 60fps forced reflows!)
  useEffect(() => {
    let lastCheck = 0;
    let pendingTimer = 0;

    const sampleTone = () => {
      const shell = shellRef.current;
      if (!shell) return;
      // Use fixed bottom-center pill coordinates directly (avoids shell.getBoundingClientRect() layout thrash!)
      const x = window.innerWidth * 0.5;
      const y = Math.max(24, window.innerHeight - 64);
      const stack = document.elementsFromPoint(x, y);
      let t: 'dark' | 'light' = 'dark';
      for (const el of stack) {
        if (shell.contains(el)) continue;
        const tone = (el as HTMLElement).closest('[data-nav-tone]') as HTMLElement | null;
        if (tone) {
          t = tone.dataset.navTone === 'light' ? 'light' : 'dark';
          break;
        }
      }
      setTheme((prev) => (prev === t ? prev : t));
    };

    const scheduleSample = () => {
      const now = performance.now();
      if (now - lastCheck >= 90) {
        lastCheck = now;
        sampleTone();
      } else if (!pendingTimer) {
        pendingTimer = window.setTimeout(() => {
          pendingTimer = 0;
          lastCheck = performance.now();
          sampleTone();
        }, 95);
      }
    };

    sampleTone();
    window.addEventListener('scroll', scheduleSample, { passive: true });
    window.addEventListener('resize', scheduleSample, { passive: true });
    return () => {
      window.clearTimeout(pendingTimer);
      window.removeEventListener('scroll', scheduleSample);
      window.removeEventListener('resize', scheduleSample);
    };
  }, []);

  // menu timeline
  useEffect(() => {
    if (!mounted || !panelRef.current) return;
    const panel = panelRef.current;
    const chars = Array.from(panel.querySelectorAll<HTMLElement>('[data-menu-character]'));
    const cta = panel.querySelector('[data-menu-cta]');
    const tl = gsap.timeline({ paused: true });
    tl.set(panel, { autoAlpha: 1 }, 0);
    tl.fromTo(
      chars,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.46,
        ease: 'sine.out',
        stagger: (i, el) => 0.11 * Number((el as HTMLElement).dataset.line) + 0.03 * Number((el as HTMLElement).dataset.order),
      },
      0.18
    );
    if (cta) tl.fromTo(cta, { autoAlpha: 0, y: 4 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' }, 0.21);
    menuTl.current = tl;
    return () => {
      tl.kill();
    };
  }, [mounted]);

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (open) tl.timeScale(1).play();
    else tl.timeScale(3).reverse();
  }, [open]);

  useEffect(() => setOpen(false), [section]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  /** glass slice transition, then an instant jump */
  const go = useCallback((target: string) => {
    if (busy.current) return;
    setOpen(false);
    const root = transitionRef.current;
    const resolveTop = () => {
      if (target === '#personal-films') {
        const st = ScrollTrigger.getById('personal-card');
        if (st) return st.end + 0.15 * window.innerHeight;
      }
      if (target === '#work') {
        const panel = ScrollTrigger.getById('universe-panel');
        if (panel) return panel.end + 2;
      }
      const el = document.querySelector(target) as HTMLElement | null;
      if (!el) return 0;
      if (target === '#about') return el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 0.02;
      if (target === '#clients') {
        const st = ScrollTrigger.getById('clients');
        if (st) return st.start + (st.end - st.start) * 0.08;
      }
      return el.getBoundingClientRect().top + window.scrollY;
    };
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scrollToTarget(resolveTop());
      return;
    }
    busy.current = true;
    const slices = Array.from(root.querySelectorAll<HTMLElement>('[data-slice]'));
    const veil = root.querySelector('[data-veil]');
    const frost = root.querySelectorAll('[data-frost]');
    root.dataset.state = 'active';
    gsap.set(slices, { yPercent: (i) => (i % 2 ? 104 : -104) });
    const tl = gsap.timeline({
      onComplete: () => {
        root.dataset.state = 'idle';
        busy.current = false;
      },
    });
    tl.to(veil, { opacity: 1, duration: 0.2 }, 0);
    tl.to(slices, { yPercent: 0, duration: 0.62, stagger: 0.052, ease: 'power3.inOut' }, 0);
    tl.to(frost, { opacity: 0.62, duration: 0.3 }, 0.24);
    tl.call(() => scrollToTarget(resolveTop()), [], 0.82);
    tl.to(frost, { opacity: 0.42, duration: 0.2 }, 0.86);
    tl.to(slices, { yPercent: (i) => (i % 2 ? -104 : 104), duration: 0.56, stagger: 0.048, ease: 'power3.inOut' }, 0.9);
    tl.to(veil, { opacity: 0, duration: 0.3 }, 1.3);
  }, []);

  if (!mounted) return null;

  const navTheme = section === 'home' || section === 'contact' ? 'dark' : theme;

  return createPortal(
    <>
      <nav
        ref={shellRef}
        className={s.navigationShell}
        aria-label="Primary"
        data-active={active}
        data-section={section}
        data-menu-open={open}
        data-nav-theme={navTheme}
        data-hero-scrolling={heroScrolling}
        data-footer-end={footerEnd}
      >
        <div className={s.navigationFrame}>
          <div className={s.menuViewport}>
            <div ref={panelRef} className={s.menuPanel} id="site-menu" aria-hidden={!open}>
              <ul className={s.menuList}>
                {MENU.map((m, i) => (
                  <li key={m.key} data-current={section === m.key}>
                    <a
                      href={m.target}
                      aria-label={LABELS[m.key]}
                      onClick={(e) => {
                        e.preventDefault();
                        go(m.target);
                      }}
                      tabIndex={open ? 0 : -1}
                    >
                      <span className="sr-only">{LABELS[m.key]}</span>
                      <SlotLabel text={LABELS[m.key]} line={i} />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                className={s.menuCta}
                data-menu-cta="true"
                href="#contact"
                tabIndex={open ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  go('#contact');
                }}
              >
                <span className={s.ctaText}>Get in touch</span>
              </a>
            </div>
          </div>
          <div className={s.navigation}>
            <a
              className={s.wordmark}
              href="#top"
              aria-label="Arjun Aadhith — back to top"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                scrollToTarget(0, false);
              }}
            >
              <span className={s.logoSwap}>
                <span className={s.eyeLogo} aria-hidden="true">
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '50%',
                      width: '1.55rem',
                      height: '1.55rem',
                      transform: 'translateY(-50%)',
                      background: 'currentColor',
                      WebkitMask: 'url(/media/about/logo.webp) center/contain no-repeat',
                      mask: 'url(/media/about/logo.webp) center/contain no-repeat',
                    }}
                  />
                </span>
                <span className={s.signatureLogo} aria-hidden="true">
                  <span
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      fontFamily: 'Unkempt, cursive',
                      fontWeight: 700,
                      fontSize: '1.18rem',
                      letterSpacing: '-.01em',
                      whiteSpace: 'nowrap',
                      color: 'currentColor',
                    }}
                  >
                    Arjun
                  </span>
                  <span className={s.signatureTip} />
                </span>
              </span>
            </a>
            <a
              className={s.currentPage}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                const m = MENU.find((x) => x.key === section);
                if (section === 'home') scrollToTarget(0, false);
                else if (section === 'contact') go('#contact');
                else if (m) go(m.target);
              }}
            >
              {LABELS[section]}
            </a>
            <button
              type="button"
              className={s.menuButton}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <div ref={transitionRef} className={g.transition} data-state="idle" aria-hidden="true">
        <span className={g.veil} data-veil="true" />
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={g.slice} data-direction={i % 2 ? 'up' : 'down'}>
            <span className={g.surface} data-slice="true">
              <span className={g.frost} data-frost="true" />
            </span>
          </span>
        ))}
      </div>
    </>,
    document.body
  );
}
