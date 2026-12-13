"use client";

import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import SplitText from "@/components/ui/SplitText";

const updates = [
  {
    step: "01",
    tag: "Latest Patent",
    date: "May 2025",
    title:
      "RURAL-AgriFed: Autonomous Agricultural Rovers for Irrigation Management of Agricultural Fields in Rural Areas",
    summary:
      "Filed autonomous field-robotics and federated irrigation intelligence patent from VGNet Lab.",
  },
  {
    step: "02",
    tag: "Major Grant",
    date: "2024",
    title:
      "Received ₹2.2 Cr. Grants from Telecom Centers of Excellence, Department of Telecommunications, India",
    summary:
      "Supporting next-generation 6G edge intelligence, integrated sensing, and decentralized learning testbeds.",
  },
  {
    step: "03",
    tag: "Completed Project",
    date: "2024",
    title:
      "Robust and Collaborative Fog-aided Federated Learning Framework for Enhanced Resiliency of Real-time Applications",
    summary:
      "Delivered resilient fog-edge model aggregation under non-IID and intermittent network conditions.",
  },
];

export function NewsSection() {
  return (
    <section
      id="news"
      data-section="news"
      data-animate="news"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow block mb-3">News &amp; Updates</span>
            <SplitText
              text="Recent Milestones & Highlights"
              tag="h2"
              className="mt-3 font-cal-sans text-3xl sm:text-5xl text-[var(--foreground)]"
              effect="rise"
              splitType="chars"
              delay={35}
              duration={1.1}
              staggerFrom="start"
              trigger="view"
              hoverEffect="lift"
              threshold={0.1}
              rootMargin="-80px"
              textAlign="left"
            />
          </div>
          <p className="max-w-sm font-matter text-sm text-[var(--muted-strong)]">
            Patents, national grants, and research breakthroughs from the lab.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Staggered Milestones */}
          <div className="min-w-0 lg:col-span-6 space-y-4">
            {updates.map((item) => (
              <Card
                key={item.step}
                className="lumora-card border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none transition hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="rounded-full bg-[#242427] px-3 py-1 font-satoshi text-[10px] uppercase tracking-wider text-white dark:bg-white dark:text-[#111113]">
                    {item.tag}
                  </span>
                  <span className="font-satoshi text-xs text-[var(--muted-strong)]">
                    {item.date}
                  </span>
                </div>
                <h3 className="font-cal-sans text-lg sm:text-xl leading-snug text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mt-2 font-matter text-xs sm:text-sm leading-relaxed text-[var(--muted-strong)]">
                  {item.summary}
                </p>
              </Card>
            ))}
          </div>

          {/* YouTube + LinkedIn Embeds */}
          <div className="min-w-0 lg:col-span-6 space-y-6">
            <div
              className="relative w-full overflow-hidden rounded-[22px] sm:rounded-[26px] border border-[var(--border)] bg-[#242427] shadow-sm"
              style={{ aspectRatio: "16 / 9" }}
            >
              <iframe
                src="https://www.youtube.com/embed/l2bp8BryaZE?si=SzCrJBshkDLbcDzg"
                title="VGNet Lab Research Overview Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
              />
            </div>

            <Card className="lumora-card overflow-hidden border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A66C2] text-white">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-cal-sans text-lg text-[var(--foreground)]">
                      VGNet Lab on LinkedIn
                    </h4>
                    <p className="font-satoshi text-xs text-[var(--muted-strong)]">
                      Latest posts, announcements &amp; lab updates
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.linkedin.com/company/vg-net/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#242427] px-4 py-2 font-satoshi text-xs font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-[#111113]"
                >
                  View Feed <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="mt-4 font-matter text-sm leading-relaxed text-[var(--muted-strong)]">
                Follow our ongoing research milestones, paper acceptances, patent filings, and hardware demonstrations directly on our official LinkedIn page.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
