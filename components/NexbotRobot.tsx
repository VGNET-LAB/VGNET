"use client";

import { SplineScene } from "@/components/ui/splite";

export default function NexbotRobot() {
  return (
    <div className="relative h-[280px] sm:h-[360px] lg:h-[420px] w-full max-w-full overflow-hidden bg-transparent">
      <div className="w-full bg-transparent" style={{ height: "calc(100% + 85px)" }}>
        <SplineScene
          scene="https://prod.spline.design/OcbqTYU84ZcGOM6x/scene.splinecode"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
