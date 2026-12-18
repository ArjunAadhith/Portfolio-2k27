'use client';

import { useEffect, useRef, useState } from 'react';
import ct from '@/styles/client-trust.module.css';
import { experience } from '@/lib/content';
import { gsap, ScrollTrigger, prefersReducedMotion, clamp01 } from '@/lib/motion';

function SplitWriteText({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <span className={ct.writeLine} aria-label={text}>
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} className={ct.writeWord} aria-hidden="true">
          {Array.from(word).map((ch, ci) => (
            <span key={`${wi}-${ci}`} className={ct.writeChar} data-trust-char="true">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function ExperienceTrust() {
  const rootRef = useRef<HTMLElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const dustProgressRef = useRef(0);
  const [entryActive, setEntryActive] = useState(false);
  const [secondaryActive, setSecondaryActive] = useState(false);

  /* suho.studio-matched horizontal elliptical micro-particle dust field:
     dense lavender-blue (#99a8ff / #6f83f2) core behind DESIGNED tapering out
     into crisp charcoal/slate (#10100f / #2b3248) shimmering flecks */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = dustRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let vw = 1280;
    let vh = 800;
    let dpr = 1;
    let visible = false;
    let raf = 0;

    type Particle = {
      /** normalized ellipse offset (-1..1) */
      nx: number;
      ny: number;
      /** radial distance from center (0..1) */
      dist: number;
      size: number;
      alpha: number;
      speedX: number;
      speedY: number;
      phase: number;
      twinkleSpeed: number;
      isBlue: boolean;
    };

    // Deterministic seeded PRNG so the cloud distribution stays balanced and crisp
    let seed = 90210;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const particles: Particle[] = Array.from({ length: 340 }, () => {
      const a = rand() * Math.PI * 2;
      // Gaussian-like radial bias: denser core behind DESIGNED, tapering horizontally
      const r = Math.pow(rand(), 1.65);
      const nx = Math.cos(a) * r;
      const ny = Math.sin(a) * r * 0.42;
      const dist = Math.hypot(nx, ny / 0.42);
      const isBlue = dist < 0.56 ? rand() < 0.72 : rand() < 0.24;
      return {
        nx,
        ny,
        dist,
        size: 0.9 + rand() * 1.45,
        alpha: isBlue ? 0.22 + (1 - dist) * 0.52 : 0.14 + (1 - dist) * 0.34,
        speedX: (rand() - 0.5) * 0.018,
        speedY: (rand() - 0.5) * 0.014,
        phase: rand() * Math.PI * 2,
        twinkleSpeed: 1.4 + rand() * 2.6,
        isBlue,
      };
    });

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      vw = canvas.clientWidth || window.innerWidth;
      vh = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    const draw = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      const cx = vw * 0.5;
      const cy = vh * 0.485;
      const p = dustProgressRef.current;

      // Cloud subtly condenses & intensifies during the finale DESIGNED return (0.72..0.88)
      const condense = p > 0.7 ? clamp01((p - 0.7) / 0.14) : 0;
      const spreadScale = 1 - condense * 0.22;
      const rx = Math.min(vw * 0.44, 560) * spreadScale;
      const ry = Math.min(vh * 0.24, 210) * spreadScale;
      const boost = 1 + condense * 0.48;
      const t = now * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const driftX = Math.sin(t * 0.55 + pt.phase) * 9 + pt.speedX * Math.cos(t * 0.35 + pt.phase) * 140;
        const driftY = Math.cos(t * 0.48 + pt.phase * 1.3) * 6 + pt.speedY * Math.sin(t * 0.3 + pt.phase) * 90;
        const x = cx + pt.nx * rx + driftX;
        const y = cy + pt.ny * ry + driftY;
        const twinkle = 0.62 + 0.38 * Math.sin(t * pt.twinkleSpeed + pt.phase);
        ctx.globalAlpha = Math.min(0.88, pt.alpha * twinkle * boost);
        ctx.fillStyle = pt.isBlue ? '#8295ff' : '#1a1e2c';
        ctx.fillRect(x, y, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(draw);
        } else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      io.disconnect();
    };
  }, []);

  /* Exact suho.studio #clients choreography:
     1. Per-character left-to-right scrubbed wave ("Teams I've" -> "DESIGNED" -> "with.")
     2. 4 Primary corner cards enter staggered around settled statement
     3. Context lines split vertically (-18% / +18%) & fade out while DESIGNED dims to watermark (0.22, scale 0.968)
        and corner cards spread outward as dual opposing vertical marquee rails run
     4. DESIGNED swells back to full contrast (opacity 1, scale 1) with condensed blue/charcoal dust cloud
     5. Upward dark sky curtain wipe into #contact */
  useEffect(() => {
    if (prefersReducedMotion()) {
      setEntryActive(true);
      setSecondaryActive(true);
      return;
    }
    const root = rootRef.current!;
    const stage = root.querySelector<HTMLElement>('[data-trust-stage]');
    const headingTop = root.querySelector<HTMLElement>('[data-trust-top]');
    const headingWord = root.querySelector<HTMLElement>('[data-trust-word]');
    const headingBottom = root.querySelector<HTMLElement>('[data-trust-bottom]');
    const chars = Array.from(root.querySelectorAll<HTMLElement>('[data-trust-char]'));
    const creators = Array.from(root.querySelectorAll<HTMLElement>('[data-trust-creator]'));
    const secondary = root.querySelector<HTMLElement>('[data-trust-secondary]');
    const curtain = curtainRef.current!;

    const ctx = gsap.context(() => {
      if (stage) gsap.set(stage, { autoAlpha: 0 });
      chars.forEach((ch) => {
        ch.style.opacity = '0';
        ch.style.transform = 'translate3d(0, 46%, 0)';
      });
      creators.forEach((el) => {
        gsap.set(el, { autoAlpha: 0, y: 24, scale: 0.94, filter: 'blur(6px)' });
        el.style.setProperty('--creator-reveal', '0');
      });
      if (secondary) gsap.set(secondary, { autoAlpha: 0 });
      gsap.set(curtain, { clipPath: 'inset(100% 0% 0% 0%)' });

      const totalChars = Math.max(1, chars.length);

      ScrollTrigger.create({
        id: 'clients',
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.55,
        onUpdate: (self) => {
          const p = self.progress;
          dustProgressRef.current = p;

          // Overlap handoff from #explore-more (-100vh margin-top on desktop; flush overlap on mobile)
          const isDesktop = window.innerWidth >= 1024;
          const active = isDesktop ? p >= 0.12 : p >= 0;
          setEntryActive(active);
          if (stage) {
            const stageAlpha = isDesktop ? (p < 0.12 ? 0 : clamp01((p - 0.12) / 0.05)) : clamp01(p / 0.035);
            stage.style.opacity = String(stageAlpha);
            stage.style.visibility = stageAlpha > 0.01 ? 'visible' : 'hidden';
          }

          // Phase 1: Exact suho.studio left-to-right per-character wave
          // Each char: opacity 0 -> 1, translateY((1 - opacity) * 46%)
          const waveStart = isDesktop ? 0.13 : 0.02;
          const waveSpan = isDesktop ? 0.17 : 0.22;
          const charWindow = 0.032;
          chars.forEach((ch, idx) => {
            const cStart = waveStart + (idx / totalChars) * (waveSpan - charWindow);
            const t = clamp01((p - cStart) / charWindow);
            // Smooth ease-out cubic for crisp letter settle
            const eased = 1 - Math.pow(1 - t, 2.2);
            ch.style.opacity = eased.toFixed(4);
            ch.style.transform = `translate3d(0, ${((1 - eased) * 46).toFixed(2)}%, 0)`;
          });

          // Phase 3: Context lines split vertically (-18% top / +18% bottom) & fade out (0.50 .. 0.58)
          const splitT = p < 0.5 ? 0 : clamp01((p - 0.5) / 0.08);
          const contextOpacity = 1 - splitT;
          if (headingTop) {
            headingTop.style.opacity = contextOpacity.toFixed(4);
            headingTop.style.transform = `translate3d(0, ${(-splitT * 18).toFixed(2)}%, 0)`;
          }
          if (headingBottom) {
            headingBottom.style.opacity = contextOpacity.toFixed(4);
            headingBottom.style.transform = `translate3d(0, ${(splitT * 18).toFixed(2)}%, 0)`;
          }

          // Center word (DESIGNED): full contrast -> watermark (0.22, scale 0.968) during marquee -> full return (1.0) before Contact
          if (headingWord) {
            const dimT = p < 0.5 ? 0 : clamp01((p - 0.5) / 0.08);
            const returnT = p < 0.72 ? 0 : clamp01((p - 0.72) / 0.09);
            const watermarkAmount = dimT * (1 - returnT);
            const wordOpacity = 1 - 0.78 * watermarkAmount;
            const wordScale = 1 - 0.032 * watermarkAmount;
            headingWord.style.opacity = wordOpacity.toFixed(4);
            headingWord.style.transform = `scale(${wordScale.toFixed(4)})`;
          }

          // Phase 2 & 3: 4 Primary corner cards enter staggered (0.27..0.46), then spread outward & exit (0.50..0.58)
          creators.forEach((el, i) => {
            const enterStart = 0.27 + i * 0.045;
            const enterT = clamp01((p - enterStart) / 0.08);
            const exitT = p > 0.5 ? clamp01((p - 0.5) / 0.08) : 0;
            const v = enterT * (1 - exitT);
            const isRight = el.dataset.side === 'right';
            const spreadX = (isRight ? 1 : -1) * exitT * 12;
            const scale = (0.95 + 0.05 * enterT) * (1 - exitT * 0.08);
            el.style.opacity = v.toFixed(4);
            el.style.visibility = v > 0.01 ? 'visible' : 'hidden';
            el.style.transform = `translate3d(${spreadX.toFixed(2)}%, ${((1 - enterT) * 20).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
            el.style.filter = `blur(${((1 - v) * 4.5).toFixed(2)}px)`;
            el.style.setProperty('--creator-reveal', v.toFixed(4));
          });

          // Flanking secondary marquee rails visible 0.55 .. 0.75
          const inSecondary = p >= 0.55 && p < 0.78;
          setSecondaryActive(inSecondary);
          if (secondary) {
            const secIn = clamp01((p - 0.55) / 0.055);
            const secOut = p > 0.71 ? clamp01(1 - (p - 0.71) / 0.055) : 1;
            const sv = secIn * secOut;
            secondary.style.opacity = sv.toFixed(4);
            secondary.style.visibility = sv > 0.01 ? 'visible' : 'hidden';
          }

          // Upward dark sky curtain wipe into #contact (0.81 .. 0.96)
          const wipe = clamp01((p - 0.81) / 0.15);
          const insetTop = Math.round((1 - wipe) * 1000) / 10;
          curtain.style.clipPath = `inset(${insetTop}% 0% 0% 0%)`;
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const renderGroup = (
    items: { name: string; reach: string; unit: string; logo: string }[],
    hidden?: boolean,
    keyPrefix = 'g'
  ) => (
    <ul key={keyPrefix} className={ct.secondaryGroup} aria-hidden={hidden || undefined}>
      {items.map((item, idx) => (
        <li key={`${keyPrefix}-${idx}`} className={ct.secondaryCard}>
          <div
            className={ct.secondaryPortrait}
            style={{
              background: '#fff',
              borderRadius: '4px',
              padding: '0.45rem',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 4px 16px rgba(16,16,15,0.06)',
            }}
          >
            <img src={item.logo} alt={hidden ? '' : item.name} style={{ objectFit: 'contain', width: '100%', height: '100%' }} loading="lazy" />
          </div>
          <div>
            <p className={ct.secondaryName}>{item.name}</p>
            <p className={ct.secondaryReach}>
              <strong>{item.reach}</strong>
              <span>{item.unit}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="clients"
      ref={rootRef}
      className={ct.trust}
      data-stage="pinned"
      data-entry={entryActive ? 'active' : 'idle'}
      data-nav-tone="light"
      data-scene="experience-trust"
      aria-label="Professional experience"
      style={{
        ['--trust-writing-extra-desktop' as string]: '0.5',
        ['--trust-writing-extra-compact' as string]: '0.5',
      }}
    >
      <div className={ct.stage} data-trust-stage="true">
        <div className={ct.dustField} aria-hidden="true">
          <canvas ref={dustRef} className={ct.dustCanvas} data-trust-dust="true" />
        </div>

        <div className={ct.statement}>
          <h2 className={ct.title}>
            <span data-trust-top="true">
              <SplitWriteText text={experience.headingContext[0]} />
            </span>
            <strong data-trust-word="true">
              <SplitWriteText text={experience.headingWord} />
            </strong>
            <span data-trust-bottom="true">
              <SplitWriteText text={experience.headingContext[1]} />
            </span>
          </h2>
        </div>

        {/* 4 Primary Verified Design Experiences */}
        <ul className={ct.creators}>
          {experience.primary.map((item, i) => (
            <li
              key={item.company}
              className={ct.creator}
              data-side={i === 1 || i === 3 ? 'right' : 'left'}
              data-trust-creator="true"
            >
              <div
                className={ct.creatorPortrait}
                style={{
                  background: '#ffffff',
                  borderRadius: '4px',
                  padding: '0.55rem',
                  display: 'grid',
                  placeItems: 'center',
                  boxShadow: '0 8px 22px rgba(16,16,15,0.07)',
                }}
              >
                <img
                  src={item.logo}
                  alt={item.company}
                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                  loading="lazy"
                />
              </div>
              <div className={ct.creatorIdentity}>
                <p className={ct.creatorName}>{item.company}</p>
                <p className={ct.creatorProof}>
                  <span className={ct.creatorCount}>{item.year}</span>
                  <span className={ct.creatorUnit}>
                    {item.role} · {item.type}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Secondary Flanking Marquee Rails: Shuffled Companies & Work Roles */}
        <aside className={ct.secondary} data-trust-secondary="true" data-active={secondaryActive} aria-label="Companies and work experience">
          <div className={ct.secondaryRail} data-side="left" data-direction="down">
            <div className={ct.secondaryTrack}>
              {renderGroup(experience.secondaryLeft, false, 'l0')}
              {renderGroup(experience.secondaryLeft, true, 'l1')}
              {renderGroup(experience.secondaryLeft, true, 'l2')}
            </div>
          </div>
          <div className={ct.secondaryRail} data-side="right" data-direction="up">
            <div className={ct.secondaryTrack}>
              {renderGroup(experience.secondaryRight, false, 'r0')}
              {renderGroup(experience.secondaryRight, true, 'r1')}
              {renderGroup(experience.secondaryRight, true, 'r2')}
            </div>
          </div>
        </aside>

        {/* Upward dark sky curtain transition into #contact */}
        <div ref={curtainRef} className={ct.contactCurtain} aria-hidden="true" />
      </div>
    </section>
  );
}
