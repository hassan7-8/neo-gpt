"use client";

import { useEffect, useRef } from "react";

/**
 * A slow, glossy 3D crystal with gold rings and floating sparks.
 * - Follows the mouse / finger a little (parallax).
 * - Pauses when off-screen or the tab is hidden, so it never wastes battery.
 * - Draws one still frame (no motion) for people who prefer reduced motion.
 * - If WebGL is not available it silently renders nothing; the page still looks fine.
 */
export default function Hero3D({ interactive = false }: { interactive?: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      try {
        const { Mesh, TorusGeometry, PointLight, IcosahedronGeometry, WebGLRenderer, Scene, PointsMaterial, Points, PerspectiveCamera, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, Group, Clock, BufferGeometry, BufferAttribute, AmbientLight } = await import("three");
        const THREE = { Mesh, TorusGeometry, PointLight, IcosahedronGeometry, WebGLRenderer, Scene, PointsMaterial, Points, PerspectiveCamera, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, Group, Clock, BufferGeometry, BufferAttribute, AmbientLight };
        if (cancelled) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0x000000, 0);
        el.appendChild(renderer.domElement);
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        camera.position.set(0, 0, 9);

        scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        const key = new THREE.PointLight(0xf1c96b, 60, 30);
        key.position.set(4, 4, 6);
        scene.add(key);
        const rim = new THREE.PointLight(0x7fe3c4, 45, 30);
        rim.position.set(-5, -2, 4);
        scene.add(rim);

        const group = new THREE.Group();
        scene.add(group);

        const crystal = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.35, 1),
          new THREE.MeshPhysicalMaterial({
            color: 0x1b1712,
            metalness: 0.9,
            roughness: 0.18,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            flatShading: true,
          }),
        );
        group.add(crystal);

        const wire = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.42, 1),
          new THREE.MeshBasicMaterial({ color: 0xe0b84f, wireframe: true, transparent: true, opacity: 0.35 }),
        );
        group.add(wire);

        const ringMat = new THREE.MeshStandardMaterial({ color: 0xe0b84f, metalness: 1, roughness: 0.25 });
        const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.025, 16, 160), ringMat);
        const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.018, 16, 160), ringMat);
        ringA.rotation.x = 1.2;
        ringB.rotation.set(0.5, 0.9, 0);
        group.add(ringA, ringB);

        const COUNT = 140;
        const pos = new Float32Array(COUNT * 3);
        for (let i = 0; i < COUNT; i++) {
          const r = 2.8 + Math.random() * 2.4;
          const a = Math.random() * Math.PI * 2;
          const b = Math.acos(2 * Math.random() - 1);
          pos[i * 3] = r * Math.sin(b) * Math.cos(a);
          pos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a);
          pos[i * 3 + 2] = r * Math.cos(b);
        }
        const sparksGeo = new THREE.BufferGeometry();
        sparksGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const sparks = new THREE.Points(
          sparksGeo,
          new THREE.PointsMaterial({ color: 0xf1c96b, size: 0.03, transparent: true, opacity: 0.8 }),
        );
        scene.add(sparks);

        const resize = () => {
          const w = el.clientWidth || 1;
          const h = el.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        const target = { x: 0, y: 0 };
        let kick = 0;
        let hover = false;
        const onDown = () => { kick = 9; };
        const onEnter = () => { hover = true; };
        const onLeave = () => { hover = false; };
        if (interactive) {
          el.addEventListener("pointerdown", onDown);
          el.addEventListener("pointerenter", onEnter);
          el.addEventListener("pointerleave", onLeave);
        }
        const onMove = (e: PointerEvent) => {
          target.x = (e.clientX / window.innerWidth - 0.5) * 2;
          target.y = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let visible = true;
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        io.observe(el);

        let raf = 0;
        const clock = new THREE.Clock();
        const frame = () => {
          raf = requestAnimationFrame(frame);
          if (!visible || document.hidden) return;
          const t = clock.getElapsedTime();
          kick *= 0.94;
          crystal.rotation.set(t * 0.18 + kick * 0.15, t * 0.25 + kick * 0.2, 0);
          const sc = hover ? 1.12 : 1;
          group.scale.setScalar(group.scale.x + (sc - group.scale.x) * 0.08);
          wire.rotation.copy(crystal.rotation);
          ringA.rotation.z = t * 0.2;
          ringB.rotation.z = -t * 0.14;
          sparks.rotation.y = t * 0.03;
          group.position.y = Math.sin(t * 0.8) * 0.12;
          group.rotation.y += (target.x * 0.5 - group.rotation.y) * 0.04;
          group.rotation.x += (target.y * 0.3 - group.rotation.x) * 0.04;
          renderer.render(scene, camera);
        };
        if (reduce) renderer.render(scene, camera);
        else frame();

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          window.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerdown", onDown);
          el.removeEventListener("pointerenter", onEnter);
          el.removeEventListener("pointerleave", onLeave);
          scene.traverse((o) => {
            const m = o as import("three").Mesh;
            m.geometry?.dispose?.();
            const mat = m.material as import("three").Material | import("three").Material[] | undefined;
            if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
            else mat?.dispose?.();
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // No WebGL: the page simply shows without the 3D object.
      }
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [interactive]);

  return (
    <div
      ref={host}
      aria-hidden
      className={`absolute inset-0 ${interactive ? "cursor-grab touch-manipulation active:cursor-grabbing" : "pointer-events-none"}`}
    />
  );
}
