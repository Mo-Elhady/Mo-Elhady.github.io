"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, FolderOpen } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import TechIcon from "../TechIcon";
import ProjectCard, { ProjectModal } from "./ProjectCard";
import type { Project, Technology } from "@/lib/types";

const PAGE_SIZE = 6;

export default function Projects({
  projects,
  technologies,
}: {
  projects: Project[];
  technologies: Technology[];
}) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [page, setPage] = useState(0);

  const techIcons = useMemo(() => {
    const map: Record<string, Technology | undefined> = {};
    for (const t of technologies) map[t.name] = t;
    return map;
  }, [technologies]);

  const pages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const visible = projects.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  if (projects.length === 0) {
    return (
      <section id="projects" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <SectionHeading label="SHOWCASE" title="Featured Projects" />
          <div className="hud-card mx-auto flex max-w-md flex-col items-center gap-3 p-10 text-emerald-100/60">
            <FolderOpen className="h-10 w-10 text-neon/50" aria-hidden />
            <p>Projects will appear here soon — new work is being added through the admin dashboard.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="SHOWCASE"
          title="Featured Projects"
          subtitle="Selected work — AI, mobile development and computer vision. Click a card for full details."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p._id} delay={i * 0.08} className="h-full">
              <ProjectCard project={p} onOpen={() => setSelected(p)} />
            </Reveal>
          ))}
        </div>

        {/* pager */}
        {pages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage((v) => Math.max(0, v - 1))}
              disabled={page === 0}
              className="btn-ghost !px-3 !py-2 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous projects"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <span className="font-head text-sm font-semibold text-emerald-100/70">
              {page + 1} <span className="text-emerald-100/40">/ {pages}</span>
            </span>
            <button
              onClick={() => setPage((v) => Math.min(pages - 1, v + 1))}
              disabled={page >= pages - 1}
              className="btn-ghost !px-3 !py-2 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next projects"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={selected}
        techIcons={techIcons}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
