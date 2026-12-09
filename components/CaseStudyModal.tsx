'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import s from './CaseStudyModal.module.css';
import type { Project } from '@/lib/content';
import { gsap, lockScroll, unlockScroll } from '@/lib/motion';

type Props = {
  project: Project | null;
  onClose: () => void;
};

/** Exact recreation of arjunaadhith.com's full-screen UX Case Study overlays (all complete slides, backgrounds, embeds & Back to Portfolio footer). */
export default function CaseStudyModal({ project, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    lockScroll();
    document.documentElement.style.overflow = 'hidden';

    const overlay = overlayRef.current;
    if (overlay) {
      overlay.scrollTop = 0;
      gsap.fromTo(
        overlay,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    // Staggered intersection reveal matching arjunaadhith.com (.pgian-img--visible)
    const nodes = overlay ? Array.from(overlay.querySelectorAll<HTMLElement>('[data-cs-slide]')) : [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { root: overlay, rootMargin: '140px 0px', threshold: 0.01 }
    );
    nodes.forEach((el, idx) => {
      if (idx < 3) el.setAttribute('data-visible', 'true');
      else io.observe(el);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      io.disconnect();
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      unlockScroll();
    };
  }, [project, onClose]);

  if (!project || typeof document === 'undefined') return null;

  const { background, theme, gap, radius, slides } = project.caseStudy;

  return createPortal(
    <div
      ref={overlayRef}
      className={s.page}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — ${project.discipline} Case Study`}
      data-theme={theme}
      data-lenis-prevent
      style={{
        background,
        ['--cs-gap' as string]: `${gap}px`,
        ['--cs-radius' as string]: `${radius}px`,
      }}
    >
      {/* Floating minimal top-right close button for quick exit */}
      <button type="button" className={s.closeFloat} onClick={onClose} aria-label="Close case study">
        <span />
        <span />
      </button>

      {/* Exact arjunaadhith.com 1100px centered vertical stack with all complete slides */}
      <div className={s.stack}>
        {slides.map((slide, idx) => {
          const stagger = `${(idx % 5) * 0.05}s`;
          if (slide.type === 'figma') {
            return (
              <div
                key={`figma-${idx}`}
                className={`${s.slideWrap} ${s.figmaWrap}`}
                data-cs-slide="true"
                style={{ ['--stagger' as string]: stagger }}
              >
                <iframe
                  className={s.figma}
                  title={slide.title}
                  src={slide.src}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            );
          }
          if (slide.type === 'video') {
            return (
              <div
                key={`video-${idx}`}
                className={s.slideWrap}
                data-cs-slide="true"
                style={{ ['--stagger' as string]: stagger }}
              >
                <video
                  src={slide.src}
                  className={s.slideMedia}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="none"
                />
              </div>
            );
          }
          return (
            <div
              key={slide.src}
              className={s.slideWrap}
              data-cs-slide="true"
              style={{ ['--stagger' as string]: stagger }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className={s.slideMedia}
                loading={idx < 3 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
            </div>
          );
        })}
      </div>

      {/* Exact arjunaadhith.com Back to Portfolio footer */}
      <footer className={s.footer}>
        <div className={s.footerLine} />
        <button type="button" className={s.backBtn} onClick={onClose}>
          <span className={s.backLabel}>Back to Portfolio</span>
          <span className={s.backArrow} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M14.25 9H3.75M3.75 9L8.25 4.5M3.75 9L8.25 13.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </footer>
    </div>,
    document.body
  );
}
