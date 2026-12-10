'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global {
  interface Window {
    __aaReady?: boolean;
    __aaLenis?: Lenis | null;
  }
}

export const READY_EVENT = 'aa:ready';
export const WRITE_TEXT_DURATION = 0.58;
export const WRITE_TEXT_SCROLL_SCREENS_PER_UNIT = 1.181;

export { gsap, ScrollTrigger, SplitText };

let lenis: Lenis | null = null;
let locks = 0;

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCoarse() {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
}

/** Lenis driven by the GSAP ticker on desktop fine-pointer devices; native hardware momentum scroll on touch/mobile. */
export function initScrollStage() {
  if (typeof window === 'undefined' || lenis) return lenis;
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    ...(isCoarse() ? { autoRefreshEvents: 'DOMContentLoaded,load' } : {}),
  });

  // On touch/mobile devices, native OS momentum scrolling is smoother & never locks touch gestures
  if (isCoarse() || prefersReducedMotion()) {
    document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
    document.documentElement.style.overflow = '';
    return null;
  }

  lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 1.0, smoothWheel: true, syncTouch: false });
  window.__aaLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(500, 33);
  lenis.scrollTo(0, { immediate: true });
  if (!window.__aaReady) lenis.stop();
  window.addEventListener(READY_EVENT, () => {
    if (locks === 0) lenis?.start();
  });
  return lenis;
}

export function getLenis() {
  return lenis;
}

export function lockScroll() {
  locks++;
  lenis?.stop();
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = 'hidden';
  }
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    if (typeof document !== 'undefined') {
      document.documentElement.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
    }
    if (window.__aaReady) lenis?.start();
  }
}

export function markReady() {
  if (window.__aaReady) return;
  window.__aaReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

export function onReady(cb: () => void) {
  if (typeof window === 'undefined') return () => {};
  if (window.__aaReady) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener(READY_EVENT, h, { once: true });
  return () => window.removeEventListener(READY_EVENT, h);
}

/** Shared "write" text reveal used by cover titles and the experience heading. */
export function splitChars(el: Element) {
  const split = SplitText.create(el, { type: 'words,chars', wordsClass: 'split-word' });
  return split;
}

export function createWriteTextTween(chars: Element[], scale = 1) {
  gsap.set(chars, { autoAlpha: 0, yPercent: 46 });
  return gsap.to(chars, {
    autoAlpha: 1,
    yPercent: 0,
    duration: 0.18 * scale,
    ease: 'power2.out',
    stagger: { amount: 0.4 * scale, from: 'start' },
  });
}

export function scrollToTarget(target: string | number, immediate = true) {
  const l = lenis;
  let top = 0;
  if (typeof target === 'number') top = target;
  else {
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY;
  }
  if (l) {
    l.resize();
    l.scrollTo(top, { immediate, force: true });
  } else window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
