"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import TechIcon from "../TechIcon";
import type { Technology, TechCategory } from "@/lib/types";

function TechTile({ tech, index }: { tech: Technology; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <div
        className="flex flex-col items-center gap-2.5 rounded-xl border border-line/50 bg-deep/70 px-3 py-5 transition-all duration-300
          hover:border-neon/60 hover:bg-neon/[0.06] hover:shadow-glow"
      >
        <span className="transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(74,222,128,0.6)]">
          <TechIcon name={tech.name} iconUrl={tech.iconUrl} size={42} />
        </span>
        <p className="whitespace-nowrap font-head text-sm font-semibold text-emerald-100/85 group-hover:text-neon">
          {tech.name}
        </p>
      </div>
      <span className="sr-only">{tech.name} — {tech.category}</span>
    </motion.div>
  );
}

export default function TechStack({ categories }: { categories: TechCategory[] }) {
  return (
    <section id="stack" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="ARSENAL"
          title="Tech Stack"
          subtitle="The tools I use to turn ideas into working products."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {categories.map((cat, ci) => (
            <Reveal key={cat.category} delay={ci * 0.1} className="h-full">
              <article className="hud-card h-full p-6">
                <h3 className="mb-5 font-head text-base font-bold uppercase tracking-[0.18em] text-neon">
                  {cat.category}
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {cat.items.map((tech, i) => (
                    <TechTile key={tech._id} tech={tech} index={i} />
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
