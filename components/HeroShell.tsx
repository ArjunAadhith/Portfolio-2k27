'use client';

import { useEffect, useRef, useState } from 'react';
import pre from '@/styles/preloader-experience.module.css';
import sanc from '@/styles/sanctuary-hero.module.css';
import ui from '@/styles/home-interface.module.css';
import { gsap, ScrollTrigger, markReady, prefersReducedMotion } from '@/lib/motion';
import { PortalRenderer } from '@/lib/portal-renderer';
import { SanctuaryRenderer } from '@/lib/sanctuary-renderer';
import { useSanctuaryAudio } from './AudioProvider';
import KeywordStage from './KeywordStage';
import ResumeModal from './ResumeModal';
import { profile } from '@/lib/content';

type Phase = 'booting' | 'loading' | 'rupturing' | 'holding' | 'diving' | 'dissolving' | 'arriving' | 'complete' | 'fallback';
const ACTIVE: Phase[] = ['diving', 'holding', 'dissolving', 'arriving', 'fallback', 'complete'];

function liveText(p: number) {
  if (p < 58) return 'Stabilizing the portal';
  if (p < 84) return 'Gathering energy';
  if (p < 100) return 'Rupture imminent';
  return 'Crossing over';
}

export default function HeroShell({ onActive }: { onActive: (a: boolean) => void }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const sceneCanvas = useRef<HTMLCanvasElement>(null);
  const portalCanvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>('booting');
  const [pct, setPct] = useState(0);
  const [overlay, setOverlay] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [walk, setWalk] = useState<'start' | 'walking' | 'complete'>('start');
  const [heroScrolling, setHeroScrolling] = useState(false);
  const { soundOn, audioSupported, toggleSound, sample, setProximity } = useSanctuaryAudio();
  const [resumeOpen, setResumeOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sanctuaryRef = useRef<SanctuaryRenderer | null>(null);
  const heroInViewRef = useRef(true);
  const active = ACTIVE.includes(phase);
  const heroRevealed = phase === 'dissolving' || phase === 'arriving' || phase === 'complete' || phase === 'fallback';
  const heroRevealedRef = useRef(heroRevealed);
  heroRevealedRef.current = heroRevealed;

  useEffect(() => onActive(active), [active, onActive]);

  // Quietly preload & decode resume preview image once hero is active so opening Resume has zero decode hitch
  useEffect(() => {
    if (!active) return;
    const img = new window.Image();
    img.src = '/media/about/resume-preview.webp';
    img.decode?.().catch(() => {});
  }, [active]);

  // nav pill hides while walking through the hero
  useEffect(() => {
    document.documentElement.dataset.heroScrolling = String(heroScrolling);
  }, [heroScrolling]);

  // Wake SanctuaryRenderer the exact instant the tornado begins tearing open to reveal our 3D hero hall
  useEffect(() => {
    sanctuaryRef.current?.setVisible(heroRevealed && heroInViewRef.current);
  }, [heroRevealed]);

  /* ---------- Sanctuary hero 3D WebGL + Web Audio reactive engine ---------- */
  // Paints frame 0 of our real 3D Hero hall immediately on mount, pauses continuous 3D frames
  // during the 0->100 vortex spin so 100% of GPU drives the tornado, then resumes live 3D motion
  // seamlessly as the tornado tears open (never showing any static reference fallback picture).
  useEffect(() => {
    let r: SanctuaryRenderer | null = null;
    const mobile = window.matchMedia('(max-aspect-ratio: 17/20)').matches;
    try {
      r = new SanctuaryRenderer(sceneCanvas.current!, mobile ? '/media/hero/hero-mobile.webp' : '/media/hero/hero-desktop.webp');
      r.focus = mobile ? [0.5, 0.56] : [0.5, 0.62];
      r.audioSampler = (t, dt) => sample(t, dt);
      r.onReady = () => setSceneReady(true);
      r.start();
      if (r.ready) setSceneReady(true);
      r.setVisible(heroRevealedRef.current && heroInViewRef.current);
      sanctuaryRef.current = r;
    } catch (err) {
      console.error('[SanctuaryRenderer] init failed:', err);
      r = null;
    }
    const shell = shellRef.current!;
    const st = ScrollTrigger.create({
      trigger: shell,
      start: 'top top',
      end: () => `+=${shell.offsetHeight - window.innerHeight}`,
      onUpdate: (self) => {
        if (r) r.walk = self.progress;
        setProximity(self.progress, self.isActive || self.progress < 0.98);
        const t = window.scrollY - self.start;
        const total = self.end - self.start;
        setWalk(t <= 0 ? 'start' : t < total - 1 ? 'walking' : 'complete');
        setHeroScrolling(self.isActive && window.scrollY > self.start + 2);
      },
      onLeave: () => {
        setHeroScrolling(false);
        setProximity(1, false);
      },
      onToggle: (self) => {
        const vis = self.isActive || self.progress < 1;
        heroInViewRef.current = vis;
        r?.setVisible(vis && heroRevealedRef.current);
        setProximity(self.progress, vis);
      },
    });
    const io = new IntersectionObserver(
      ([e]) => {
        heroInViewRef.current = e.isIntersecting;
        r?.setVisible(e.isIntersecting && heroRevealedRef.current);
      },
      { threshold: 0 }
    );
    io.observe(shell);
    return () => {
      sanctuaryRef.current = null;
      st.kill();
      io.disconnect();
      r?.destroy();
      // Keep ambient music playing seamlessly when navigating to /about
      setProximity(0.45, false);
    };
  }, [sample, setProximity]);

  /* ---------- Hero -> About exit (pinned, scrubbed) ---------- */
  useEffect(() => {
    const shell = shellRef.current!;
    const inner = innerRef.current!;
    const back = inner.querySelector('[data-depth=back]');
    const front = inner.querySelector('[data-depth=front]');
    const ctx = gsap.context(() => {
      const aboutInner = document.querySelector('[data-about-inner]') as HTMLElement | null;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: shell, start: 'bottom bottom', end: '+=100%', scrub: 1.4, pin: shell, pinSpacing: false, anticipatePin: 1 },
      });
      tl.fromTo(inner, { clipPath: 'circle(150% at 50% 50%)', scale: 1, filter: 'blur(0px)', autoAlpha: 1 }, { clipPath: 'circle(0% at 50% 50%)', scale: 1.1, filter: 'blur(14px)', autoAlpha: 0, ease: 'power2.in' }, 0);
      if (back) tl.fromTo(back, { scale: 1, yPercent: 0 }, { scale: 1.06, yPercent: -2, ease: 'power1.in' }, 0);
      if (front) tl.fromTo(front, { scale: 1, yPercent: 0, autoAlpha: 1 }, { scale: 1.34, yPercent: -12, autoAlpha: 0, ease: 'power2.in' }, 0);
      if (aboutInner)
        tl.fromTo(
          aboutInner,
          { scale: 1.12, filter: 'blur(10px)', autoAlpha: 0.15 },
          {
            scale: 1,
            filter: 'blur(0px)',
            autoAlpha: 1,
            ease: 'power2.out',
            onUpdate() {
              aboutInner.dataset.ghost = String(Number(gsap.getProperty(aboutInner, 'opacity')) < 0.5);
            },
          },
          0.12
        );
    });
    return () => ctx.revert();
  }, []);

  /* ---------- Portal intro sequence ---------- */
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const arrivingViaTransition =
      document.documentElement.dataset.pageTransition === 'active' ||
      Boolean(window.location.hash && window.location.hash !== '#top');

    // Skip the portal preloader cleanly when returning from /about to /#about or /#contact
    if (arrivingViaTransition) {
      setPct(100);
      setPhase('complete');
      setOverlay(false);
      markReady();
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    let renderer: PortalRenderer | null = null;
    const state = { progress: 0, rupture: 0, palette: 0, dive: 0, dissolve: 0 };
    let lastPct = -1;
    const sync = () => {
      const t = Math.round(100 * Math.min(1, Math.max(0, state.progress)));
      if (t !== lastPct) {
        lastPct = t;
        setPct(t);
      }
      if (renderer) Object.assign(renderer.state, state);
    };
    const finish = () => {
      markReady();
      requestAnimationFrame(() => {
        renderer?.destroy();
        renderer = null;
        setPhase('complete');
        setOverlay(false);
        ScrollTrigger.refresh();
      });
    };
    if (reduced) {
      setPct(100);
      setPhase('arriving');
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.15, onComplete: finish });
      return;
    }
    const runFallback = () => {
      renderer?.destroy();
      renderer = null;
      setPhase('fallback');
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(state, { progress: 1, rupture: 1, palette: 1, duration: 0.5, ease: 'sine.inOut', onUpdate: sync });
      tl.to(overlayRef.current, { opacity: 0, duration: 0.62, ease: 'power2.out' }, 0.12);
      tl.call(() => setPhase('arriving'), [], 0.28);
    };
    try {
      renderer = new PortalRenderer(portalCanvas.current!);
      renderer.start();
    } catch {
      runFallback();
      return;
    }
    let started = false;
    const fallbackTimer = window.setTimeout(() => {
      if (!started) runFallback();
    }, 900);
    let tl: gsap.core.Timeline | null = null;
    renderer.onFirstFrame = () => {
      started = true;
      window.clearTimeout(fallbackTimer);
      setPhase('loading');
      tl = gsap.timeline({ onComplete: finish });
      tl.to(state, { progress: 0.38, duration: 0.75, ease: 'power1.out', onUpdate: sync }, 0);
      tl.to(state, { palette: 1, duration: 1.45, ease: 'sine.inOut', onUpdate: sync }, 0.15);
      tl.to(state, { rupture: 0.32, duration: 0.72, ease: 'sine.inOut', onUpdate: sync, onStart: () => setPhase('rupturing') }, 0.55);
      tl.to(state, { progress: 0.66, duration: 0.55, ease: 'sine.inOut', onUpdate: sync }, 0.75);
      tl.to(state, { progress: 0.89, duration: 0.42, ease: 'power1.inOut', onUpdate: sync }, 1.3);
      tl.to(state, { progress: 1, rupture: 1, duration: 0.36, ease: 'power3.in', onUpdate: sync }, 1.72);
      tl.to(state, { dive: 1, duration: 0.46, ease: 'power2.in', onUpdate: sync, onStart: () => setPhase('diving') }, 1.96);
      tl.call(
        () => {
          setPct(100);
          setPhase('holding');
        },
        [],
        2.08
      );
      tl.to(state, { dissolve: 1, duration: 0.82, ease: 'power2.inOut', onUpdate: sync, onStart: () => setPhase('dissolving') }, 2.12);
      tl.call(() => {
        state.dissolve = 1;
        sync();
        renderer?.flushFinalFrame();
        renderer?.suspend();
        setPhase('arriving');
      }, [], 2.94);
      tl.to(overlayRef.current, { opacity: 0, duration: 0.18, ease: 'none' }, 2.96);
    };
    return () => {
      window.clearTimeout(fallbackTimer);
      tl?.kill();
      renderer?.destroy();
    };
  }, []);

  const startCueVisible = active && walk === 'start';

  return (
    <>
      <div ref={shellRef} className={pre.shell} data-phase={phase} data-scene="hero" data-hero-animation="sanctuary">
        <div className={pre.arrival} aria-hidden="true">
          <div ref={innerRef} className={pre.arrivalScale} data-hero-inner="true">
            <div className={sanc.scene} data-effect-state={sceneReady ? 'ready' : 'waiting'} data-depth="back" aria-hidden="true">
              <canvas ref={sceneCanvas} className={sanc.canvas} tabIndex={-1} />
            </div>
            <div className={ui.interface} data-active={active} data-depth="front">
              <div className={ui.heroCopy}>
                <div className={ui.heroText}>
                  <h1 className={ui.title}>
                    <span className={ui.name}>{profile.heroName}.</span>
                    <span className={ui.role}>{profile.role}</span>
                  </h1>
                  <p className={ui.focus}>
                    <span className={ui.focusOriginal}>
                      <span className={ui.focusLead}>{profile.focusLead}</span>
                      <KeywordStage
                        words={profile.keywords}
                        active={active}
                        className={ui.keywordStage}
                        wordClassName={ui.keywordWord}
                        baselineClassName={ui.keywordBaseline}
                      />
                    </span>
                  </p>
                  <p className={`${ui.scrollCue} ${ui.startScrollCue}`} data-visible={startCueVisible} aria-hidden="true">
                    <svg viewBox="0 0 12 20" aria-hidden="true">
                      <path d="M6 2v14M2 12l4 4 4-4" />
                    </svg>
                    <span className={ui.scrollCueMouse}>Scroll to explore</span>
                    <span className={ui.scrollCueTouch}>Swipe to explore</span>
                  </p>
                </div>
              </div>
              <div className={ui.heroTopActions} data-active={active}>
                <button
                  type="button"
                  className={ui.resumeButton}
                  aria-label="Preview and download resume"
                  onClick={() => setResumeOpen(true)}
                >
                  <svg className={ui.resumeIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4 2.25h5.25L12.5 5.5v8.25a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75V3A.75.75 0 0 1 4 2.25Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinejoin="round"
                    />
                    <path d="M9 2.5V5.75h3.25M5.75 8.5h4.5M5.75 11h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                  <span>Resume</span>
                </button>
                {audioSupported && (
                  <button
                    type="button"
                    className={ui.soundToggle}
                    data-active={active}
                    data-playing={soundOn}
                    aria-pressed={soundOn}
                    aria-label={soundOn ? 'Mute ambient reactive audio' : 'Enable ambient reactive audio'}
                    onClick={toggleSound}
                  >
                    <span className={ui.soundBars} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
                  </button>
                )}
              </div>
              <p className={`${ui.edgeCredit} ${ui.madeBy}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.6 2.5 4 5.5 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.5-4-9s1.4-6.5 4-9Z" />
                </svg>
                <span>Arjun Aadhith · © 2027</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className={`${ui.scrollCue} ${ui.walkScrollCue}`} data-visible={heroScrolling && walk === 'walking'} aria-hidden="true">
        <span className={ui.scrollCueMouse}>Keep scrolling</span>
        <span className={ui.scrollCueTouch}>Keep swiping</span>
        <svg viewBox="0 0 12 20" aria-hidden="true">
          <path d="M6 2v14M2 12l4 4 4-4" />
        </svg>
      </p>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      {overlay && (
        <div ref={overlayRef} className={pre.overlay} data-phase={phase} data-preloader-overlay="true">
          {phase === 'fallback' && <div className={pre.fallbackPortal} />}
          <canvas ref={portalCanvas} className={pre.canvas} data-portal-canvas="true" tabIndex={-1} />
          <div className={pre.hud} role="progressbar" aria-label="Portal intro sequence" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <span className={pre.percentage}>{String(pct).padStart(3, '0')}%</span>
            <span className={pre.visuallyHidden} aria-live="polite">
              {liveText(pct)}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
