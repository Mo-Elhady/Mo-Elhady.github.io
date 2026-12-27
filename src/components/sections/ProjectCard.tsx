"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ExternalLink, Calendar, Layers, ChevronRight } from "lucide-react";
import TechIcon from "../TechIcon";
import type { Project, Technology } from "@/lib/types";

const STATUS_STYLES: Record<string, string> = {
  Completed: "border-neon/50 bg-neon/10 text-neon",
  "In Progress": "border-lime/50 bg-lime/10 text-lime",
  Planned: "border-cyan/50 bg-cyan/10 text-cyan",
  Archived: "border-line bg-white/5 text-emerald-100/70",
};

export function StatusBadge({ status }: { status: string }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.Archived;
  const pulse = status === "In Progress";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-head text-xs font-semibold ${style}`}>
      <span className={`h-1.5 w-1.5 rounded-full bg-current ${pulse ? "animate-pulse" : ""}`} aria-hidden />
      {status}
    </span>
  );
}

interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <motion.article
      layout
      className="hud-card group flex h-full cursor-pointer flex-col overflow-hidden !rounded-xl hover:border-neon/60 hover:shadow-glow"
      onClick={onOpen}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden border-b border-line/50 bg-deep sm:h-48">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} — project preview`}
            fill
            loading="lazy"
            unoptimized={project.image.toLowerCase().endsWith(".svg")}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neon/40">
            <Layers className="h-12 w-12" aria-hidden />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-head text-lg font-bold text-white transition-colors group-hover:text-neon">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-emerald-100/70">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">{tag}</span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-line/40 pt-3">
          <span className="flex items-center gap-1.5 font-head text-xs font-bold uppercase tracking-wider text-neon opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            View Details <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          </span>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded-md border border-line/60 p-2 text-emerald-100/70 transition-colors hover:border-neon/60 hover:text-neon"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <Github className="h-4 w-4" aria-hidden />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded-md border border-line/60 p-2 text-emerald-100/70 transition-colors hover:border-neon/60 hover:text-neon"
                aria-label={`Live demo of ${project.title}`}
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Detail modal ─────────────────────────────────────────── */

export function ProjectModal({
  project,
  techIcons,
  onClose,
}: {
  project: Project | null;
  techIcons: Record<string, Technology | undefined>;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="hud-card relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto !rounded-t-2xl sm:!rounded-2xl"
          >
            {/* header image */}
            <div className="relative h-56 border-b border-line/50 bg-deep sm:h-72">
              {project.image && (
                <Image
                  src={project.image}
                  alt={`${project.title} — preview`}
                  fill
                  unoptimized={project.image.toLowerCase().endsWith(".svg")}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
              <button
                onClick={onClose}
                className="absolute right-3 top-3 rounded-full border border-line/70 bg-deep/80 p-2 text-emerald-100 hover:border-neon/60 hover:text-neon"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <StatusBadge status={project.status} />
                <h2 className="mt-2 font-head text-2xl font-bold text-white sm:text-3xl">{project.title}</h2>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="text-sm leading-relaxed text-emerald-100/75 sm:text-base">
                {project.details || project.description}
              </p>

              <div className="mt-6">
                <p className="flex items-center gap-2 label-field mb-3">
                  <Layers className="h-3.5 w-3.5" aria-hidden /> Technology Stack
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => {
                    const tech = techIcons[tag] ??
                      Object.values(techIcons).find((t) => t?.name?.toLowerCase() === tag.toLowerCase());
                    return (
                      <span key={tag} className="flex items-center gap-2 chip !py-1.5 !px-3">
                        {tech?.iconUrl && <TechIcon name={tech.name} iconUrl={tech.iconUrl} size={16} />}
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5">
                    <Github className="h-4 w-4" aria-hidden /> GitHub Repository
                  </a>
                )}
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-neon !py-2.5">
                    <ExternalLink className="h-4 w-4" aria-hidden /> Live Demo
                  </a>
                )}
                <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-100/50">
                  <Calendar className="h-3.5 w-3.5" aria-hidden />
                  Added {new Date(project.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
