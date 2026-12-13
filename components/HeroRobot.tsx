"use client";

import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/spline";

export function HeroRobot() {
  return (
    <Card className="relative z-30 min-h-[620px] overflow-hidden rounded-none border-0 bg-[var(--hero-bg)] text-[var(--hero-copy)] shadow-none md:min-h-[700px]">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="var(--accent)"
      />

      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between gap-10 px-6 py-24 sm:px-10 md:min-h-[700px] md:px-12 lg:flex-row lg:items-center lg:py-28">
        <div className="max-w-2xl pointer-events-none">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent)]">
            IISER Thiruvananthapuram / School of Data Science
          </p>
          <h1 className="max-w-xl text-5xl font-bold leading-[0.98] tracking-[-0.06em] text-[var(--hero-copy)] sm:text-7xl lg:text-[6.8rem]">
            VGNet <span className="text-[var(--accent)]">Lab</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--hero-muted)] md:text-xl">
            Building intelligent systems that learn, communicate, and act at the edge.
            Researching federated learning, robotics, IoT, and next-generation networks.
          </p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <a href="/projects" className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--hero-bg)] transition hover:bg-[var(--accent-hover)]">Explore the work</a>
            <a href="/opportunities" className="rounded-full border border-[var(--accent)]/40 px-6 py-3 text-sm font-bold text-[var(--hero-copy)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">Join the lab <span aria-hidden="true">&#8599;</span></a>
          </div>
        </div>

        <div className="hero-console relative h-[330px] w-full max-w-xl lg:h-[500px]" aria-label="VGNet Lab research console">
          <div className="hero-console__grid absolute inset-0 rounded-[2rem] border border-white/15" />
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="absolute inset-0 z-10 h-full w-full"
          />
          <div className="absolute bottom-0 right-0 z-20 h-12 w-44 rounded-tl-2xl bg-[var(--hero-bg)]" aria-hidden="true" />
        </div>
      </div>
    </Card>
  );
}
