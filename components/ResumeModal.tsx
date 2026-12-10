'use client';

import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import s from './ResumeModal.module.css';
import { gsap, lockScroll, unlockScroll } from '@/lib/motion';

export default function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    gsap.killTweensOf([backdropRef.current, sheetRef.current, closeBtnRef.current, footerRef.current]);
    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        onClose();
      },
    });
    tl.to([closeBtnRef.current, footerRef.current], { autoAlpha: 0, y: 12, duration: 0.26, ease: 'power3.in', force3D: true }, 0);
    tl.to(
      sheetRef.current,
      {
        autoAlpha: 0,
        scale: 0.93,
        y: 28,
        rotationX: -6,
        duration: 0.38,
        ease: 'power3.inOut',
        force3D: true,
      },
      0.03
    );
    tl.to(backdropRef.current, { autoAlpha: 0, duration: 0.4, ease: 'power2.inOut' }, 0.04);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    closingRef.current = false;
    lockScroll();
    document.documentElement.style.overflow = 'hidden';

    const tl = gsap.timeline();
    tl.fromTo(
      backdropRef.current,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.52, ease: 'power3.out' },
      0
    );
    tl.fromTo(
      sheetRef.current,
      {
        autoAlpha: 0,
        scale: 0.9,
        y: 44,
        rotationX: 11,
        transformPerspective: 1400,
        transformOrigin: '50% 60%',
      },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        rotationX: 0,
        duration: 0.74,
        ease: 'expo.out',
        force3D: true,
        clearProps: 'transform',
      },
      0.06
    );
    tl.fromTo(
      closeBtnRef.current,
      { autoAlpha: 0, scale: 0.74, rotate: -60 },
      { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.56, ease: 'expo.out', force3D: true, clearProps: 'transform' },
      0.16
    );
    tl.fromTo(
      footerRef.current,
      { autoAlpha: 0, y: 20, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.58, ease: 'expo.out', force3D: true, clearProps: 'transform' },
      0.18
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      tl.kill();
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      unlockScroll();
    };
  }, [open, handleClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={s.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Arjun Aadhith — Resume"
      data-lenis-prevent
    >
      <div ref={backdropRef} className={s.backdrop} onClick={handleClose} />

      {/* External top-right Close (×) button */}
      <button
        ref={closeBtnRef}
        type="button"
        className={s.close}
        onClick={handleClose}
        aria-label="Close resume preview"
      >
        <span className={s.closeLines} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <div className={s.stage}>
        {/* Crisp A4 Resume Preview Sheet */}
        <div ref={sheetRef} className={s.sheetScroll} data-lenis-prevent>
          <div className={s.sheet}>
            <img
              src="/media/about/resume-preview.webp"
              alt="Arjun Aadhith BS — Resume"
              className={s.resumeImg}
              draggable={false}
            />
          </div>
        </div>

        {/* Bottom Download PDF Bar */}
        <div ref={footerRef} className={s.footer}>
          <a
            href="/api/resume"
            download="Arjun Aadhith's Resume 2k27.pdf"
            className={s.downloadBtn}
          >
            <svg viewBox="0 0 20 20" fill="none" className={s.downloadIcon} aria-hidden="true">
              <path
                d="M10 3.5V13.2M10 13.2L6.2 9.4M10 13.2L13.8 9.4M4 16.2H16"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
