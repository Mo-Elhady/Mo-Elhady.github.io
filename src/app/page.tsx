import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Mission from "@/components/sections/Mission";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Education from "@/components/sections/Education";
import Goals from "@/components/sections/Goals";
import Contact from "@/components/sections/Contact";
import { groupTechnologies } from "@/lib/data";
import {
  DEFAULT_PROJECTS,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TECHNOLOGIES,
} from "@/lib/defaults";
import type { Project, SiteConfig, TechCategory, Technology } from "@/lib/types";

// Static build: all content is compiled in at build time, so the whole page
// is pre-rendered to plain HTML/CSS/JS (no server or database required).
const site: SiteConfig = { ...DEFAULT_SITE_CONFIG };

const projects: Project[] = DEFAULT_PROJECTS.map((p, i) => ({
  ...p,
  _id: `project-${i + 1}`,
  createdAt: "2025-01-01T00:00:00.000Z",
}));

const techs: Technology[] = DEFAULT_TECHNOLOGIES.map((t, i) => ({
  ...t,
  _id: `tech-${i + 1}`,
}));

const categories: TechCategory[] = groupTechnologies(techs);

const stripIcons = (name: string) =>
  techs.find((t) => t.name === name)?.iconUrl ??
  DEFAULT_TECHNOLOGIES.find((t) => t.name === name)?.iconUrl;

const techStrip = [
  { name: "Flutter", iconUrl: stripIcons("Flutter"), caption: "Build beautiful apps" },
  { name: "Node.js", iconUrl: stripIcons("Node.js"), caption: "Powerful backend" },
  { name: "Docker", iconUrl: stripIcons("Docker"), caption: "Ship. Run. Scale." },
  { name: "MongoDB", iconUrl: stripIcons("MongoDB"), caption: "Data that grows" },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative">
        <Hero site={site} />
        <About site={site} />
        <Mission site={site} />
        <Projects projects={projects} technologies={techs} />
        <TechStack categories={categories} />
        <Education site={site} />
        <Goals site={site} />
        <Contact site={site} />
      </main>
      <Footer siteUrl={site.portfolioUrl} techStrip={techStrip} />
    </>
  );
}
