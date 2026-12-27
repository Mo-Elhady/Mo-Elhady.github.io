"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { motion, useReducedMotion } from "framer-motion";
import { FolderGit2, Mail, MapPin, ChevronDown } from "lucide-react";
import type { SiteConfig } from "@/lib/types";

const CODE_CARD_1 = [
  "// Build. Learn. Improve. Repeat.",
  "class Developer {",
  "  passion = 'code';",
  "  focus   = 'impact';",
  "  goal    = 'global';",
  "}",
];

const CODE_CARD_2 = [
  "function createFuture() {",
  "  while(learning) {",
  "    build();",
  "    design();",
  "    innovate();",
  "  }",
  "}",
];

export default function Hero({ site }: { site: SiteConfig }) {
  const prefersReduced = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 0.08 * i, ease: [0.21, 0.6, 0.35, 1] as const },
    }),
  };

  const [firstName, ...rest] = site.name.split(" ");
  const lastName = rest.join(" ");
  const taglineLines = site.tagline.split(". ");
  const firstPhrase = (taglineLines[0] ?? "") + ".";
  const secondPhrase = taglineLines.slice(1).join(". ");

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-8 lg:px-8">
        {/* ── Left: identity ─────────────────────────── */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0}
            className="font-mono text-sm text-mint/80">
            {"// Build. Learn. Improve. Repeat."}
          </motion.p>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="mt-3 font-display text-4xl font-black leading-tight tracking-wide sm:text-5xl lg:text-6xl">
            <span className="text-white [text-shadow:0_0_30px_rgba(255,255,255,0.15)]">{firstName}</span>{" "}
            <span className="neon-text">{lastName}</span>
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="mt-4 font-head text-lg font-semibold text-white sm:text-xl">
            {firstPhrase}
          </motion.p>
          {secondPhrase && (
            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="font-head text-lg font-semibold neon-text sm:text-xl">
              {secondPhrase}
            </motion.p>
          )}

          {site.professionalTitle && (
            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={4}
              className="mt-3 font-mono text-xs uppercase tracking-widest text-mint/80 sm:text-sm">
              {site.professionalTitle}
            </motion.p>
          )}

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={5}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-emerald-100/70 sm:text-base lg:mx-0">
            {site.intro}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={6}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href="#projects" className="btn-neon font-head">
              <FolderGit2 className="h-4 w-4" aria-hidden /> View My Projects
            </a>
            <a href="#contact" className="btn-ghost font-head">
              <Mail className="h-4 w-4" aria-hidden /> Contact Me
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={7}
            className="mt-6 flex items-center justify-center gap-2 text-xs text-emerald-100/50 lg:justify-start">
            <MapPin className="h-3.5 w-3.5 text-neon/70" aria-hidden />
            <span>Open to opportunities worldwide · Computer Science Graduate · Flutter & AI</span>
          </motion.div>
        </div>

        {/* ── Right: portrait + rings + floating code cards ── */}
        <div className="order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            {/* glowing circular rings */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {/* outer dashed rotating ring */}
              <div className={`absolute inset-2 rounded-full border border-dashed border-neon/25 ${prefersReduced ? "" : "animate-spin-slower"}`} />
              {/* mid ring with gradient glow */}
              <div className={`absolute inset-[8%] rounded-full border-2 border-neon/30 ${prefersReduced ? "" : "animate-spin-slow"}`}
                style={{ boxShadow: "0 0 40px rgba(74,222,128,0.18), inset 0 0 40px rgba(74,222,128,0.08)" }}>
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-neon shadow-glow" />
              </div>
              {/* soft radial halo */}
              <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(74,222,128,0.28),transparent_65%)]" />
              <div className="absolute inset-[18%] rounded-full border border-neon/15" />
            </div>

            {/* portrait — transparent cutout, faded from the bottom */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              animate={prefersReduced ? {} : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="absolute inset-[2%] z-10 flex items-end justify-center"
              style={{ maskImage: "linear-gradient(to bottom, black 68%, transparent 93%)", WebkitMaskImage: "linear-gradient(to bottom, black 68%, transparent 93%)" }}
            >
              <Image
                src={site.profileImage || asset("/images/profile.png")}
                alt={`Portrait of ${site.name} — Computer Science Graduate, Mobile App Developer & Graphic Designer`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-contain object-bottom drop-shadow-[0_0_25px_rgba(74,222,128,0.35)]"
              />
            </motion.div>

            {/* glowing floor disc + sprout */}
            <div aria-hidden className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <div className="flex h-20 w-40 items-center justify-center rounded-[100%] border border-neon/30 bg-[radial-gradient(ellipse_at_center,rgba(74,222,128,0.25),transparent_70%)]" />
              <div className={`absolute inset-x-0 top-0 flex justify-center ${prefersReduced ? "" : "animate-float"}`}>
                <svg width="56" height="60" viewBox="0 0 56 60" fill="none" className="animate-pulse-glow">
                  <path d="M28 58 V26" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
                  <path d="M28 30 C18 28 12 20 12 12 C22 14 28 20 28 30 Z" fill="#4ade80" fillOpacity="0.9" />
                  <path d="M28 34 C38 32 44 24 44 16 C34 18 28 24 28 34 Z" fill="#a3e635" fillOpacity="0.85" />
                  <path d="M28 58 M10 58 C16 50 22 46 28 44 M46 58 C40 50 34 46 28 44" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
                </svg>
              </div>
            </div>

            {/* floating code cards — left card sits at the top-left of the photo, kept level with the photo (not above it) */}
            {prefersReduced ? null : (
              <>
                <motion.div
                  className="hud-card absolute -left-40 top-[12%] z-0 hidden !rounded-lg px-3 py-2.5 lg:block"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden
                >
                  <pre className="font-mono text-[11px] leading-5 text-mint/90">
                    {CODE_CARD_1.map((line) => (
                      <div key={line} className={line.trim().startsWith("//") ? "text-cyan/80" : ""}>
                        {line}
                      </div>
                    ))}
                  </pre>
                </motion.div>
                <motion.div
                  className="hud-card absolute -right-3 bottom-16 z-20 hidden !rounded-lg px-3 py-2.5 lg:block"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  aria-hidden
                >
                  <pre className="font-mono text-[11px] leading-5 text-mint/90">
                    {CODE_CARD_2.map((line) => (
                      <div key={line} className={line.startsWith("function") || line.startsWith("}") ? "text-cyan/80" : ""}>
                        {line}
                      </div>
                    ))}
                  </pre>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#about"
        className="mt-14 flex w-max items-center gap-2 text-xs text-emerald-100/40 hover:text-neon transition-colors mx-auto"
        animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll to About section"
      >
        <ChevronDown className="h-4 w-4" /> scroll down
      </motion.a>
    </section>
  );
}
