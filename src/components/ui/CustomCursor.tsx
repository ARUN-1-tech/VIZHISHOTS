"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

const GOLD_PALETTE = [
  "240, 179, 84",  // #F0B354 warm gold glow
  "250, 240, 220", // #FAF0DC cream highlight
  "184, 122, 40",  // #B87A28 burnished amber
];

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    let rafId = 0;
    let cursorX = -100;
    let cursorY = -100;
    let lastMoveX = -100;
    let lastMoveY = -100;
    let insideWindow = false;
    let lastIdleEmit = 0;

    const spawnParticles = (
      x: number,
      y: number,
      count: number,
      speed = 1.2,
      upwardDrift = -0.25
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const vel = (Math.random() * 0.85 + 0.2) * speed;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * vel,
          vy: Math.sin(angle) * vel + upwardDrift,
          size: Math.random() * 2.5 + 1.1,
          alpha: Math.random() * 0.45 + 0.45,
          decay: Math.random() * 0.015 + 0.012,
          color:
            GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        });
      }
      if (particles.length > 150) {
        particles.splice(0, particles.length - 150);
      }
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      insideWindow = true;

      const dist = Math.hypot(cursorX - lastMoveX, cursorY - lastMoveY);
      if (dist > 4) {
        const count = dist > 25 ? 4 : 2;
        spawnParticles(cursorX, cursorY, count, 0.9);
        lastMoveX = cursorX;
        lastMoveY = cursorY;
      }
    };

    const onLeave = () => {
      insideWindow = false;
    };

    const onEnter = () => {
      insideWindow = true;
    };

    const onClick = (e: MouseEvent) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      insideWindow = true;
      spawnParticles(e.clientX, e.clientY, 16, 2.3);
    };

    const render = (now: number) => {
      // Keep the particle trail alive with gentle ambient particles even when stationary
      if (insideWindow && cursorX >= 0 && cursorY >= 0 && now - lastIdleEmit > 90) {
        lastIdleEmit = now;
        spawnParticles(cursorX, cursorY, 1, 0.45, -0.45);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.2);
        glow.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
        glow.addColorStop(0.45, `rgba(${p.color}, ${p.alpha * 0.45})`);
        glow.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onClick, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onClick);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200]"
    />
  );
}
