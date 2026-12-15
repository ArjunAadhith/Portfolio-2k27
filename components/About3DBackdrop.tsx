'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '@/lib/motion';

export default function About3DBackdrop({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      (host.clientWidth || window.innerWidth) / Math.max(1, host.clientHeight || window.innerHeight),
      0.1,
      80
    );
    camera.position.set(0, 0, 7.8);

    // Sculptural monochrome studio lighting (silver-white key + cool rim + subtle bottom bounce)
    scene.add(new THREE.AmbientLight(0xffffff, 0.22));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLeft = new THREE.PointLight(0xdce4ff, 26, 22, 1.8);
    rimLeft.position.set(-5.2, 2.4, 3.2);
    scene.add(rimLeft);

    const rimRight = new THREE.PointLight(0xffffff, 22, 20, 1.8);
    rimRight.position.set(5.4, -2.6, 2.8);
    scene.add(rimRight);

    const backRim = new THREE.PointLight(0x9fb2d9, 14, 18, 1.8);
    backRim.position.set(0, 3.5, -4.5);
    scene.add(backRim);

    // Master 3D rig
    const rig = new THREE.Group();
    scene.add(rig);

    // 1. Dark obsidian-chrome sculpted torus knot centerpiece (optimized geometry for instant zero-hitch mount)
    const knotGeo = new THREE.TorusKnotGeometry(1.42, 0.34, 140, 24, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0c10,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 1.0,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rig.add(knotMesh);

    // 2. Crisp fine silver geodesic wireframe cage orbiting the core
    const cageGeo = new THREE.IcosahedronGeometry(2.58, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
    });
    const cage = new THREE.LineSegments(cageEdges, cageMat);
    rig.add(cage);

    // 3. Three ultra-thin architectural orbital halos
    const ringGeo1 = new THREE.TorusGeometry(3.18, 0.006, 12, 140);
    const ringGeo2 = new THREE.TorusGeometry(3.65, 0.005, 12, 140);
    const ringGeo3 = new THREE.TorusGeometry(2.22, 0.005, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 });
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xd0d8e8, transparent: true, opacity: 0.11 });
    const ringMat3 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15 });

    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, Math.PI * 0.12);
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI * 0.48, -Math.PI * 0.2, 0);
    rig.add(ring1, ring2, ring3);

    // 4. Deep 3D floating starlight dust field
    const particleCount = window.innerWidth < 640 ? 280 : 560;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 11.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 11;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xf4f6fb,
      size: 0.036,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const ptr = { tx: 0, ty: 0, x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      ptr.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ptr.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const onResize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      const scrollRatio = Math.min(1.8, window.scrollY / Math.max(1, window.innerHeight));

      ptr.x += (ptr.tx - ptr.x) * 0.045;
      ptr.y += (ptr.ty - ptr.y) * 0.045;

      // Smooth 3D sculpture rotation + scroll Z-recede
      knotMesh.rotation.x = t * 0.16 + ptr.y * 0.35 + scrollRatio * 0.85;
      knotMesh.rotation.y = t * 0.22 + ptr.x * 0.45 + scrollRatio * 0.65;

      cage.rotation.x = -t * 0.07 + ptr.y * 0.18;
      cage.rotation.y = -t * 0.09 + ptr.x * 0.22;

      ring1.rotation.z = t * 0.14;
      ring2.rotation.z = -t * 0.1;
      ring3.rotation.x = Math.PI * 0.48 + Math.sin(t * 0.35) * 0.16;

      rig.position.y = Math.sin(t * 0.55) * 0.12 - scrollRatio * 1.15;
      rig.position.z = -scrollRatio * 2.6;
      const fadeScale = Math.max(0.62, 1 - scrollRatio * 0.18);
      rig.scale.setScalar(fadeScale);

      // Slowly orbit dust field in 3D
      dust.rotation.y = t * 0.025 + ptr.x * 0.08;
      dust.rotation.x = ptr.y * 0.06;

      // Subtle orbiting specular key light so obsidian facets shimmer smoothly
      rimLeft.position.x = -5.0 + Math.sin(t * 0.45) * 1.6;
      rimRight.position.y = -2.4 + Math.cos(t * 0.38) * 1.4;

      renderer.render(scene, camera);
      if (!reduced) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      ringMat3.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
