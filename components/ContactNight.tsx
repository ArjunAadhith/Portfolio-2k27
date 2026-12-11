'use client';

import { useEffect, useRef, useState } from 'react';
import ct from '@/styles/client-trust.module.css';
import an from '@/styles/ascii-night.module.css';
import { contact } from '@/lib/content';
import { prefersReducedMotion } from '@/lib/motion';
import { AsciiNightEngine } from '@/lib/asciiNightEngine';
import FooterPhysicsIcons from './FooterPhysicsIcons';

export default function ContactNight() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readingRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLElement>(null);

  const [rendererState, setRendererState] = useState<'ready' | 'fallback'>('ready');
  const [meadowActive, setMeadowActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const meadowEl = cameraRef.current;
    if (!canvas || !section) return;

    let engine: AsciiNightEngine | null = null;
    try {
      engine = new AsciiNightEngine(
        canvas,
        section,
        readingRef.current,
        meadowEl,
        prefersReducedMotion()
      );
      setRendererState('ready');
    } catch {
      setRendererState('fallback');
    }

    // Trigger icon drop ONLY once .meadow reaches near the top of the viewport so icons always visibly rain down from the very top edge!
    let triggered = false;
    const checkArrival = () => {
      if (triggered || !meadowEl) return;
      const rect = meadowEl.getBoundingClientRect();
      const atTop = rect.top <= window.innerHeight * 0.18 && rect.bottom > window.innerHeight * 0.5;
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (atTop || (atPageEnd && rect.top < window.innerHeight * 0.5)) {
        triggered = true;
        setMeadowActive(true);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) checkArrival();
      },
      { threshold: [0.5, 0.78, 0.92] }
    );
    if (meadowEl) io.observe(meadowEl);
    window.addEventListener('scroll', checkArrival, { passive: true });
    checkArrival();

    return () => {
      window.removeEventListener('scroll', checkArrival);
      io.disconnect();
      engine?.dispose();
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={ct.contact}
      data-nav-tone="dark"
      data-scene="contact-night"
      aria-label="Contact Arjun Aadhith"
    >
      {/* Sticky full-viewport 4-pass WebGL2 ASCII Night Sky & Sunrise-Blooming Wildflower Garden */}
      <figure
        className={an.night}
        data-renderer={rendererState}
        data-ascii-night="true"
        data-motion="wind"
        aria-hidden="true"
      >
        <div className={an.canvasLayers}>
          <canvas
            ref={canvasRef}
            className={an.canvas}
            data-orientation="ineligible"
            data-motion="wind"
            data-assembly="complete"
          />
        </div>
      </figure>

      {/* Screen 1: Clean Normal Center-Aligned Headline in the Starry Sky (exact original 2-screen spacing before the meadow) */}
      <div ref={readingRef} className={ct.contactInner} data-night-reading="true">
        <header className={ct.contactHeader}>
          <p className={ct.contactEyebrow}>{contact.eyebrow}</p>
          <h2 id="contact-title" className={ct.contactTitle}>
            {contact.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </header>
      </div>

      {/* Screen 2: Sanctuary-Matched Photorealistic Oak Table on Lush Nocturnal Grass + 12 Falling Icons in Front of the Blooming Wildflower Garden */}
      <footer ref={cameraRef} className={ct.meadow} data-night-camera="true" aria-label="Footer">
        <FooterPhysicsIcons active={meadowActive} />

        <div className={ct.footerBar}>
          <span>ARJUN AADHITH — CREATIVE DESIGNER</span>
          <span>CHENNAI, INDIA · © 2027</span>
        </div>

        <div className={ct.navigationExitMarker} data-navigation-exit-marker="true" aria-hidden="true" />
      </footer>
    </section>
  );
}
