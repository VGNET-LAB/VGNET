"use client";

import { motion } from "framer-motion";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const projects = [
  {
    title: "RURAL-AgriFed",
    desc: "Autonomous agricultural rovers for irrigation management of agricultural fields in rural areas.",
  },
  {
    title: "Fog-aided Federated Learning",
    desc: "Robust and collaborative fog-aided federated learning framework for enhanced resiliency of real-time applications.",
  },
  {
    title: "Edge Healthcare",
    desc: "Wearable-sensor health monitoring and contagious disease detection with lightweight models at the edge.",
  },
  {
    title: "6G-assisted Edge Networks",
    desc: "AI for integrated sensing, secured communication, and decentralized federated learning in 6G edge networks.",
  },
  {
    title: "Aerial Surveillance",
    desc: "Real-time object detection for aerial surveillance drones using lightweight edge models.",
  },
  {
    title: "Martian Surface Analysis",
    desc: "Few-shot learning and semantic segmentation of Martian surface satellite images.",
  },
];

export default function Projects() {
  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900">
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Our Projects
          </motion.h1>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800 p-8"
              >
                <h3 className="text-xl font-display font-bold text-black dark:text-white mb-3">{project.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 font-satoshi">{project.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
