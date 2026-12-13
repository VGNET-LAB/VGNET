"use client";

import { motion } from "framer-motion";
import { conferences, journals, patents, type Paper } from "@/lib/publications";
import { useState } from "react";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function PaperList({ papers }: { papers: Paper[] }) {
  return (
    <div className="space-y-4">
      {papers.map((pub) => (
        <div
          key={`${pub.title}-${pub.date}`}
          className="pub-card p-6 bg-white dark:bg-zinc-900 rounded-xl border border-neutral-200 dark:border-zinc-800"
        >
          <div className="flex justify-between items-start gap-4 mb-2">
            <h3 className="text-lg font-display font-bold text-black dark:text-white">{pub.title}</h3>
            <span className="px-3 py-1 bg-neutral-100 dark:bg-zinc-800 text-neutral-800 dark:text-neutral-200 rounded-full text-xs font-semibold whitespace-nowrap">
              {pub.date}
            </span>
          </div>
          <p className="text-neutral-600 dark:text-neutral-400 font-satoshi text-sm">{pub.authors}</p>
        </div>
      ))}
    </div>
  );
}

export default function Publications() {
  const [tab, setTab] = useState<"journals" | "conferences" | "patents">("journals");

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900">
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Publications
          </motion.h1>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}>
            <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
              <h2 className="text-3xl font-display font-bold text-black dark:text-white">Research Output</h2>
              <a
                href="https://scholar.google.com/citations?user=-OhGCOoAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-white font-satoshi font-medium hover:underline"
              >
                Google Scholar
              </a>
            </div>

            <div className="flex gap-6 border-b border-neutral-200 dark:border-zinc-800 mb-8">
              {(
                [
                  ["journals", "Journals"],
                  ["conferences", "Conferences"],
                  ["patents", "Patents"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`pb-3 text-sm font-semibold tracking-wide uppercase ${tab === id ? "tab-active" : "text-neutral-400"}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "journals" && <PaperList papers={journals} />}
            {tab === "conferences" && <PaperList papers={conferences} />}
            {tab === "patents" && <PaperList papers={patents} />}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
