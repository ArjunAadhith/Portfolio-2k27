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
    gsap.to(backdropRef.current, { autoAlpha: 0, duration: 0.3, ease: 'power2.inOut' });
    gsap.to([closeBtnRef.current, footerRef.current], { autoAlpha: 0, y: 10, duration: 0.22, ease: 'power2.in' });
    gsap.to(sheetRef.current, {
      autoAlpha: 0,
      scale: 0.94,
      y: 16,
      duration: 0.3,
      ease: 'power3.inOut',
      onComplete: () => {
        closingRef.current = false;
        onClose();
      },
    });
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    closingRef.current = false;
    lockScroll();
    document.documentElement.style.overflow = 'hidden';

    gsap.fromTo(backdropRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.36, ease: 'power2.out' });
    gsap.fromTo(
      sheetRef.current,
      { autoAlpha: 0, scale: 0.94, y: 20 },
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.46, ease: 'power3.out' }
    );
    gsap.fromTo(
      closeBtnRef.current,
      { autoAlpha: 0, scale: 0.78, rotate: -45 },
      { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.42, delay: 0.08, ease: 'power3.out', clearProps: 'transform' }
    );
    gsap.fromTo(
      footerRef.current,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.42, delay: 0.1, ease: 'power3.out' }
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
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
            href="/media/about/resume.pdf"
            download="Arjun-Aadhith-Resume.pdf"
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
