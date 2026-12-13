"use client";

import { memo, useEffect, useRef } from "react";

const TWO_PI = Math.PI * 2;

type Dot = { ax: number; ay: number; sx: number; sy: number };

interface DotFieldProps {
  dotRadius?: number;
  dotSpacing?: number;
  cursorRadius?: number;
  bulgeStrength?: number;
  glowRadius?: number;
  gradientFrom?: string;
  gradientTo?: string;
  glowColor?: string;
  className?: string;
}

const DotField = memo(function DotField({
  dotRadius = 1.5,
  dotSpacing = 14,
  cursorRadius = 500,
  bulgeStrength = 67,
  glowRadius = 160,
  gradientFrom,
  gradientTo,
  glowColor,
  className = "",
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const dots: Dot[] = [];
    const pointer = { x: -9999, y: -9999, speed: 0, previousX: -9999, previousY: -9999 };
    let width = 0;
    let height = 0;
    let frameId = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const cssColor = (name: string, fallback: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

    const rebuild = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      dots.length = 0;
      const step = dotRadius + dotSpacing;
      const columns = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const padX = (width - (columns - 1) * step) / 2;
      const padY = (height - (rows - 1) * step) / 2;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const ax = padX + column * step;
          const ay = padY + row * step;
          dots.push({ ax, ay, sx: ax, sy: ay });
        }
      }
    };

    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(rebuild, 80);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const animate = () => {
      const dx = pointer.x - pointer.previousX;
      const dy = pointer.y - pointer.previousY;
      pointer.speed += (Math.sqrt(dx * dx + dy * dy) - pointer.speed) * 0.15;
      pointer.previousX = pointer.x;
      pointer.previousY = pointer.y;

      context.clearRect(0, 0, width, height);
      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, gradientFrom || cssColor("--dot-from", "rgba(100, 123, 70, 0.32)"));
      gradient.addColorStop(1, gradientTo || cssColor("--dot-to", "rgba(154, 169, 108, 0.22)"));
      context.fillStyle = gradient;
      context.beginPath();

      const radiusSquared = cursorRadius * cursorRadius;
      const engagement = Math.min(pointer.speed / 5, 1);

      for (const dot of dots) {
        const offsetX = pointer.x - dot.ax;
        const offsetY = pointer.y - dot.ay;
        const distanceSquared = offsetX * offsetX + offsetY * offsetY;
        if (distanceSquared < radiusSquared && engagement > 0.01) {
          const distance = Math.sqrt(distanceSquared);
          const force = (1 - distance / cursorRadius) ** 2 * bulgeStrength * engagement;
          const angle = Math.atan2(offsetY, offsetX);
          dot.sx += (dot.ax - Math.cos(angle) * force - dot.sx) * 0.15;
          dot.sy += (dot.ay - Math.sin(angle) * force - dot.sy) * 0.15;
        } else {
          dot.sx += (dot.ax - dot.sx) * 0.1;
          dot.sy += (dot.ay - dot.sy) * 0.1;
        }
        context.moveTo(dot.sx + dotRadius / 2, dot.sy);
        context.arc(dot.sx, dot.sy, dotRadius / 2, 0, TWO_PI);
      }

      context.fill();
      frameId = requestAnimationFrame(animate);
    };

    rebuild();
    animate();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [bulgeStrength, cursorRadius, dotRadius, dotSpacing, gradientFrom, gradientTo]);

  return (
    <div className={`pointer-events-none fixed inset-0 z-20 opacity-45 mix-blend-multiply dark:mix-blend-screen ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="dot-field-glow">
            <stop offset="0%" stopColor={glowColor || "var(--dot-glow)"} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle ref={glowRef} cx="-9999" cy="-9999" r={glowRadius} fill="url(#dot-field-glow)" opacity="0" />
      </svg>
    </div>
  );
});

DotField.displayName = "DotField";

export default DotField;
