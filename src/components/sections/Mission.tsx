"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Lightbulb,
  Leaf,
  Puzzle,
  BookOpen,
  Crosshair,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import type { SiteConfig } from "@/lib/types";

const CORE_ICONS = [Puzzle, BookOpen, Crosshair, Users, Leaf];

const FLOW = [
  { icon: Brain, label: "AI + Data", color: "text-neon" },
  { icon: Lightbulb, label: "Smart Decisions", color: "text-lime" },
  { icon: Leaf, label: "Healthy Results", color: "text-mint" },
];

/** Decorative "AI insights flow" feature — mirrors the poster's center column. */
function AiFlowColumn() {
  return (
    <div className="relative hidden items-center justify-center lg:flex">
      <div className="flex w-56 flex-col items-center gap-0 py-4">
        {FLOW.map((step, i) => (
          <div key={step.label} className="flex flex-col items-center">
            <motion.div
              className={`hud-card flex flex-col items-center px-6 py-5 ${step.color}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.6, duration: 0.5 }}
            >
              <step.icon className="h-10 w-10 animate-pulse-glow" aria-hidden />
              <span className="mt-2 font-head text-sm font-bold uppercase tracking-wider text-white">
                {step.label}
              </span>
            </motion.div>
            {i < FLOW.length - 1 && (
              <motion.div
                className="h-12 w-px bg-gradient-to-b from-neon/70 to-transparent"
                initial={{ scaleY: 0, originY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.3 + i * 0.6, duration: 0.4 }}
                aria-hidden
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Mission({ site }: { site: SiteConfig }) {
  const [visibleValues, setVisibleValues] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setVisibleValues((v) => (v + 1) % (site.coreValues.length + 1)), 900);
    return () => clearInterval(t);
  }, [site.coreValues.length]);

  return (
    <section id="mission" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="DRIVE" title="Mission & Core Values" />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.4fr_1fr]">
          {/* Mission statement */}
          <Reveal>
            <article className="hud-card h-full p-7 md:p-9">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon/40 bg-neon/10 shadow-glow-sm">
                  <Leaf className="h-5 w-5 text-neon" aria-hidden />
                </span>
                <h3 className="font-head text-2xl font-bold tracking-wide neon-text">MISSION</h3>
              </div>
              <p className="text-base leading-relaxed text-emerald-100/80 md:text-lg">
                <span className="font-mono text-mint/70">@</span>
                {site.mission}
              </p>

              {/* Currently strip (from poster, mirrored here for context) */}
              <div className="mt-7 border-t border-line/50 pt-5">
                <p className="section-label mb-3">// Currently</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-emerald-100/60">
                  {site.currently.map((c) => (
                    <li key={c} className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon/70" aria-hidden /> {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interests strip */}
              {site.interests && site.interests.length > 0 && (
                <div className="mt-5 border-t border-line/50 pt-5">
                  <p className="section-label mb-3">// Interests</p>
                  <ul className="flex flex-wrap gap-2">
                    {site.interests.map((interest) => (
                      <li key={interest} className="chip !text-mint">
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </Reveal>

          {/* Aesthetic flow column */}
          <AiFlowColumn />

          {/* Core values */}
          <Reveal delay={0.1}>
            <article className="hud-card h-full p-7 md:p-9">
              <h3 className="mb-6 font-head text-2xl font-bold tracking-wide text-white">
                Core <span className="neon-text">Values</span>
              </h3>
              <ul className="space-y-3.5">
                {site.coreValues.map((value, i) => {
                  const Icon = CORE_ICONS[i % CORE_ICONS.length];
                  const active = visibleValues > i;
                  return (
                    <li
                      key={value}
                      className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-all duration-300 ${
                        active
                          ? "border-neon/50 bg-neon/[0.07] shadow-glow-sm"
                          : "border-line/40 bg-white/[0.02]"
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-deep/80 text-neon">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="font-head font-semibold text-emerald-50">{value}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
