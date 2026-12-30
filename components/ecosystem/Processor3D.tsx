"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  BRAND_ACCENT,
  BRAND_ACCENT_DARK,
  BRAND_ACCENT_LIGHT,
} from "@/lib/theme-colors";

interface Processor3DProps {
  /** Normalized scroll progress (0..1) for subtle 3D rotation */
  scrollProgressRef: React.MutableRefObject<number>;
  /** Boosts energy pulse when any expertise node is hovered */
  isBoosted: boolean;
  className?: string;
}

export default function Processor3D({
  scrollProgressRef,
  isBoosted,
  className = "",
}: Processor3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const boostedRef = useRef(isBoosted);

  useEffect(() => {
    boostedRef.current = isBoosted;
  }, [isBoosted]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    camera.position.set(0, 4.4, 5.1);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting: Metallic reflections + warm #EFBE8A rim
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf7d7b2, 1.9);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xefbe8a, 1.1);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight(
      new THREE.Color(BRAND_ACCENT),
      1.6,
      6
    );
    corePointLight.position.set(0, 0.9, 0);
    scene.add(corePointLight);

    // Subtle 3D perspective grid beneath the chip
    const grid = new THREE.GridHelper(
      8.5,
      14,
      new THREE.Color(BRAND_ACCENT_DARK),
      0x2c2f33
    );
    grid.position.y = -0.65;
    const gridMats = Array.isArray(grid.material)
      ? grid.material
      : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    scene.add(grid);

    // Central Microchip Assembly
    const chipGroup = new THREE.Group();
    scene.add(chipGroup);

    const accentColor = new THREE.Color(BRAND_ACCENT);
    const accentLightColor = new THREE.Color(BRAND_ACCENT_LIGHT);

    // 1. Dark anodized substrate base
    const baseGeo = new THREE.BoxGeometry(2.55, 0.16, 2.55);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1a1c1e,
      metalness: 0.72,
      roughness: 0.34,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    chipGroup.add(baseMesh);

    // Glowing #EFBE8A edge wireframe on substrate
    const baseEdges = new THREE.EdgesGeometry(baseGeo);
    const edgeLineMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.55,
    });
    const baseWire = new THREE.LineSegments(baseEdges, edgeLineMat);
    chipGroup.add(baseWire);

    // 2. Brushed metallic heat-spreader cap
    const capGeo = new THREE.BoxGeometry(1.78, 0.22, 1.78);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x25282b,
      metalness: 0.88,
      roughness: 0.24,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 0.18;
    chipGroup.add(capMesh);

    const capEdges = new THREE.EdgesGeometry(capGeo);
    const capEdgeMat = new THREE.LineBasicMaterial({
      color: accentLightColor,
      transparent: true,
      opacity: 0.7,
    });
    const capWire = new THREE.LineSegments(capEdges, capEdgeMat);
    capWire.position.y = 0.18;
    chipGroup.add(capWire);

    // 3. Glowing Inner AI Core + Pulsing Ring
    const coreGeo = new THREE.BoxGeometry(0.74, 0.06, 0.74);
    const coreMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.9,
      metalness: 0.4,
      roughness: 0.2,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.y = 0.31;
    chipGroup.add(coreMesh);

    const ringGeo = new THREE.RingGeometry(0.56, 0.62, 4);
    const ringMat = new THREE.MeshBasicMaterial({
      color: accentLightColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.rotation.z = Math.PI / 4;
    ringMesh.position.y = 0.305;
    chipGroup.add(ringMesh);

    // 4. Precision Gold Contact Pins around all 4 sides
    const pinGeo = new THREE.BoxGeometry(0.08, 0.07, 0.24);
    const pinMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      metalness: 0.85,
      roughness: 0.22,
      emissive: new THREE.Color(BRAND_ACCENT_DARK),
      emissiveIntensity: 0.25,
    });
    const pinPositions = [-0.9, -0.675, -0.45, -0.225, 0, 0.225, 0.45, 0.675, 0.9];
    const pinsGroup = new THREE.Group();
    pinPositions.forEach((offset) => {
      // Front & Back
      const pFront = new THREE.Mesh(pinGeo, pinMat);
      pFront.position.set(offset, -0.02, 1.36);
      pinsGroup.add(pFront);

      const pBack = new THREE.Mesh(pinGeo, pinMat);
      pBack.position.set(offset, -0.02, -1.36);
      pinsGroup.add(pBack);

      // Left & Right
      const pLeft = new THREE.Mesh(pinGeo, pinMat);
      pLeft.rotation.y = Math.PI / 2;
      pLeft.position.set(-1.36, -0.02, offset);
      pinsGroup.add(pLeft);

      const pRight = new THREE.Mesh(pinGeo, pinMat);
      pRight.rotation.y = Math.PI / 2;
      pRight.position.set(1.36, -0.02, offset);
      pinsGroup.add(pRight);
    });
    chipGroup.add(pinsGroup);

    // 5. Orbiting Energy Light Particle
    const orbGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const orbMat = new THREE.MeshBasicMaterial({
      color: accentLightColor,
    });
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    chipGroup.add(orbMesh);

    // Pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    let boostMix = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      boostMix += ((boostedRef.current ? 1 : 0) - boostMix) * 0.08;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (!prefersReducedMotion) {
        // Subtle idle float & scroll-linked rotation
        chipGroup.position.y = Math.sin(t * 1.6) * 0.08;
        const scrollRot = (scrollProgressRef.current - 0.5) * 0.45;
        chipGroup.rotation.y =
          Math.PI / 4 + scrollRot + pointer.x * 0.14 + Math.sin(t * 0.5) * 0.04;
        chipGroup.rotation.x = pointer.y * 0.09;

        // Soft energy pulse on core & edges
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
        coreMat.emissiveIntensity = 0.75 + pulse * 0.55 + boostMix * 0.9;
        corePointLight.intensity = 1.3 + pulse * 0.8 + boostMix * 1.5;
        edgeLineMat.opacity = 0.42 + pulse * 0.28 + boostMix * 0.25;
        ringMat.opacity = 0.45 + pulse * 0.35 + boostMix * 0.2;

        // Orbiting light travelling around the chip perimeter
        const orbAngle = t * 1.35;
        const r = 1.65;
        orbMesh.position.set(
          Math.cos(orbAngle) * r,
          0.22 + Math.sin(t * 3) * 0.04,
          Math.sin(orbAngle) * r
        );
      } else {
        chipGroup.rotation.y = Math.PI / 4;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      baseGeo.dispose();
      baseEdges.dispose();
      baseMat.dispose();
      edgeLineMat.dispose();
      capGeo.dispose();
      capEdges.dispose();
      capMat.dispose();
      capEdgeMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
