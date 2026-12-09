'use client';

import s from '@/styles/paper-atmosphere.module.css';

/**
 * Global shimmering silver-halide paper grain overlay (matching suho.studio's coverAtmosphere).
 * Renders via mix-blend-mode: multiply at z-index: 8 so every light gallery-paper section
 * (#about, #work cover, #shorts, #personal-edits cover, #explore-more, #clients) carries
 * the living, sparkling paper grain while naturally disappearing into dark sections.
 */
export default function PaperAtmosphere({ active }: { active: boolean }) {
  return (
    <div
      className={s.atmosphere}
      data-paper-atmosphere="true"
      data-active={active ? 'true' : 'false'}
      aria-hidden="true"
    >
      <span className={s.noise} aria-hidden="true" />
    </div>
  );
}
