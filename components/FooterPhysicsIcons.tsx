'use client';

import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import styles from '@/styles/footer-physics.module.css';
import { profile } from '@/lib/content';

interface TokenSpec {
  id: string;
  label: string;
  src: string;
  tooltip: string;
  href?: string;
  baseW: number;
  baseH: number;
  shape: 'circle' | 'rect';
  chamfer?: number;
  /** Spawn zone: 'table' lands ON the oak table, 'left' / 'right' drops onto the lush grass beside the table */
  zone: 'left' | 'table' | 'right';
  zoneOffset: number;
}

const TOKENS: TokenSpec[] = [
  // Left lush grass side
  {
    id: 'star',
    label: 'Star',
    src: '/media/footer-icons/Star.png',
    tooltip: 'Drag Me',
    baseW: 86,
    baseH: 81,
    shape: 'circle',
    zone: 'left',
    zoneOffset: 0.25,
  },
  {
    id: 'bolt',
    label: 'Lightning',
    src: '/media/footer-icons/Thunder.png',
    tooltip: 'Drag Me',
    baseW: 66,
    baseH: 91,
    shape: 'rect',
    chamfer: 14,
    zone: 'left',
    zoneOffset: 0.54,
  },
  {
    id: 'smile',
    label: 'Smiley',
    src: '/media/footer-icons/Smile.png',
    tooltip: 'Drag Me',
    baseW: 96,
    baseH: 96,
    shape: 'circle',
    zone: 'left',
    zoneOffset: 0.78,
  },

  // Center — lands & stacks solidly ON TOP OF the oak wooden table
  {
    id: 'linkedin',
    label: 'LinkedIn',
    src: '/media/footer-icons/Linkedin.png',
    tooltip: 'Let’s Connect ↗',
    href: 'https://www.linkedin.com/in/arjunaadhith5/',
    baseW: 120,
    baseH: 118,
    shape: 'rect',
    chamfer: 22,
    zone: 'table',
    zoneOffset: 0.16,
  },
  {
    id: 'mail',
    label: 'Mail',
    src: '/media/footer-icons/Mail.png',
    tooltip: 'Let’s Connect ↗',
    href: `mailto:${profile.email}`,
    baseW: 120,
    baseH: 117,
    shape: 'rect',
    chamfer: 22,
    zone: 'table',
    zoneOffset: 0.38,
  },
  {
    id: 'otw',
    label: 'Open to Work',
    src: '/media/footer-icons/OTW.png',
    tooltip: 'Drag Me',
    baseW: 196,
    baseH: 58,
    shape: 'rect',
    chamfer: 24,
    zone: 'table',
    zoneOffset: 0.50,
  },
  {
    id: 'behance',
    label: 'Behance',
    src: '/media/footer-icons/Be.png',
    tooltip: 'Let’s Connect ↗',
    href: 'https://www.behance.net/arjunaadhith',
    baseW: 120,
    baseH: 117,
    shape: 'rect',
    chamfer: 22,
    zone: 'table',
    zoneOffset: 0.62,
  },
  {
    id: 'github',
    label: 'GitHub',
    src: '/media/footer-icons/Git.png',
    tooltip: 'Let’s Connect ↗',
    href: 'https://github.com/ArjunAadhith',
    baseW: 120,
    baseH: 117,
    shape: 'rect',
    chamfer: 22,
    zone: 'table',
    zoneOffset: 0.84,
  },
  {
    id: 'gear',
    label: 'Gear',
    src: '/media/footer-icons/Setting.png',
    tooltip: 'Drag Me',
    baseW: 96,
    baseH: 96,
    shape: 'circle',
    zone: 'table',
    zoneOffset: 0.32,
  },

  // Right lush grass side
  {
    id: 'arrow',
    label: 'Arrow',
    src: '/media/footer-icons/Arrow.png',
    tooltip: 'Drag Me',
    baseW: 82,
    baseH: 80,
    shape: 'circle',
    zone: 'right',
    zoneOffset: 0.26,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    src: '/media/footer-icons/Cursor.png',
    tooltip: 'Drag Me',
    baseW: 58,
    baseH: 63,
    shape: 'rect',
    chamfer: 12,
    zone: 'right',
    zoneOffset: 0.56,
  },
  {
    id: 'dragme',
    label: 'Drag me!',
    src: '/media/footer-icons/Drag-me.png',
    tooltip: 'Drag Me',
    baseW: 148,
    baseH: 53,
    shape: 'rect',
    chamfer: 20,
    zone: 'right',
    zoneOffset: 0.72,
  },
];

// Natural aspect ratio of public/media/footer-icons/garden-table.webp (1344 x 390)
const SCENE_RATIO = 1344 / 390;

interface SceneColliderMetrics {
  width: number;
  height: number;
  tableLeft: number;
  tableRight: number;
  tableW: number;
  tableTopY: number;
  plankH: number;
  leftLegX: number;
  rightLegX: number;
  legW: number;
  legH: number;
  groundY: number;
}

function measureSceneColliders(stageEl: HTMLElement, imgEl: HTMLImageElement | null): SceneColliderMetrics {
  const stageRect = stageEl.getBoundingClientRect();
  const width = Math.max(320, stageRect.width || window.innerWidth);
  const height = Math.max(520, stageRect.height || window.innerHeight);

  let imgLeft = 0;
  let imgTop = height - 260;
  let imgW = width;
  let imgH = 260;

  if (imgEl) {
    const r = imgEl.getBoundingClientRect();
    if (r.width > 40 && r.height > 40) {
      imgLeft = r.left - stageRect.left;
      imgTop = r.top - stageRect.top;
      imgW = r.width;
      imgH = r.height;
    } else {
      imgH = width < 768 ? clamp(width * 0.36, 138, 210) : clamp(height * 0.34, 195, 315);
      imgW = imgH * SCENE_RATIO;
      imgLeft = (width - imgW) * 0.5;
      imgTop = height - imgH;
    }
  }

  // Pixel-calibrated tabletop surface, wooden plank, legs, and lush emerald grass ground line
  const tableLeft = imgLeft + imgW * 0.254;
  const tableW = imgW * 0.492;
  const tableRight = tableLeft + tableW;
  const tableTopY = imgTop + imgH * 0.088;
  const plankH = Math.max(14, imgH * 0.145);
  const groundY = Math.min(height - 34, imgTop + imgH * 0.785);
  const legH = Math.max(32, groundY - (tableTopY + plankH));
  const leftLegX = imgLeft + imgW * 0.304;
  const rightLegX = imgLeft + imgW * 0.696;
  const legW = Math.max(12, imgW * 0.042);

  return { width, height, tableLeft, tableRight, tableW, tableTopY, plankH, leftLegX, rightLegX, legW, legH, groundY };
}

/** Bold, larger icons on desktop while fitting cleanly & comfortably on tablets & mobile */
function computeScale(width: number, height: number): number {
  const byWidth =
    width >= 1360
      ? 1.34
      : width >= 1120
        ? 1.22
        : width >= 900
          ? 1.06
          : width >= 700
            ? 0.88
            : width >= 500
              ? 0.68
              : width >= 380
                ? 0.54
                : 0.46;
  const byHeight = height < 680 ? 0.9 : 1.0;
  return Number((byWidth * byHeight).toFixed(3));
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function FooterPhysicsIcons({ active }: { active: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneImgRef = useRef<HTMLImageElement>(null);
  const tokenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const [spawned, setSpawned] = useState(false);
  const [tooltipText, setTooltipText] = useState('');
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const scaleRef = useRef(1);
  const metricsRef = useRef<SceneColliderMetrics>({
    width: 1280,
    height: 800,
    tableLeft: 360,
    tableRight: 920,
    tableW: 560,
    tableTopY: 520,
    plankH: 40,
    leftLegX: 415,
    rightLegX: 865,
    legW: 44,
    legH: 180,
    groundY: 740,
  });

  const dragStateRef = useRef<{
    pointerId: number;
    bodyIndex: number;
    targetX: number;
    targetY: number;
    downTime: number;
    downX: number;
    downY: number;
    movedPx: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    velX: number;
    velY: number;
  } | null>(null);

  // Quietly preload all 12 original PNG icons
  useEffect(() => {
    TOKENS.forEach((t) => {
      const img = new window.Image();
      img.src = t.src;
    });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !active) return;

    const measure = () => {
      const m = measureSceneColliders(stage, sceneImgRef.current);
      metricsRef.current = m;
      return m;
    };

    let m = measure();
    const sc = computeScale(m.width, m.height);
    scaleRef.current = sc;

    // 3x sub-stepped high-precision rigid-body engine: zero overlap, zero clipping into oak table or grass
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.94, scale: 0.001 },
      positionIterations: 18,
      velocityIterations: 14,
      constraintIterations: 6,
    });
    engineRef.current = engine;

    const wallThick = 120;
    const makeStaticWorld = (tm: SceneColliderMetrics) => {
      const legCenterY = tm.tableTopY + tm.plankH + tm.legH * 0.5;
      return [
        // 1. Nocturnal Lush Grass Ground Floor
        Matter.Bodies.rectangle(tm.width * 0.5, tm.groundY + wallThick * 0.5, tm.width + wallThick * 4, wallThick, {
          isStatic: true,
          restitution: 0.26,
          friction: 0.68,
          slop: 0.005,
        }),
        // 2. Photorealistic Solid Oak Tabletop Collider
        Matter.Bodies.rectangle(tm.tableLeft + tm.tableW * 0.5, tm.tableTopY + tm.plankH * 0.5, tm.tableW, tm.plankH, {
          isStatic: true,
          restitution: 0.25,
          friction: 0.72,
          chamfer: { radius: 4 },
          slop: 0.005,
        }),
        // 3. Left Solid Oak Leg Collider
        Matter.Bodies.rectangle(tm.leftLegX, legCenterY, tm.legW, tm.legH, {
          isStatic: true,
          restitution: 0.28,
          friction: 0.55,
          slop: 0.005,
        }),
        // 4. Right Solid Oak Leg Collider
        Matter.Bodies.rectangle(tm.rightLegX, legCenterY, tm.legW, tm.legH, {
          isStatic: true,
          restitution: 0.28,
          friction: 0.55,
          slop: 0.005,
        }),
        // 5. Left Wall
        Matter.Bodies.rectangle(-wallThick * 0.5, tm.height * 0.5 - 600, wallThick, tm.height + 2800, {
          isStatic: true,
          restitution: 0.32,
          friction: 0.3,
          slop: 0.005,
        }),
        // 6. Right Wall
        Matter.Bodies.rectangle(tm.width + wallThick * 0.5, tm.height * 0.5 - 600, wallThick, tm.height + 2800, {
          isStatic: true,
          restitution: 0.32,
          friction: 0.3,
          slop: 0.005,
        }),
      ];
    };

    let staticBodies = makeStaticWorld(m);
    let ceilingAdded = false;
    let ceilingBody: Matter.Body | null = null;
    Matter.Composite.add(engine.world, staticBodies);

    // Spawn ALL 12 icons cleanly ABOVE the very top edge (y = -135 .. -1150) so they rain down visibly from the top of the screen!
    const bodies: Matter.Body[] = TOKENS.map((spec, idx) => {
      const w = spec.baseW * sc;
      const h = spec.baseH * sc;
      const hw = w * 0.5;
      const margin = hw + 8;

      let targetX: number;
      if (spec.zone === 'table') {
        const usableLeft = m.tableLeft + Math.min(hw * 0.5, 24);
        const usableRight = m.tableRight - Math.min(hw * 0.5, 24);
        targetX = usableLeft + (usableRight - usableLeft) * spec.zoneOffset;
      } else if (spec.zone === 'left') {
        const leftSpace = Math.max(w + 12, m.tableLeft - 10);
        targetX = margin + Math.max(0, leftSpace - margin * 2) * spec.zoneOffset;
      } else {
        const rightStart = Math.min(m.width - w - 12, m.tableRight + 10);
        const rightSpan = Math.max(0, m.width - margin - rightStart);
        targetX = rightStart + rightSpan * spec.zoneOffset;
      }

      const startX = clamp(targetX, margin, m.width - margin);
      const startY = -135 - idx * 96;

      const commonOpts: Matter.IBodyDefinition = {
        restitution: 0.28,
        friction: 0.48,
        frictionStatic: 0.68,
        frictionAir: 0.014,
        density: 0.0024,
        slop: 0.005,
        angle: (Math.random() - 0.5) * 0.2,
      };

      const body =
        spec.shape === 'circle'
          ? Matter.Bodies.circle(startX, startY, Math.max(w, h) * 0.5, commonOpts)
          : Matter.Bodies.rectangle(startX, startY, w, h, {
              ...commonOpts,
              chamfer: { radius: Math.round((spec.chamfer ?? 16) * sc) },
            });

      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 0.65,
        y: 2.0 + Math.random() * 0.8,
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.014);
      return body;
    });

    bodiesRef.current = bodies;
    Matter.Composite.add(engine.world, bodies);

    bodies.forEach((body, idx) => {
      const el = tokenRefs.current[idx];
      if (!el) return;
      const w = TOKENS[idx].baseW * sc;
      const h = TOKENS[idx].baseH * sc;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.transform = `translate3d(${(body.position.x - w * 0.5).toFixed(1)}px, ${(body.position.y - h * 0.5).toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
    });

    setSpawned(true);

    // Seal soft top ceiling after all 12 icons have fallen from off-screen top into the scene
    const ceilingTimer = window.setTimeout(() => {
      if (!engineRef.current || ceilingAdded) return;
      ceilingAdded = true;
      const tm = metricsRef.current;
      ceilingBody = Matter.Bodies.rectangle(tm.width * 0.5, -wallThick * 0.5, tm.width + wallThick * 4, wallThick, {
        isStatic: true,
        restitution: 0.35,
        slop: 0.005,
      });
      Matter.Composite.add(engineRef.current.world, ceilingBody);
    }, 3200);

    let rafId = 0;
    let lastMs = performance.now();
    const SUBSTEPS = 3;

    const step = (nowMs: number) => {
      const dtMs = clamp(nowMs - lastMs, 6, 24);
      lastMs = nowMs;
      const subDt = dtMs / SUBSTEPS;

      const curScale = scaleRef.current;
      const tm = metricsRef.current;

      for (let s = 0; s < SUBSTEPS; s++) {
        const drag = dragStateRef.current;
        if (drag) {
          const draggedBody = bodies[drag.bodyIndex];
          if (draggedBody) {
            const spec = TOKENS[drag.bodyIndex];
            const hw = spec.baseW * curScale * 0.5;
            const hh = spec.baseH * curScale * 0.5;
            const safeX = clamp(drag.targetX, hw + 4, tm.width - hw - 4);
            const safeY = clamp(drag.targetY, hh + 4, tm.groundY - hh - 2);

            const dx = safeX - draggedBody.position.x;
            const dy = safeY - draggedBody.position.y;
            const maxStepVel = 15;
            Matter.Body.setVelocity(draggedBody, {
              x: clamp(dx * 0.3, -maxStepVel, maxStepVel),
              y: clamp(dy * 0.3, -maxStepVel, maxStepVel),
            });
            Matter.Body.setAngularVelocity(draggedBody, draggedBody.angularVelocity * 0.82);
          }
        }

        Matter.Engine.update(engine, subDt);
      }

      for (let i = 0; i < bodies.length; i++) {
        const body = bodies[i];
        const el = tokenRefs.current[i];
        if (!el) continue;

        const w = TOKENS[i].baseW * curScale;
        const h = TOKENS[i].baseH * curScale;
        const hw = w * 0.5;
        const hh = h * 0.5;

        let cx = body.position.x;
        let cy = body.position.y;
        let hit = false;

        if (cx < hw) {
          cx = hw;
          hit = true;
        } else if (cx > tm.width - hw) {
          cx = tm.width - hw;
          hit = true;
        }

        if (cy > tm.groundY - hh) {
          cy = tm.groundY - hh;
          hit = true;
        }

        if (ceilingAdded && cy < hh) {
          cy = hh;
          hit = true;
        }

        if (hit) {
          Matter.Body.setPosition(body, { x: cx, y: cy });
          if (cy >= tm.groundY - hh && body.velocity.y > 0) {
            Matter.Body.setVelocity(body, { x: body.velocity.x * 0.9, y: -body.velocity.y * 0.24 });
          }
        }

        el.style.transform = `translate3d(${(body.position.x - hw).toFixed(1)}px, ${(body.position.y - hh).toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
      }

      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    const rebuildWorld = () => {
      m = measure();
      Matter.Composite.remove(engine.world, staticBodies);
      staticBodies = makeStaticWorld(m);
      Matter.Composite.add(engine.world, staticBodies);

      if (ceilingAdded && ceilingBody) {
        Matter.Composite.remove(engine.world, ceilingBody);
        ceilingBody = Matter.Bodies.rectangle(m.width * 0.5, -wallThick * 0.5, m.width + wallThick * 4, wallThick, {
          isStatic: true,
          restitution: 0.35,
          slop: 0.005,
        });
        Matter.Composite.add(engine.world, ceilingBody);
      }

      const curSc = scaleRef.current;
      bodies.forEach((b, i) => {
        const hw = TOKENS[i].baseW * curSc * 0.5;
        const hh = TOKENS[i].baseH * curSc * 0.5;
        const nx = clamp(b.position.x, hw + 6, m.width - hw - 6);
        const ny = Math.min(b.position.y, m.groundY - hh);
        if (nx !== b.position.x || ny !== b.position.y) {
          Matter.Body.setPosition(b, { x: nx, y: ny });
          Matter.Body.setVelocity(b, { x: 0, y: 0 });
        }
      });
    };

    const imgEl = sceneImgRef.current;
    imgEl?.addEventListener('load', rebuildWorld);

    const onWindowPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      const stageRect = stage.getBoundingClientRect();
      const tm = metricsRef.current;
      const spec = TOKENS[drag.bodyIndex];
      const hw = spec.baseW * scaleRef.current * 0.5;
      const hh = spec.baseH * scaleRef.current * 0.5;

      const px = clamp(e.clientX - stageRect.left, hw + 4, tm.width - hw - 4);
      const py = clamp(e.clientY - stageRect.top, hh + 4, tm.groundY - hh - 2);

      const now = performance.now();
      const dt = Math.max(8, now - drag.lastTime);
      const vx = ((px - drag.lastX) / dt) * 16.67;
      const vy = ((py - drag.lastY) / dt) * 16.67;

      drag.velX = drag.velX * 0.45 + vx * 0.55;
      drag.velY = drag.velY * 0.45 + vy * 0.55;
      drag.movedPx += Math.hypot(e.clientX - drag.downX, e.clientY - drag.downY);
      drag.downX = e.clientX;
      drag.downY = e.clientY;
      drag.lastX = px;
      drag.lastY = py;
      drag.lastTime = now;
      drag.targetX = px;
      drag.targetY = py;
    };

    const finishDrag = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      const body = bodies[drag.bodyIndex];
      const spec = TOKENS[drag.bodyIndex];
      const el = tokenRefs.current[drag.bodyIndex];
      if (el) el.dataset.dragging = 'false';

      if (body) {
        const throwVx = clamp(drag.velX * 0.82, -22, 22);
        const throwVy = clamp(drag.velY * 0.82, -22, 18);
        Matter.Body.setVelocity(body, { x: throwVx, y: throwVy });
        Matter.Body.setAngularVelocity(body, clamp(throwVx * 0.008, -0.16, 0.16));
      }

      const elapsed = performance.now() - drag.downTime;
      const isTap = drag.movedPx < 9 && elapsed < 320;
      dragStateRef.current = null;

      if (isTap && spec.href) {
        if (spec.href.startsWith('mailto:')) {
          window.location.href = spec.href;
        } else {
          window.open(spec.href, '_blank', 'noopener,noreferrer');
        }
      }
    };

    window.addEventListener('resize', rebuildWorld);
    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);

    return () => {
      window.clearTimeout(ceilingTimer);
      cancelAnimationFrame(rafId);
      imgEl?.removeEventListener('load', rebuildWorld);
      window.removeEventListener('resize', rebuildWorld);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      dragStateRef.current = null;
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      engineRef.current = null;
      bodiesRef.current = [];
    };
  }, [active]);

  const handleTokenPointerDown = (idx: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    const engine = engineRef.current;
    const stage = stageRef.current;
    const body = bodiesRef.current[idx];
    if (!engine || !stage || !body) return;

    e.stopPropagation();
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const stageRect = stage.getBoundingClientRect();
    const tm = metricsRef.current;
    const spec = TOKENS[idx];
    const hw = spec.baseW * scaleRef.current * 0.5;
    const hh = spec.baseH * scaleRef.current * 0.5;

    const px = clamp(e.clientX - stageRect.left, hw + 4, tm.width - hw - 4);
    const py = clamp(e.clientY - stageRect.top, hh + 4, tm.groundY - hh - 2);

    const el = tokenRefs.current[idx];
    if (el) el.dataset.dragging = 'true';
    setTooltipVisible(false);

    dragStateRef.current = {
      pointerId: e.pointerId,
      bodyIndex: idx,
      targetX: px,
      targetY: py,
      downTime: performance.now(),
      downX: e.clientX,
      downY: e.clientY,
      movedPx: 0,
      lastX: px,
      lastY: py,
      lastTime: performance.now(),
      velX: 0,
      velY: 0,
    };
  };

  const handleTokenEnter = (spec: TokenSpec) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || dragStateRef.current) return;
    setTooltipText(spec.tooltip);
    setTooltipVisible(true);
    if (tooltipRef.current) {
      tooltipRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY - 38}px, 0)`;
    }
  };

  const handleTokenMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || dragStateRef.current || !tooltipRef.current) return;
    tooltipRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY - 38}px, 0)`;
  };

  const handleTokenLeave = () => {
    setTooltipVisible(false);
  };

  return (
    <>
      <div ref={stageRef} className={styles.stage} aria-label="Interactive garden table icons — drag, toss, or click social links">
        {/* Hero-matched nocturnal sanctuary mist & edge-to-edge twilight turf */}
        <div className={styles.sanctuaryAtmosphere} aria-hidden="true" />
        <div className={styles.lawnSkirt} aria-hidden="true" />

        {/* Photorealistic Solid-Oak Table on Lush Nocturnal Grass — blooming flower garden rises vividly behind & between its legs */}
        <div className={styles.gardenSceneWrap} aria-hidden="true">
          <img
            ref={sceneImgRef}
            src="/media/footer-icons/garden-table.webp"
            alt=""
            className={styles.gardenSceneImg}
            draggable={false}
          />
        </div>
        <div className={styles.bottomShade} aria-hidden="true" />

        {/* 12 Falling & Draggable Original Icons (rain down from top edge onto table & grass) */}
        {TOKENS.map((spec, idx) => (
          <div
            key={spec.id}
            ref={(el) => {
              tokenRefs.current[idx] = el;
            }}
            className={styles.token}
            data-physics-icon="true"
            data-spawned={spawned}
            data-dragging="false"
            role={spec.href ? 'link' : 'button'}
            tabIndex={spawned ? 0 : -1}
            aria-label={`${spec.label} — ${spec.tooltip}`}
            onPointerDown={handleTokenPointerDown(idx)}
            onPointerEnter={handleTokenEnter(spec)}
            onPointerMove={handleTokenMove}
            onPointerLeave={handleTokenLeave}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && spec.href) {
                e.preventDefault();
                if (spec.href.startsWith('mailto:')) {
                  window.location.href = spec.href;
                } else {
                  window.open(spec.href, '_blank', 'noopener,noreferrer');
                }
              }
            }}
          >
            <img src={spec.src} alt={spec.label} className={styles.iconImg} draggable={false} />
          </div>
        ))}
      </div>
      <div ref={tooltipRef} className={styles.tooltip} data-visible={tooltipVisible} aria-hidden="true">
        {tooltipText}
      </div>
    </>
  );
}
