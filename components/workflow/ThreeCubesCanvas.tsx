// KEY: ENSROLLWORKFLOW (Archived on-scroll 3D & morphing animation preset)
// "use client";
// 
// import React, { useEffect, useRef } from "react";
// import * as THREE from "three";
// import { CUBES_DATA } from "./cubes-data";
// 
// interface ThreeCubesCanvasProps {
//   /** Normalized scroll progress from 0 to 1 across the 6 formations */
//   progressRef: React.MutableRefObject<number>;
// }
// 
// export default function ThreeCubesCanvas({
//   progressRef,
// }: ThreeCubesCanvasProps) {
//   const containerRef = useRef<HTMLDivElement>(null);
// 
//   useEffect(() => {
//     const container = containerRef.current;
//     if (!container) return;
// 
//     const width = container.clientWidth || window.innerWidth;
//     const height = container.clientHeight || window.innerHeight;
// 
//     // Scene
//     const scene = new THREE.Scene();
// 
//     // Camera: Elevated architectural 3/4 view (low FOV for near-isometric look)
//     const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
//     const baseCamPos = new THREE.Vector3(0, 11.5, 13.5);
//     camera.position.copy(baseCamPos);
//     camera.lookAt(0.4, 0.9, 0);
// 
//     // Renderer
//     const renderer = new THREE.WebGLRenderer({
//       antialias: true,
//       alpha: true,
//       powerPreference: "high-performance",
//     });
//     renderer.setSize(width, height);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     renderer.shadowMap.enabled = true;
//     renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//     renderer.toneMapping = THREE.ACESFilmicToneMapping;
//     renderer.toneMappingExposure = 1.04;
//     container.appendChild(renderer.domElement);
// 
//     // Lighting: Warm sunlit directional light + soft hemisphere fill
//     const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xcbc2b2, 0.85);
//     scene.add(hemiLight);
// 
//     const sunLight = new THREE.DirectionalLight(0xfffaf0, 1.65);
//     sunLight.position.set(-7, 13, 8);
//     sunLight.castShadow = true;
//     sunLight.shadow.mapSize.width = 2048;
//     sunLight.shadow.mapSize.height = 2048;
//     sunLight.shadow.camera.near = 1;
//     sunLight.shadow.camera.far = 35;
//     const d = 9;
//     sunLight.shadow.camera.left = -d;
//     sunLight.shadow.camera.right = d;
//     sunLight.shadow.camera.top = d;
//     sunLight.shadow.camera.bottom = -d;
//     sunLight.shadow.bias = -0.0005;
//     scene.add(sunLight);
// 
//     // Subtle rim light from right
//     const rimLight = new THREE.DirectionalLight(0xf6efe2, 0.45);
//     rimLight.position.set(8, 6, -5);
//     scene.add(rimLight);
// 
//     // Seamless Shadow-only Ground Plane
//     const groundGeo = new THREE.PlaneGeometry(50, 50);
//     const groundMat = new THREE.ShadowMaterial({
//       opacity: 0.19,
//     });
//     const ground = new THREE.Mesh(groundGeo, groundMat);
//     ground.rotation.x = -Math.PI / 2;
//     ground.position.y = 0;
//     ground.receiveShadow = true;
//     scene.add(ground);
// 
//     // Create 27 Cube Meshes
//     const boxGeo = new THREE.BoxGeometry(1, 1, 1);
//     const meshes: THREE.Mesh[] = CUBES_DATA.map((spec) => {
//       const mat = new THREE.MeshStandardMaterial({
//         color: new THREE.Color(spec.color),
//         roughness: spec.isAccent ? 0.38 : 0.72,
//         metalness: spec.isAccent ? 0.08 : 0.02,
//       });
//       const mesh = new THREE.Mesh(boxGeo, mat);
//       mesh.castShadow = true;
//       mesh.receiveShadow = true;
// 
//       const f0 = spec.formations[0];
//       mesh.position.set(...f0.pos);
//       mesh.rotation.set(...f0.rot);
//       mesh.scale.set(...f0.scale);
//       scene.add(mesh);
//       return mesh;
//     });
// 
//     // Mouse parallax state
//     const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
//     const onPointerMove = (e: PointerEvent) => {
//       const rect = container.getBoundingClientRect();
//       mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
//       mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
//     };
//     window.addEventListener("pointermove", onPointerMove, { passive: true });
// 
//     // Resize handler
//     const onResize = () => {
//       if (!container) return;
//       const w = container.clientWidth;
//       const h = container.clientHeight;
//       if (w === 0 || h === 0) return;
//       camera.aspect = w / h;
//       // On narrow mobile screens, pull camera slightly back so all blocks fit
//       const mobileFactor = w < 768 ? 1.32 : 1;
//       baseCamPos.set(0, 11.5 * mobileFactor, 13.5 * mobileFactor);
//       camera.updateProjectionMatrix();
//       renderer.setSize(w, h);
//     };
//     onResize();
//     window.addEventListener("resize", onResize);
// 
//     // Smooth animation loop
//     let smoothedProgress = 0;
//     let rafId = 0;
//     const clock = new THREE.Clock();
// 
//     const animate = () => {
//       rafId = requestAnimationFrame(animate);
//       const elapsed = clock.getElapsedTime();
// 
//       // Smoothly damp scroll progress
//       const targetProgress = Math.max(0, Math.min(1, progressRef.current));
//       smoothedProgress += (targetProgress - smoothedProgress) * 0.085;
// 
//       // Map 0..1 into 0..5 formation index
//       const scaled = smoothedProgress * 5;
//       const idxA = Math.min(4, Math.floor(scaled));
//       const idxB = Math.min(5, idxA + 1);
//       const localT = scaled - idxA;
//       // Smoothstep easing between formations
//       const easeT = localT * localT * (3 - 2 * localT);
// 
//       // Update each cube transform
//       for (let i = 0; i < meshes.length; i++) {
//         const mesh = meshes[i];
//         const spec = CUBES_DATA[i];
//         const a = spec.formations[idxA];
//         const b = spec.formations[idxB];
// 
//         // Subtle organic float on hero accent cube
//         const floatY = spec.isAccent ? Math.sin(elapsed * 2.1) * 0.04 : 0;
// 
//         mesh.position.set(
//           THREE.MathUtils.lerp(a.pos[0], b.pos[0], easeT),
//           THREE.MathUtils.lerp(a.pos[1], b.pos[1], easeT) + floatY,
//           THREE.MathUtils.lerp(a.pos[2], b.pos[2], easeT)
//         );
//         mesh.rotation.set(
//           THREE.MathUtils.lerp(a.rot[0], b.rot[0], easeT),
//           THREE.MathUtils.lerp(a.rot[1], b.rot[1], easeT),
//           THREE.MathUtils.lerp(a.rot[2], b.rot[2], easeT)
//         );
//         mesh.scale.set(
//           THREE.MathUtils.lerp(a.scale[0], b.scale[0], easeT),
//           THREE.MathUtils.lerp(a.scale[1], b.scale[1], easeT),
//           THREE.MathUtils.lerp(a.scale[2], b.scale[2], easeT)
//         );
//       }
// 
//       // Smooth mouse parallax on camera
//       mouse.x += (mouse.tx - mouse.x) * 0.05;
//       mouse.y += (mouse.ty - mouse.y) * 0.05;
//       camera.position.x = baseCamPos.x + mouse.x * 0.55;
//       camera.position.y = baseCamPos.y - mouse.y * 0.35;
//       camera.position.z = baseCamPos.z;
//       camera.lookAt(0.4, 0.9, 0);
// 
//       renderer.render(scene, camera);
//     };
// 
//     animate();
// 
//     return () => {
//       cancelAnimationFrame(rafId);
//       window.removeEventListener("pointermove", onPointerMove);
//       window.removeEventListener("resize", onResize);
//       boxGeo.dispose();
//       groundGeo.dispose();
//       groundMat.dispose();
//       meshes.forEach((m) => {
//         (m.material as THREE.Material).dispose();
//       });
//       renderer.dispose();
//       if (renderer.domElement.parentNode === container) {
//         container.removeChild(renderer.domElement);
//       }
//     };
//   }, [progressRef]);
// 
//   return (
//     <div
//       ref={containerRef}
//       className="w-full h-full pointer-events-none select-none"
//       aria-hidden="true"
//     />
//   );
// }
export {};
