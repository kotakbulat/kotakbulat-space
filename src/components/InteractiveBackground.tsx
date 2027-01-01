"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface FloatingShape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vAngle: number;
  kind: "square" | "circle";
  tint: "accent" | "cobalt" | "neutral";
  depth: number;
}

interface Ripple {
  x: number;
  y: number;
  bornAt: number;
  duration: number;
  maxRadius: number;
}

function createShapes(width: number, height: number): FloatingShape[] {
  const count = width < 768 ? 10 : 16;
  const shapes: FloatingShape[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (i + 1) * 9301 + 49297;
    const rand = (offset: number) => {
      const s = Math.sin(seed * 0.013 + offset * 78.233) * 43758.5453;
      return s - Math.floor(s);
    };
    const tintRoll = i % 5;
    shapes.push({
      x: rand(1) * width,
      y: rand(2) * height,
      vx: (rand(3) - 0.5) * 14,
      vy: (rand(4) - 0.5) * 10 - 3,
      size: 6 + rand(5) * 11,
      angle: rand(6) * Math.PI * 2,
      vAngle: (rand(7) - 0.5) * 0.25,
      kind: i % 2 === 0 ? "square" : "circle",
      tint: tintRoll === 0 ? "accent" : tintRoll === 2 ? "cobalt" : "neutral",
      depth: 0.35 + rand(8) * 0.65,
    });
  }
  return shapes;
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.5,
      y: height * 0.32,
      targetX: width * 0.5,
      targetY: height * 0.32,
      active: false,
    };

    let shapes: FloatingShape[] = createShapes(width, height);
    const ripples: Ripple[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      shapes = createShapes(width, height);
    };

    resize();

    const spacing = 52;
    const cursorRadius = 155;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const drawFrame = (dt: number, now: number) => {
      const isDark = themeRef.current === "dark";
      ctx.clearRect(0, 0, width, height);

      // Smooth damped pointer interpolation
      const lerp = 1 - Math.pow(0.001, dt);
      pointer.x += (pointer.targetX - pointer.x) * Math.min(lerp, 0.14);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(lerp, 0.14);

      const accentRgb = isDark ? "240, 100, 64" : "217, 78, 42";
      const cobaltRgb = isDark ? "91, 141, 239" : "37, 88, 217";
      const baseDotRgb = isDark ? "154, 163, 178" : "90, 96, 107";
      const baseDotAlpha = isDark ? 0.18 : 0.14;

      // Soft cursor radial glow
      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          220
        );
        glow.addColorStop(0, `rgba(${accentRgb}, ${isDark ? 0.11 : 0.08})`);
        glow.addColorStop(0.55, `rgba(${cobaltRgb}, ${isDark ? 0.045 : 0.03})`);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Prune expired ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].bornAt > ripples[i].duration) {
          ripples.splice(i, 1);
        }
      }

      // Slow continuous drift for the architectural dot-lattice
      const driftX = (elapsed * 7) % spacing;
      const driftY = (elapsed * 4.5) % spacing;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      const activated: Array<{ x: number; y: number; weight: number }> = [];

      for (let r = -1; r < rows; r++) {
        for (let c = -1; c < cols; c++) {
          const baseX = c * spacing + driftX;
          const baseY = r * spacing + driftY;

          // Subtle idle wave motion
          const waveX = Math.sin(elapsed * 0.65 + r * 0.45) * 2.2;
          const waveY = Math.cos(elapsed * 0.55 + c * 0.4) * 2.2;

          let x = baseX + waveX;
          let y = baseY + waveY;
          let energy = 0;

          // Cursor deflection field
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < cursorRadius && dist > 0.001) {
              const t = 1 - dist / cursorRadius;
              const push = t * t * 12;
              x += (dx / dist) * push;
              y += (dy / dist) * push;
              energy = Math.max(energy, t);
              if (dist < 130) {
                activated.push({ x, y, weight: t });
              }
            }
          }

          // Click/tap pulse ripple perturbation
          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const progress = (now - rp.bornAt) / rp.duration;
            if (progress <= 0 || progress >= 1) continue;
            const radius = progress * rp.maxRadius;
            const dx = x - rp.x;
            const dy = y - rp.y;
            const dist = Math.hypot(dx, dy);
            const band = 46;
            const delta = Math.abs(dist - radius);
            if (delta < band && dist > 0.001) {
              const fade = 1 - progress;
              const wave = (1 - delta / band) * fade;
              x += (dx / dist) * wave * 9;
              y += (dy / dist) * wave * 9;
              energy = Math.max(energy, wave * 0.9);
            }
          }

          const dotSize = 1.15 + energy * 1.65;
          if (energy > 0.08) {
            const alpha = Math.min(0.85, baseDotAlpha + energy * 0.55);
            ctx.fillStyle =
              energy > 0.45
                ? `rgba(${accentRgb}, ${alpha})`
                : `rgba(${cobaltRgb}, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(${baseDotRgb}, ${baseDotAlpha})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Hairline architectural tethers between activated nodes near cursor
      if (pointer.active && activated.length > 0) {
        ctx.lineWidth = 0.75;
        for (let i = 0; i < activated.length; i++) {
          const a = activated[i];
          if (a.weight > 0.35) {
            ctx.strokeStyle = `rgba(${accentRgb}, ${(a.weight * (isDark ? 0.22 : 0.16)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
          for (let j = i + 1; j < activated.length; j++) {
            const b = activated[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 66) {
              const w = Math.min(a.weight, b.weight);
              ctx.strokeStyle = `rgba(${cobaltRgb}, ${(w * (isDark ? 0.18 : 0.13)).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw expanding click/tap pulse rings
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        const progress = (now - rp.bornAt) / rp.duration;
        if (progress <= 0 || progress >= 1) continue;
        const radius = progress * rp.maxRadius;
        const alpha = (1 - progress) * (isDark ? 0.35 : 0.25);
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Floating KotakBulat hollow micro-shapes (squares & circles) with subtle cursor parallax
      const normX = (pointer.x / Math.max(width, 1) - 0.5) * 2;
      const normY = (pointer.y / Math.max(height, 1) - 0.5) * 2;

      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];
        if (!reducedMotion) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.angle += s.vAngle * dt;

          const pad = 28;
          if (s.x < -pad) s.x = width + pad;
          if (s.x > width + pad) s.x = -pad;
          if (s.y < -pad) s.y = height + pad;
          if (s.y > height + pad) s.y = -pad;
        }

        const px = s.x - normX * 16 * s.depth;
        const py = s.y - normY * 14 * s.depth;
        const strokeRgb =
          s.tint === "accent"
            ? accentRgb
            : s.tint === "cobalt"
              ? cobaltRgb
              : baseDotRgb;
        const alpha =
          s.tint === "neutral"
            ? isDark
              ? 0.16
              : 0.14
            : isDark
              ? 0.24
              : 0.19;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(s.angle);
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha})`;
        ctx.lineWidth = 1.1;

        if (s.kind === "square") {
          const half = s.size * 0.5;
          ctx.strokeRect(-half, -half, s.size, s.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, s.size * 0.5, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      drawFrame(dt, now);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (rafId) return;
      lastTime = performance.now();
      if (reducedMotion) {
        drawFrame(0, lastTime);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
      if (reducedMotion) drawFrame(0, performance.now());
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        bornAt: performance.now(),
        duration: 780,
        maxRadius: 210,
      });
      if (ripples.length > 5) ripples.shift();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      stopLoop();
      startLoop();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="kb-orb-a absolute -left-32 -top-24 h-[42rem] w-[42rem] rounded-full opacity-[0.14] blur-3xl dark:opacity-[0.16]"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 68%)",
        }}
      />
      <div
        className="kb-orb-b absolute -bottom-40 -right-28 h-[46rem] w-[46rem] rounded-full opacity-[0.12] blur-3xl dark:opacity-[0.15]"
        style={{
          background:
            "radial-gradient(circle, var(--cobalt) 0%, transparent 68%)",
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
