"use client";

import { useEffect, useRef } from "react";

export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetX = mouseX;
    let targetY = mouseY;
    let animId: number;

    canvas.width = width;
    canvas.height = height;

    // Wave grid
    const COLS = 32;
    const ROWS = 20;
    const points: { x: number; y: number; baseX: number; baseY: number; phase: number; speed: number }[] = [];

    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        points.push({
          x: (c / COLS) * width,
          y: (r / ROWS) * height,
          baseX: (c / COLS) * width,
          baseY: (r / ROWS) * height,
          phase: Math.random() * Math.PI * 2,
          speed: 0.003 + Math.random() * 0.004,
        });
      }
    }

    let t = 0;

    function draw() {
      if (!ctx) return;
      t += 1;

      // Smooth mouse follow
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      // Dark navy base
      ctx.fillStyle = "#060f1e";
      ctx.fillRect(0, 0, width, height);

      // Update wave points
      for (const p of points) {
        const dx = p.baseX - mouseX;
        const dy = p.baseY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / (width * 0.45));

        const waveX = Math.sin(t * p.speed * 60 + p.phase) * 6;
        const waveY = Math.cos(t * p.speed * 60 + p.phase * 1.3) * 6;

        // Ocean swell toward cursor
        const pushX = (dx / (dist + 1)) * influence * -18 * Math.sin(t * 0.03 + dist * 0.012);
        const pushY = (dy / (dist + 1)) * influence * -18 * Math.cos(t * 0.025 + dist * 0.012);

        p.x = p.baseX + waveX + pushX;
        p.y = p.baseY + waveY + pushY;
      }

      // Draw wave mesh
      const getPoint = (r: number, c: number) => points[r * (COLS + 1) + c];

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = getPoint(r, c);
          const dx = p.baseX - mouseX;
          const dy = p.baseY - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const glow = Math.max(0, 1 - dist / (width * 0.35));

          // Deeper ocean colors — no bright blue
          const alpha = 0.03 + glow * 0.08;
          const lightness = Math.floor(12 + glow * 10);

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(getPoint(r, c + 1).x, getPoint(r, c + 1).y);
          ctx.lineTo(getPoint(r + 1, c + 1).x, getPoint(r + 1, c + 1).y);
          ctx.lineTo(getPoint(r + 1, c).x, getPoint(r + 1, c).y);
          ctx.closePath();

          ctx.fillStyle = `hsla(220, 70%, ${lightness}%, ${alpha})`;
          ctx.fill();

          // Subtle grid lines like ocean surface
          ctx.strokeStyle = `hsla(215, 60%, ${10 + glow * 8}%, ${0.06 + glow * 0.1})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Soft radial glow at cursor — deep navy, not bright
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, width * 0.3);
      grad.addColorStop(0, "hsla(220, 80%, 14%, 0.18)");
      grad.addColorStop(0.5, "hsla(218, 70%, 10%, 0.08)");
      grad.addColorStop(1, "hsla(222, 60%, 6%, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      animId = requestAnimationFrame(draw);
    }

    draw();

    const onMove = (e: MouseEvent) => { targetX = e.clientX; targetY = e.clientY; };
    const onTouch = (e: TouchEvent) => {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
    };
    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      for (let r = 0; r <= ROWS; r++) {
        for (let c = 0; c <= COLS; c++) {
          const p = points[r * (COLS + 1) + c];
          p.baseX = (c / COLS) * width;
          p.baseY = (r / ROWS) * height;
        }
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
