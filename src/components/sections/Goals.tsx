"use client";

import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import DottedWorldMap from "../DottedWorldMap";
import type { SiteConfig } from "@/lib/types";

export default function Goals({ site }: { site: SiteConfig }) {
  return (
    <section id="goals" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="HORIZON" title={site.goalTitle} />

        <Reveal>
          <article className="hud-card relative mx-auto max-w-4xl overflow-hidden p-7 md:p-10">
            {/* Map + animated travel path */}
            <div aria-hidden className="relative mb-6 h-40 w-full select-none text-neon sm:h-52">
              <DottedWorldMap className="absolute inset-0 h-full w-full" />

              <svg viewBox="0 0 360 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
                <path
                  id="travel-path"
                  d="M22,80 C90,26 250,22 338,58"
                  fill="none"
                  stroke="#4ade80"
                  strokeOpacity="0.6"
                  strokeWidth="1.6"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />
                {/* origin & destination nodes */}
                <circle cx="22" cy="80" r="3.5" fill="#4ade80" />
                <circle cx="22" cy="80" r="9" fill="none" stroke="#4ade80" strokeOpacity="0.25">
                  <animate attributeName="r" values="7;14;7" dur="2.5s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="338" cy="58" r="3.5" fill="#67e8f9" />
                <circle cx="338" cy="58" r="9" fill="none" stroke="#67e8f9" strokeOpacity="0.25">
                  <animate attributeName="r" values="7;14;7" dur="2.5s" begin="1.2s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.4;0;0.4" dur="2.5s" begin="1.2s" repeatCount="indefinite" />
                </circle>

                {/* airplane flying along the path (scales with the svg) */}
                <g>
                  <animateMotion dur="8s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                    <mpath href="#travel-path" />
                  </animateMotion>
                  {/* simple plane silhouette, nose along +x */}
                  <path d="M10,0 L-8,5 L-4,0 L-8,-5 Z" fill="#4ade80" />
                </g>
              </svg>
            </div>

            <div className="relative">
              <p className="font-display text-xl font-bold tracking-wide neon-text sm:text-2xl">
                {site.goalTitle}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-100/70 md:text-base">
                {site.goalDescription}
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
