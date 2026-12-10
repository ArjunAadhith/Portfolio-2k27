'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Lenis from 'lenis';
import s from '@/styles/about-page.module.css';
import { aboutPage } from '@/lib/content';
import { gsap, ScrollTrigger, getLenis, isCoarse, prefersReducedMotion } from '@/lib/motion';
import About3DBackdrop from './About3DBackdrop';
import { usePageTransition } from './PageTransition';
import { useSanctuaryAudio } from './AudioProvider';

export default function AboutPageView() {
  const pageRef = useRef<HTMLDivElement>(null);
  const trailLayerRef = useRef<HTMLDivElement>(null);
  const { transitionTo } = usePageTransition();
  const { soundOn, audioSupported, toggleSound, setProximity } = useSanctuaryAudio();

  // Keep ambient soundtrack warmly audible while exploring More About Me
  useEffect(() => {
    setProximity(0.45, false);
  }, [setProximity]);

  const handleNavClick = (href: string, label?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    transitionTo(href, { label });
  };

  const zohoIdx = Math.max(
    0,
    aboutPage.experiences.findIndex((e) => e.company.toLowerCase().includes('zoho'))
  );
  const [openIdx, setOpenIdx] = useState<number | null>(zohoIdx);

  // Cursor-trail refs for Beyond Design
  const lastSpawnRef = useRef({ x: -999, y: -999 });
  const hobbyIdxRef = useRef(0);
  const zCounterRef = useRef(1);

  /* 1. Preload Beyond Design hobby images quietly so cursor-trail spawns are instant */
  useEffect(() => {
    aboutPage.beyond.gallery.forEach((item) => {
      const img = new window.Image();
      img.src = item.src;
    });
  }, []);

  /* 2. Smooth Lenis scroll on desktop + native hardware momentum scroll on touch/mobile + 3D GSAP ScrollTrigger */
  useEffect(() => {
    // Always unlock native scrolling on mount (fixes mobile scroll freeze caused by lenis-stopped)
    document.documentElement.classList.remove('lenis-stopped');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    window.scrollTo(0, 0);

    const existing = getLenis();
    const reduced = prefersReducedMotion();
    const coarse = isCoarse();
    let localLenis: Lenis | null = null;
    let rafFn: ((t: number) => void) | null = null;

    if (!reduced && !coarse) {
      // Only pause the home Lenis on desktop where localLenis handles wheel smoothing
      existing?.stop();
      document.documentElement.classList.remove('lenis-stopped');
      localLenis = new Lenis({ lerp: 0.095, smoothWheel: true, syncTouch: false });
      localLenis.on('scroll', ScrollTrigger.update);
      rafFn = (t: number) => localLenis?.raf(t * 1000);
      gsap.ticker.add(rafFn);
      localLenis.scrollTo(0, { immediate: true });
    } else {
      // On touch/mobile devices, ensure zero Lenis classes block native momentum scroll
      document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
    }

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 220);

    const root = pageRef.current!;
    let onRevealListener: (() => void) | null = null;
    const ctx = gsap.context(() => {
      if (reduced) return;

      const arrivingViaCurtain = document.documentElement.dataset.pageTransition === 'active';
      const heroReveals = root.querySelectorAll('[data-hero-reveal]');
      const heroFades = root.querySelectorAll('[data-hero-fade]');

      const playHeroEntrance = (leadDelay: number) => {
        gsap.fromTo(
          root,
          { opacity: arrivingViaCurtain ? 1 : 0 },
          { opacity: 1, duration: 0.52, ease: 'power2.out', clearProps: 'opacity' }
        );

        // Centered 3D perspective hero entrance synchronized with curtain peel-open
        gsap.fromTo(
          heroReveals,
          { yPercent: 112, rotateX: -28, opacity: 0, transformOrigin: '50% 100%' },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 1.05,
            ease: 'power4.out',
            stagger: 0.09,
            delay: leadDelay,
            clearProps: 'transform',
          }
        );
        gsap.fromTo(
          heroFades,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            delay: leadDelay + 0.16,
            stagger: 0.09,
          }
        );
      };

      if (arrivingViaCurtain) {
        // Keep hero cleanly poised right beneath the curtain, then glide into view as ribbons peel up
        gsap.set(heroReveals, { yPercent: 112, rotateX: -28, opacity: 0 });
        gsap.set(heroFades, { y: 24, opacity: 0 });
        let played = false;
        const trigger = () => {
          if (played) return;
          played = true;
          playHeroEntrance(0.24);
        };
        onRevealListener = trigger;
        window.addEventListener('page-transition:reveal', trigger, { once: true });
        window.setTimeout(trigger, 600);
      } else {
        playHeroEntrance(0.08);
      }

      // Subtle 3D hero depth fade on scroll
      gsap.to('[data-hero-content]', {
        y: -54,
        scale: 0.94,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-about-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });

      // B&W Sketch 3D perspective card reveal + gentle parallax
      const sketch = root.querySelector('[data-sketch-card]');
      if (sketch) {
        gsap.fromTo(
          sketch,
          { rotateX: 24, y: 48, scale: 0.9, opacity: 0 },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-story-section]',
              start: 'top 76%',
              once: true,
            },
          }
        );
        gsap.fromTo(
          '[data-sketch-img]',
          { scale: 1 },
          {
            scale: 1.035,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-story-section]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      }

      // Skills Laptop 3D tilt-open entrance (exact arjunaadhith.com 52deg -> 0deg feel)
      const laptop = root.querySelector('[data-laptop-tilt]');
      if (laptop) {
        gsap.fromTo(
          laptop,
          { rotateX: 52, scale: 0.74, y: 64, opacity: 0 },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 1.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-skills-section]',
              start: 'top 76%',
              once: true,
            },
          }
        );
        gsap.to('[data-laptop-img]', {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-skills-section]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }

      // 3D perspective reveals for major section headings
      gsap.utils.toArray<HTMLElement>('[data-3d-heading]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          rotateX: 24,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          transformOrigin: '50% 100%',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Clean centered fade-up reveals
      gsap.utils.toArray<HTMLElement>('[data-fade-up]').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // Centered expanding hairline dividers
      gsap.utils.toArray<HTMLElement>('[data-hairline]').forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rule,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Beyond Design centered headline & hint reveal
      gsap.from('[data-beyond-reveal]', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-beyond-stage]',
          start: 'top 68%',
          once: true,
        },
      });
    }, root);

    return () => {
      window.clearTimeout(refreshTimer);
      if (onRevealListener) window.removeEventListener('page-transition:reveal', onRevealListener);
      ctx.revert();
      if (rafFn) gsap.ticker.remove(rafFn);
      localLenis?.destroy();
      document.documentElement.classList.remove('lenis-stopped');
      if (!coarse) existing?.start();
    };
  }, []);

  /* 3. Beyond Design cursor-trail photo spawn (recreating arjunaadhith.com .ma-beyond) */
  const spawnHobbyAt = (localX: number, localY: number) => {
    const layer = trailLayerRef.current;
    if (!layer || prefersReducedMotion()) return;

    const list = aboutPage.beyond.gallery;
    const item = list[hobbyIdxRef.current % list.length];
    hobbyIdxRef.current++;

    const isCompact = window.innerWidth < 640;
    const scaleFactor = isCompact ? 0.68 : 1;
    const w = Math.round(item.w * scaleFactor);
    const h = Math.round(item.h * scaleFactor);
    const rot = (Math.random() - 0.5) * 16;

    const card = document.createElement('div');
    card.className = s.beyondCard;
    card.style.width = `${w}px`;
    card.style.height = `${h}px`;
    card.style.left = `${localX}px`;
    card.style.top = `${localY}px`;
    card.style.zIndex = String(++zCounterRef.current);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.label;
    img.draggable = false;
    card.appendChild(img);
    layer.appendChild(card);

    while (layer.children.length > 10) {
      layer.firstChild?.remove();
    }

    const tl = gsap.timeline({
      onComplete: () => card.remove(),
    });
    tl.fromTo(
      card,
      { xPercent: -50, yPercent: -50, scale: 0.62, rotation: rot * 0.4, opacity: 0 },
      { scale: 1, rotation: rot, opacity: 1, duration: 0.42, ease: 'power3.out' }
    );
    tl.to(card, {
      yPercent: -60,
      scale: 0.9,
      opacity: 0,
      duration: 0.48,
      delay: 0.72,
      ease: 'power2.inOut',
    });
  };

  const handleBeyondMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);
    if (dist < 78) return;
    lastSpawnRef.current = { x, y };
    spawnHobbyAt(x, y);
  };

  const handleBeyondTap = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    spawnHobbyAt(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    <div ref={pageRef} className={s.page}>
      {audioSupported && (
        <button
          type="button"
          className={s.soundToggle}
          data-playing={soundOn}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute ambient reactive audio' : 'Enable ambient reactive audio'}
          onClick={toggleSound}
        >
          <span className={s.soundBars} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
        </button>
      )}
      {/* 01. Pure Black 3D Monochrome Hero (No Photo, 100% Centered) */}
      <header className={s.hero} data-about-hero="true">
        <About3DBackdrop className={s.heroCanvas} />
        <div className={s.heroVignette} aria-hidden="true" />

        <div className={s.heroContent} data-hero-content="true">
          <p className={s.heroPill} data-hero-fade="true">
            <span className={s.heroPillDot} aria-hidden="true" />
            <span>{aboutPage.eyebrow}</span>
          </p>

          <h1 className={s.heroTitle}>
            <span className={s.maskLine}>
              <span data-hero-reveal="true" style={{ display: 'block' }}>
                Arjun Aadhith.
              </span>
            </span>
          </h1>

          <p className={s.heroLead} data-hero-fade="true">
            {aboutPage.headline} <em>{aboutPage.headlineItalic}</em>
          </p>
        </div>
      </header>

      {/* 02. Centered About Me Story + Black & White Hand-Drawn Sketch */}
      <section className={s.band} data-story-section="true" aria-label="About Me">
        <div className={`${s.container} ${s.centeredStack}`}>
          <p className={s.sectionEyebrow} data-fade-up="true">
            About Me
          </p>

          <div className={s.sketchPerspective}>
            <figure className={s.sketchFrame} data-sketch-card="true">
              <img
                src={aboutPage.portraitImage}
                alt="Arjun Aadhith — black and white sketch portrait"
                className={s.sketchImg}
                data-sketch-img="true"
                draggable={false}
              />
            </figure>
          </div>

          <div className={s.storyBio}>
            {aboutPage.bio.map((paragraph, idx) => (
              <p key={idx} data-fade-up="true">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Centered Skills Laptop 3D Showcase */}
      <section className={s.band} data-skills-section="true" aria-label="Skills">
        <div className={`${s.container} ${s.centeredStack}`}>
          <p className={s.sectionEyebrow} data-fade-up="true">
            My Expertise
          </p>
          <div className={s.headingPerspective}>
            <h2 className={s.skillsHeading} data-3d-heading="true">
              <span className={s.skillsLight}>Skills shaped by</span>
              <span className={s.skillsBold}>real-world problem solving</span>
            </h2>
          </div>
          <div className={s.laptopStage}>
            <div className={s.laptopGlow} aria-hidden="true" />
            <div className={s.laptopTilt} data-laptop-tilt="true">
              <img
                src={aboutPage.laptopImage}
                alt="Arjun Aadhith design, 3D, frontend, backend, and AI skills laptop showcase"
                className={s.laptopImg}
                data-laptop-img="true"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04. Centered Experience Accordion (Eyebrow strictly "Experience", no internship count) */}
      <section className={s.band} aria-label="Experience">
        <div className={`${s.container} ${s.centeredStack}`}>
          <p className={s.sectionEyebrow} data-fade-up="true">
            Experience
          </p>
          <div className={s.headingPerspective}>
            <h2 className={s.sectionHeading} data-3d-heading="true">
              Teams &amp; journeys.
            </h2>
          </div>

          <ul className={s.expList}>
            {aboutPage.experiences.map((exp, i) => {
              const isOpen = openIdx === i;
              return (
                <li key={exp.company} className={s.expRow} data-open={isOpen} data-fade-up="true">
                  <button
                    type="button"
                    className={s.expTrigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                  >
                    <span className={s.expLogo}>
                      <img src={exp.logo} alt={exp.company} loading="lazy" />
                    </span>
                    <span className={s.expCompany}>{exp.company}</span>
                    <span className={s.expMetaLine}>
                      <span>
                        {exp.role} · {exp.type}
                      </span>
                      <span className={s.expDot} aria-hidden="true">
                        ·
                      </span>
                      <span className={s.expPeriod}>{exp.period}</span>
                    </span>
                    <span className={s.expPlus} aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className={s.expBody} data-open={isOpen} aria-hidden={!isOpen}>
                    <div className={s.expBodyInner}>
                      <div className={s.expDetails}>
                        <p className={s.expDesc}>{exp.description}</p>
                        <ul className={s.tagRow}>
                          {exp.tags.map((tag) => (
                            <li key={tag} className={s.tag}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 05. Centered Academic Journey (No Certifications) */}
      <section className={s.band} aria-label="Academic Journey">
        <div className={`${s.container} ${s.centeredStack}`}>
          <p className={s.sectionEyebrow} data-fade-up="true">
            Academic Journey
          </p>
          <div className={s.headingPerspective}>
            <h2 className={s.sectionHeading} data-3d-heading="true">
              Education.
            </h2>
          </div>

          <div className={s.ajList}>
            {aboutPage.education.map((edu, idx) => (
              <div key={edu.school} className={s.ajEntryWrap}>
                {idx > 0 && <div className={s.hairline} data-hairline="true" />}
                <article className={s.ajItem} data-fade-up="true">
                  <span className={s.ajIndex}>{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className={s.ajDegree}>
                    {edu.degreeLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </h3>
                  <div className={s.ajMeta}>
                    <span className={s.ajSchool}>{edu.school}</span>
                    <span className={s.ajPeriod}>{edu.period}</span>
                    <span className={s.ajScore}>{edu.score}</span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Beyond Design — Interactive Cursor-Trail Stage */}
      <section
        className={s.beyondStage}
        data-beyond-stage="true"
        aria-label="Beyond Design"
        onPointerMove={handleBeyondMove}
        onPointerDown={handleBeyondTap}
      >
        <div className={s.beyondGrain} aria-hidden="true" />
        <div ref={trailLayerRef} className={s.beyondTrailLayer} aria-hidden="true" />
        <div className={s.beyondCenter}>
          <h2 className={s.beyondHeadline} data-beyond-reveal="true">
            <span className={s.beyondSolid}>Beyond</span>
            <span className={s.beyondStroke}>Design</span>
          </h2>
          <p className={s.beyondHint} data-beyond-reveal="true">
            <span className={s.beyondDot} aria-hidden="true" />
            <span className={s.beyondMouseHint}>Move your cursor to explore</span>
            <span className={s.beyondTouchHint}>Tap anywhere to explore</span>
          </p>
        </div>
      </section>

      {/* 07. Centered Full Verbatim My Hobbies + Minimal Pure-Black Finale */}
      <footer className={s.outro}>
        <div className={`${s.container} ${s.centeredStack}`}>
          <div className={s.hobbiesWrap}>
            <p className={s.sectionEyebrow} data-fade-up="true">
              {aboutPage.beyond.eyebrow}
            </p>
            <div className={s.hobbiesParas}>
              {aboutPage.beyond.paragraphs.map((para, idx) => (
                <p key={idx} className={s.hobbiesText} data-fade-up="true">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className={s.hairline} data-hairline="true" />

          <div className={s.outroCta} data-fade-up="true">
            <p className={s.sectionEyebrow}>{aboutPage.footer.eyebrow}</p>
            <h2 className={s.outroHeadline}>{aboutPage.footer.headline}</h2>
            <div className={s.outroActions}>
              <Link href="/#contact" className={`${s.outroBtn} ${s.outroBtnPrimary}`} onClick={handleNavClick('/#contact', 'Contact')}>
                <span>Get in touch</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/" className={s.outroBtn} onClick={handleNavClick('/', 'Portfolio')}>
                <span aria-hidden="true">←</span>
                <span>Back to portfolio</span>
              </Link>
            </div>
          </div>

          <div className={s.outroFoot}>
            <span>© 2027 ARJUN AADHITH</span>
          </div>
        </div>
      </footer>

      {/* Consistent Pure-Dark Floating Bottom Nav Pill */}
      <nav className={s.floatingNav} data-about-nav="true" aria-label="About page navigation">
        <Link href="/" aria-label="Arjun Aadhith — Back to portfolio" onClick={handleNavClick('/', 'Portfolio')}>
          <span className={s.navMark} aria-hidden="true" />
        </Link>
        <span className={s.navCenter}>About Me</span>
        <Link href="/" className={s.navBack} onClick={handleNavClick('/', 'Portfolio')}>
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </Link>
      </nav>
    </div>
  );
}
