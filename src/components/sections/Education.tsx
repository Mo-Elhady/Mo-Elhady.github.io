"use client";

import { GraduationCap, CircleDashed, Building2 } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import type { SiteConfig } from "@/lib/types";

export default function Education({ site }: { site: SiteConfig }) {
  return (
    <section id="education" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="FOUNDATION" title="Education" />

        <Reveal>
          <article className="hud-card relative mx-auto max-w-4xl overflow-hidden p-7 md:p-10">
            {/* Futuristic university backdrop */}
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30">
              {/* columns silhouette */}
              <svg viewBox="0 0 600 200" className="absolute bottom-0 left-0 w-full text-neon/25" preserveAspectRatio="xMidYMax slice">
                <rect x="70" y="60" width="460" height="8" fill="currentColor" />
                <rect x="70" y="160" width="460" height="8" fill="currentColor" />
                {[...Array(6)].map((_, i) => (
                  <rect key={i} x={104 + i * 64} y="72" width="26" height="86" fill="none" stroke="currentColor" strokeWidth="2" />
                ))}
                <path d="M70 60 L300 22 L530 60 Z" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              {/* grid */}
              <div className="absolute inset-0 bg-grid opacity-60" />
              {/* glow */}
              <div className="absolute -bottom-20 left-1/2 h-40 w-[500px] -translate-x-1/2 rounded-full bg-neon/10 blur-[80px]" />
            </div>

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-neon/50 bg-neon/10 shadow-glow">
                <GraduationCap className="h-8 w-8 text-neon" aria-hidden />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-head text-2xl font-bold text-white md:text-3xl">
                    {site.educationTitle}
                  </h3>
                  <span className="chip !text-neon !border-neon/50 !bg-neon/10">
                    {site.graduationStatus || "Graduated"}
                  </span>
                </div>
                <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-mint md:text-base">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-neon" aria-hidden />
                  <span>
                    {site.university || "Faculty of Computers and Information, Zagazig University, Egypt"}
                  </span>
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-100/70 md:text-base">
                  {site.educationDescription}
                </p>
                <div className="mt-4 flex items-center gap-2 font-mono text-xs text-mint/70">
                  <CircleDashed className="h-3.5 w-3.5 animate-spin-slower text-neon/70" aria-hidden />
                  Focused on algorithms, software engineering & real-world applications
                </div>
              </div>
            </div>

            {/* progress track */}
            <div className="relative mt-8">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-deep">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-neon/60 to-lime shadow-glow-sm" />
              </div>
              <div className="mt-2 flex justify-between font-head text-[10px] uppercase tracking-widest text-emerald-100/50">
                <span>Degree completed</span>
                <span className="text-neon">Graduated</span>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
