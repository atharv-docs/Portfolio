"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { CRT_FRAGMENT_SHADER, CRT_VERTEX_SHADER } from "@/lib/crt-shader";

export function CrtShaderCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const touch = window.matchMedia?.("(pointer: coarse)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: touch ? "low-power" : "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, touch ? 1 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHeroWeight: { value: 1.0 },
      uGlitch: { value: 0.0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: CRT_VERTEX_SHADER,
      fragmentShader: CRT_FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let glitch = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      const dist = Math.hypot(nx - targetMouseX, ny - targetMouseY);
      targetMouseX = nx;
      targetMouseY = ny;
      if (dist > 0.03) {
        glitch = Math.min(1, glitch + dist * 3.0);
      }
    };

    let rafId = 0;
    let lastFrame = 0;
    const start = performance.now();
    const renderLoop = (now: number) => {
      rafId = 0;
      if (!reducedMotion) rafId = window.requestAnimationFrame(renderLoop);
      if (touch && !reducedMotion && lastFrame > 0 && now - lastFrame < 32) return;
      lastFrame = now;
      uniforms.uTime.value = (now - start) / 1000;
      uniforms.uMouse.value.x += (targetMouseX - uniforms.uMouse.value.x) * 0.08;
      uniforms.uMouse.value.y += (targetMouseY - uniforms.uMouse.value.y) * 0.08;
      glitch *= 0.92;
      uniforms.uGlitch.value = glitch;

      renderer?.render(scene, camera);
    };

    const onScroll = () => {
      const h = Math.max(window.innerHeight, 1);
      uniforms.uHeroWeight.value = Math.max(0, 1 - window.scrollY / (h * 0.9));
      // The opaque sections below the hero completely cover this canvas.
      if (window.scrollY >= h) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId && !reducedMotion) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const onResize = () => {
      if (!renderer) return;
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      onScroll();
      if (reducedMotion) renderLoop(performance.now());
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    if (reducedMotion) renderLoop(start);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#070709]"
    />
  );
}
