"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxComponentProps {
  image?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function ParallaxComponent({
  image = "/images/drone.avif",
  eyebrow = "Field Intelligence",
  title = "Research that leaves the lab.",
  description = "From autonomous rovers to aerial sensing, VGNet turns distributed intelligence into systems that operate reliably where connectivity is imperfect.",
}: ParallaxComponentProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = parallaxRef.current;
    const layers = root?.querySelectorAll<HTMLElement>("[data-parallax-layer]");

    if (!root || !layers?.length) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    layers.forEach((layer, index) => {
      timeline.to(layer, { yPercent: [16, 10, 6][index] ?? 4, ease: "none" }, 0);
    });

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section ref={parallaxRef} data-animate="parallax" className="py-8 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#242427] text-[#f7f7f5] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div className="grid items-end gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative z-10 pb-2 lg:pb-6">
              <p className="mb-4 font-satoshi text-[11px] uppercase tracking-[0.16em] text-white/50">
                &bull; {eyebrow}
              </p>
              <h2 className="max-w-lg font-cal-sans text-3xl sm:text-5xl leading-[1.05] tracking-[-0.03em] text-white">
                {title}
              </h2>
              <p className="mt-5 max-w-md font-matter text-sm sm:text-base leading-relaxed text-[#a1a1a8]">
                {description}
              </p>
            </div>

            <div className="relative h-[340px] sm:h-[420px] lg:h-[460px] overflow-hidden rounded-[22px] border border-white/10 bg-[#18181b]">
              <div data-parallax-layer className="absolute -inset-10">
                <Image
                  src={image}
                  alt="Drone research equipment in the VGNet Lab"
                  fill
                  className="object-cover opacity-70"
                  sizes="(max-width: 1024px) 100vw, 720px"
                />
              </div>
              <div
                data-parallax-layer
                className="absolute inset-0 bg-gradient-to-t from-[#18181b]/90 via-transparent to-black/20"
              />
              <div
                data-parallax-layer
                className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 max-w-sm border-l border-white/50 pl-4"
              >
                <p className="font-satoshi text-[10px] uppercase tracking-[0.16em] text-white/70">
                  Autonomy / Sensing / Resilience
                </p>
                <p className="mt-1.5 font-cal-sans text-xl sm:text-2xl text-white">
                  The edge is wherever the question is.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
