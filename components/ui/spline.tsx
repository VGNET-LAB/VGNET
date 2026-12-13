"use client";

import { Bot } from "lucide-react";
import { useState } from "react";

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export function SplineScene({ className }: SplineSceneProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div
      className={`${className ?? ""} flex min-h-[240px] min-w-[240px] items-center justify-center`}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((event.clientX - rect.left) / rect.width - 0.5) * 16,
          y: ((event.clientY - rect.top) / rect.height - 0.5) * -16,
        });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      aria-label="Interactive VGNet Lab robot"
    >
      <div
        className="relative flex h-52 w-44 items-center justify-center rounded-[2.5rem] border-2 border-[var(--accent)]/70 bg-[var(--hero-bg)]/85 shadow-[0_0_90px_rgba(100,123,70,0.25)] transition-transform duration-200 ease-out sm:h-64 sm:w-56"
        style={{ transform: `perspective(700px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
      >
        <span className="absolute -top-8 left-1/2 h-10 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]" />
        <span className="absolute -top-11 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_22px_var(--accent)]" />
        <Bot className="h-28 w-28 text-[var(--accent)] sm:h-36 sm:w-36" strokeWidth={1.1} />
        <span className="absolute -bottom-3 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-[var(--accent)]/60" />
      </div>
    </div>
  );
}
