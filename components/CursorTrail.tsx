"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const mouseRef = useRef({ x: -100, y: -100 });
  const hueRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    if (!canvas || !dot) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", onMove);

    const MAX_TRAIL = 28;
    const MAX_AGE = 28;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add current mouse pos to trail
      trailRef.current.push({
        x: mouseRef.current.x,
        y: mouseRef.current.y,
        age: 0,
      });

      // Age all points
      trailRef.current = trailRef.current
        .map((p) => ({ ...p, age: p.age + 1 }))
        .filter((p) => p.age < MAX_AGE)
        .slice(-MAX_TRAIL);

      // Cycle hue
      hueRef.current = (hueRef.current + 2) % 360;

      // Draw trail
      trailRef.current.forEach((point, i) => {
        const progress = i / trailRef.current.length;
        const size = progress * 12 + 1;
        const alpha = (1 - point.age / MAX_AGE) * progress;
        const hue = (hueRef.current + i * 8) % 360;

        ctx.beginPath();
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 100%, 60%, ${alpha})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `hsl(${hue}, 100%, 60%)`;
        ctx.fill();
      });

      // Draw cursor ring
      const { x, y } = mouseRef.current;
      const ringHue = hueRef.current;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${ringHue}, 100%, 70%, 0.6)`;
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsl(${ringHue}, 100%, 70%)`;
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cursor-canvas" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
