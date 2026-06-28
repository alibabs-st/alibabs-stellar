"use client";

import { useEffect, useRef } from "react";

export default function LiveBackgroundClient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let animId: number;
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

    canvas.width = width;
    canvas.height = height;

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

      // Smooth cursor follow
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      // Deep dark base
      ctx.fillStyle = "#05080f";
      ctx.fillRect(0, 0, width, height);

      // Update wave points
      for (const p of points) {
        const dx = p.baseX - mouseX;
        const dy = p.baseY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / (width * 0.45));
        const waveX = Math.sin(t * p.speed * 60 + p.phase) * 6;
        const waveY = Math.cos(t * p.speed * 60 + p.phase * 1.3) * 6;
        const pushX = (dx / (dist + 1)) * influence * -18 * Math.sin(t * 0.03 + dist * 0.012);
        const pushY = (dy / (dist + 1)) * influence * -18 * Math.cos(t * 0.025 + dist * 0.012);
        p.x = p.baseX + waveX + pushX;
        p.y = p.baseY + waveY + pushY;
      }

      const getPoint = (r: number, c: number) => points[r * (COLS + 1) + c];

      // Draw gold-tinted wave mesh
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = getPoint(r, c);
          const dx = p.baseX - mouseX;
          const dy = p.baseY - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const glow = Math.max(0, 1 - dist / (width * 0.35));
          const alpha = 0.03 + glow * 0.09;
          const lightness = Math.floor(10 + glow * 12);

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(getPoint(r, c + 1).x, getPoint(r, c + 1).y);
          ctx.lineTo(getPoint(r + 1, c + 1).x, getPoint(r + 1, c + 1).y);
          ctx.lineTo(getPoint(r + 1, c).x, getPoint(r + 1, c).y);
          ctx.closePath();

          // Gold-tinted fill (hue 38 = warm amber/gold)
          ctx.fillStyle = `hsla(38, 80%, ${lightness}%, ${alpha})`;
          ctx.fill();

          // Subtle gold grid lines
          ctx.strokeStyle = `hsla(38, 65%, ${8 + glow * 8}%, ${0.05 + glow * 0.12})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Gold radial glow at cursor
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, width * 0.3);
      grad.addColorStop(0,   "hsla(38, 90%, 18%, 0.22)");
      grad.addColorStop(0.5, "hsla(38, 70%, 12%, 0.10)");
      grad.addColorStop(1,   "hsla(38, 50%,  6%, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      animId = requestAnimationFrame(draw);
    }

    draw();

    const onMove  = (e: MouseEvent)  => { targetX = e.clientX; targetY = e.clientY; };
    const onTouch = (e: TouchEvent)  => { targetX = e.touches[0].clientX; targetY = e.touches[0].clientY; };
    const onResize = () => {
      width  = window.innerWidth;
      height = window.innerHeight;
      canvas.width  = width;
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
    window.addEventListener("resize",    onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("touchmove",  onTouch);
      window.removeEventListener("resize",     onResize);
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
