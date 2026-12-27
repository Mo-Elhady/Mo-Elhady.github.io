"use client";

import { Code2, PenTool, Sprout } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import type { SiteConfig } from "@/lib/types";

const AREAS = [
  {
    icon: Code2,
    title: "CODE",
    description: "Building scalable and clean software solutions.",
    accent: "text-neon",
    border: "hover:border-neon/60",
  },
  {
    icon: PenTool,
    title: "DESIGN",
    description: "Creating engaging and user-centered visuals.",
    accent: "text-lime",
    border: "hover:border-lime/60",
  },
  {
    icon: Sprout,
    title: "GROW",
    description: "Turning ideas into impactful products.",
    accent: "text-cyan",
    border: "hover:border-cyan/60",
  },
];

/** Custom hex-style icon badge like the poster. */
function AreaIcon({
  Icon,
  accent,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  accent: string;
}) {
  return (
    <span
      className={`relative flex h-16 w-16 items-center justify-center rounded-xl border border-neon/40 bg-deep/70 shadow-glow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-glow ${accent}`}
    >
      <Icon className="h-8 w-8" aria-hidden />
      <span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-neon shadow-glow-sm" aria-hidden />
    </span>
  );
}

export default function About({ site }: { site: SiteConfig }) {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="WHO I AM" title="About Me" />

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {AREAS.map((area, i) => (
            <Reveal key={area.title} delay={i * 0.12}>
              <article
                className={`hud-card group flex h-full items-start gap-5 p-6 ${area.border}`}
              >
                <AreaIcon Icon={area.icon} accent={area.accent} />
                <div>
                  <h3 className={`font-head text-2xl font-bold tracking-wide text-white ${area.accent}`}>
                    {area.title}<span className="text-neon">.</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/70">
                    {area.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Quote banner like the poster */}
        <Reveal delay={0.15} className="mt-14">
          <figure className="glass-panel relative mx-auto max-w-4xl px-8 py-8 text-center md:px-12">
            <span aria-hidden className="absolute left-4 top-3 font-display text-5xl text-neon/40">&ldquo;</span>
            <blockquote className="font-head text-xl font-semibold text-white md:text-2xl">
              {(() => {
                const q = site.quote;
                const m = q.match(/(.+?)\s(grow\.?)$/i);
                if (m) {
                  return (
                    <>
                      <span>{m[1]} </span>
                      <span className="neon-text">{m[2]}</span>
                    </>
                  );
                }
                return <span>{q}</span>;
              })()}
            </blockquote>
            <span aria-hidden className="absolute bottom-3 right-4 font-display text-5xl text-neon/40">&rdquo;</span>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
