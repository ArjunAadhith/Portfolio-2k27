'use client';

import { useEffect, useRef, useState } from 'react';
import ct from '@/styles/client-trust.module.css';
import an from '@/styles/ascii-night.module.css';
import { contact, profile } from '@/lib/content';
import { prefersReducedMotion } from '@/lib/motion';
import { AsciiNightEngine } from '@/lib/asciiNightEngine';

export default function ContactNight() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readingRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLElement>(null);

  const [rendererState, setRendererState] = useState<'ready' | 'fallback'>('ready');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState('');
  const [honey, setHoney] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    let engine: AsciiNightEngine | null = null;
    try {
      engine = new AsciiNightEngine(
        canvas,
        section,
        readingRef.current,
        cameraRef.current,
        prefersReducedMotion()
      );
      setRendererState('ready');
    } catch {
      setRendererState('fallback');
    }

    return () => {
      engine?.dispose();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honey) return;
    if (!name.trim() || !email.trim() || !project.trim()) {
      setStatus('error');
      setStatusMsg('Please fill out your name, email, and project details.');
      return;
    }
    setStatus('sending');
    setStatusMsg('Sending your note...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), project: project.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Could not send right now.');
      setStatus('sent');
      setStatusMsg(data.message || `Thanks, ${name.trim()} — your message is received.`);
      setName('');
      setEmail('');
      setProject('');
    } catch (err) {
      setStatus('error');
      setStatusMsg(
        err instanceof Error
          ? `${err.message} You can also email ${profile.email} directly.`
          : `Could not send right now. Email ${profile.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={ct.contact}
      data-nav-tone="dark"
      data-scene="contact-night"
      aria-label="Contact Arjun Aadhith"
    >
      {/* Sticky full-viewport 4-pass WebGL2 ASCII Night Sky & Wildflower Meadow */}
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

      {/* Contact Header, Form & Socials */}
      <div ref={readingRef} className={ct.contactInner} data-night-reading="true">
        <header className={ct.contactHeader}>
          <p className={ct.contactEyebrow}>{contact.eyebrow}</p>
          <h2 id="contact-title" className={ct.contactTitle}>
            {contact.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className={ct.contactLead}>{contact.lead}</p>
        </header>

        <div className={ct.contactConversation}>
          <form className={ct.contactForm} data-state={status} onSubmit={handleSubmit} noValidate>
            <div className={ct.honeypot} aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                />
              </label>
            </div>

            <label className={ct.contactField}>
              <span className={ct.fieldMeta}>Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className={ct.contactField}>
              <span className={ct.fieldMeta}>Email</span>
              <input
                type="email"
                name="email"
                placeholder="the one you actually check"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className={ct.contactField}>
              <span className={ct.fieldMeta}>The Project</span>
              <textarea
                name="project"
                rows={2}
                placeholder="Role, project brief, timeline, and what it should feel like"
                required
                value={project}
                onChange={(e) => setProject(e.target.value)}
              />
            </label>

            <button type="submit" className={ct.contactSubmit} disabled={status === 'sending'}>
              <span className={ct.submitLabel}>{status === 'sending' ? 'Sending...' : 'Send it over'}</span>
              <span className={ct.submitMark} aria-hidden="true">
                <span className={ct.submitArrow}>↗</span>
              </span>
            </button>

            <p className={ct.captchaDisclosure}>
              Prefer direct email? Write to{' '}
              <a href={`mailto:${profile.email}`} style={{ textDecoration: 'underline' }}>
                {profile.email}
              </a>{' '}
              · {profile.location}.
            </p>

            <span className={ct.briefStatus} role="status" aria-live="polite">
              {statusMsg}
            </span>
          </form>

          <ul className={ct.socialLinks} aria-label="Where to find Arjun Aadhith">
            {profile.socials.map((soc) => (
              <li key={soc.label}>
                <a href={soc.href} target="_blank" rel="noreferrer">
                  <span className={ct.socialWord}>{soc.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Atmospheric ASCII Night Meadow Finale & Footer */}
      <footer ref={cameraRef} className={ct.meadow} data-night-camera="true" aria-label="Footer">
        <div
          style={{
            position: 'absolute',
            left: 'var(--page-gutter)',
            right: 'var(--page-gutter)',
            bottom: 'calc(clamp(1.25rem, 3.2vh, 2.75rem) + env(safe-area-inset-bottom, 0px))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem 1rem',
            flexWrap: 'wrap',
            fontSize: 'var(--type-label)',
            letterSpacing: 'var(--tracking-label)',
            textTransform: 'uppercase',
            color: 'rgba(235, 235, 235, 0.72)',
            textShadow: '0 1px 10px rgba(2, 4, 8, 0.92)',
            pointerEvents: 'auto',
          }}
        >
          <span>ARJUN AADHITH — CREATIVE DESIGNER</span>
          <span>CHENNAI, INDIA · © 2026</span>
        </div>
        <div className={ct.navigationExitMarker} data-navigation-exit-marker="true" aria-hidden="true" />
      </footer>
    </section>
  );
}
