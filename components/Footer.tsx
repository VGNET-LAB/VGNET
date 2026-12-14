"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUp, Code2, GraduationCap, Globe, Mail } from "lucide-react";
import MaskedHeading from "@/components/ui/MaskedHeading";

const Topography = dynamic(() => import("@/components/ui/Topography"), { ssr: false });

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" data-section="contact" className="relative z-10 pb-6 pt-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#242427] text-[#f7f7f5] px-5 py-7 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-25">
            <Topography
              color="#4f7cff"
              lineCount={22}
              lineWidth={1.2}
              elevation={1}
              foreground={0.2}
              tilt={32}
              speed={0.25}
              direction="forward"
              glow={0.6}
              depthOfField={0.4}
              fog={0.35}
              hoverEffect="lift"
              clickEffect="pulse"
              majorLines
              scale={1}
              detail={0.35}
              morph={0.2}
              brightness={1}
              markers="none"
              glitch={0}
              opacity={1}
              mouseInteraction
              mouseRadius={1}
              mouseStrength={0.6}
              trail={0.3}
              parallax={0.5}
              intro
              lightMode={false}
            />
          </div>
          <div className="relative z-10">
          {/* Top Giant Wordmark Row */}
          <div className="flex flex-col gap-4 sm:gap-6 sm:flex-row sm:items-start sm:justify-between border-b border-white/10 pb-6 sm:pb-10">
            <div className="flex-1 min-w-0 overflow-hidden">
              <MaskedHeading
                text="VGNet Lab®"
                tag="h2"
                mediaType="video"
                src="/videos/mask-video.mp4"
                fillScale={1.25}
                parallax={26}
                reveal="scale"
                trigger="view"
                spotlight={false}
                spotlightRadius={180}
                outline
                outlineColor="rgba(255,255,255,0.4)"
                outlineWidth={1}
                duration={1.1}
                stagger={0.09}
                drift={18}
                hoverZoom={0}
                align="left"
                brightness={1.15}
                saturation={1.2}
                grayscale={false}
                weight={700}
                tracking={-0.04}
                lineHeight={0.96}
                textScale={0.12}
                className="font-cal-sans text-white"
              />
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2 font-satoshi text-xs text-white/70">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 tracking-wider uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                IISER TVM &middot; 28&deg;C
              </span>
              <div className="h-0.5 w-12 bg-white/80 rounded-full mt-1" />
            </div>
          </div>

          {/* Middle Columns */}
          <div className="grid grid-cols-1 gap-7 sm:gap-10 py-7 sm:py-12 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <p className="max-w-xs text-sm leading-relaxed text-[#a1a1a8] font-matter">
                Vikendrit Gyaan Network Lab — advancing Decentralized AI, Edge Intelligence, and 6G Networks at IISER Thiruvananthapuram.
              </p>
              <div>
                <a
                  href="mailto:mainak@iisertvm.ac.in"
                  className="inline-block break-all sm:break-normal font-cal-sans text-xl sm:text-3xl text-white underline underline-offset-8 decoration-white/30 transition hover:decoration-white"
                >
                  mainak@iisertvm.ac.in
                </a>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-satoshi text-[11px] uppercase tracking-[0.16em] text-white/45">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm font-satoshi text-white/80">
                <li><Link href="/#about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/#research" className="hover:text-white transition">Research</Link></li>
                <li><Link href="/#projects" className="hover:text-white transition">Projects</Link></li>
                <li><Link href="/#people" className="hover:text-white transition">People</Link></li>
                <li><Link href="/#collaborators" className="hover:text-white transition">Collaborators</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-satoshi text-[11px] uppercase tracking-[0.16em] text-white/45">
                Archive
              </h4>
              <ul className="space-y-2.5 text-sm font-satoshi text-white/80">
                <li><Link href="/publications" className="hover:text-white transition">Publications</Link></li>
                <li><Link href="/projects" className="hover:text-white transition">Project Index</Link></li>
                <li><Link href="/team" className="hover:text-white transition">Team Directory</Link></li>
                <li><Link href="/opportunities" className="hover:text-white transition">Join Us</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-satoshi text-[11px] uppercase tracking-[0.16em] text-white/45">
                Academic &amp; Social
              </h4>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/VGNET-LAB"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VGNet Lab GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-[#242427]"
                >
                  <Code2 className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/vg-net/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VGNet Lab LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-[#242427]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="https://scholar.google.com/citations?user=-OhGCOoAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Scholar"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-[#242427]"
                >
                  <GraduationCap className="h-4 w-4" />
                </a>
                <a
                  href="https://www.iisertvm.ac.in/faculty/mainak/research-group"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IISER TVM Faculty Page"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-[#242427]"
                >
                  <Globe className="h-4 w-4" />
                </a>
                <a
                  href="mailto:mainak@iisertvm.ac.in"
                  aria-label="Email PI"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-[#242427]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Address & Back to top */}
          <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 items-center text-xs font-satoshi text-white/70">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-white/40 mb-1">Principal Investigator</p>
              <p>Dr. Mainak Adhikari &middot; School of Data Science</p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-white/40 mb-1">Address</p>
              <p>IISER TVM, Maruthamala, Vithura, Thiruvananthapuram, Kerala - 695551</p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <div className="sm:text-right">
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/40 mb-1">Lab Hours</p>
                <p>Monday &ndash; Friday, 09:00 &ndash; 18:00 IST</p>
              </div>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-[#242427]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] font-satoshi text-white/45">
            <p>&copy; {new Date().getFullYear()} VGNet Lab, IISER Thiruvananthapuram. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/publications" className="hover:text-white transition">Publications</Link>
              <Link href="/opportunities" className="hover:text-white transition">Openings</Link>
            </div>
          </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
