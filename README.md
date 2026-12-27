# Mohamed Elhady — Portfolio

**CODE. DESIGN. GROW.**

A futuristic personal portfolio for **Mohamed Elhady** — Computer Science graduate, mobile app developer and graphic designer. Built with Next.js 14, TypeScript, Tailwind CSS and Framer Motion, and published as a fully static site on GitHub Pages.

**Live site:** https://mo-elhady.github.io/mohamed-elhady-portfolio/

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-e535ab?logo=framer&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-222?logo=github)

---

## Overview

This is the public face of my work: who I am, what I build, and what I am working towards. The site is a single, carefully designed page with a dark "neon terminal" aesthetic — animated circuit and grid backgrounds, glowing HUD panels, a custom cursor and scroll-triggered reveals — that stays fast and fully usable without JavaScript-heavy frameworks running the show.

Everything is pre-rendered at build time. There is no server, no database and no API: the deployed site is plain HTML, CSS and JS, so it loads quickly, costs nothing to host and cannot break because a backend is down.

## Sections

| Section | What it covers |
| --- | --- |
| **Hero** | Name, tagline, professional title and a portrait framed in animated rings with floating code cards |
| **About** | The three pillars of my work — **CODE**, **DESIGN**, **GROW** — plus a personal quote |
| **Mission** | Mission statement, what I am currently doing, my interests and my core values |
| **Projects** | Three featured projects with status badges, technology tags and a detail modal: *Strawberry Classification App*, *Grape Classification App* and *Plant Tracking System* |
| **Tech Stack** | Flutter, Dart, Node.js, Express, MongoDB, Docker, Git, Postman, TensorFlow, OpenCV, Figma and VS Code, grouped by category |
| **Education** | BSc in Computer Science, Faculty of Computers and Information, Zagazig University |
| **Goals** | "GOAL: WORK ABROAD" — an animated world map with a travel path and a plane in flight |
| **Contact** | LinkedIn, GitHub and email links, a QR code pointing at this site, and a message form |

## Tech stack

- **Framework:** Next.js 14 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3 with a custom neon design system (`globals.css` + `tailwind.config.ts`)
- **Animation:** Framer Motion, plus hand-written CSS keyframes and SVG animation
- **Icons:** Lucide React, with technology logos from [Devicon](https://devicon.dev/) via jsDelivr
- **Fonts:** Orbitron, Rajdhani, Inter and JetBrains Mono, self-hosted through `next/font`
- **QR code:** generated in the browser with `qrcode` — no third-party image service

## Project structure

```
.
├── docs/                 # Built static site served by GitHub Pages (generated)
├── public/
│   ├── images/           # Portrait and project artwork
│   └── .nojekyll         # Tells GitHub Pages to serve the folder as-is
├── src/
│   ├── app/
│   │   ├── globals.css   # Design system: neon palette, HUD cards, backgrounds
│   │   ├── layout.tsx    # Fonts, metadata, OpenGraph, background layers
│   │   ├── page.tsx      # Composes the page from the sections below
│   │   ├── robots.ts     # Generated robots.txt
│   │   └── sitemap.ts    # Generated sitemap.xml
│   ├── components/
│   │   ├── sections/     # Hero, About, Mission, Projects, TechStack, Education, Goals, Contact
│   │   └── …             # Navbar, Footer, QR code, tech icons, cursor, reveal wrapper
│   └── lib/
│       ├── defaults.ts   # All site content: profile, projects, technologies
│       ├── types.ts      # Shared TypeScript types
│       └── data.ts       # Helpers (technology grouping)
├── next.config.mjs       # `output: "export"`, base path, unoptimized images
├── tailwind.config.ts
└── package.json
```

## Running locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All copy lives in [`src/lib/defaults.ts`](src/lib/defaults.ts): the profile, tagline, mission, core values, education, goals, contact links, the three projects and the technology list. Change a value, rebuild, and the site updates — no other file needs touching.

Project artwork goes in `public/images/`.

## Build and deploy

```bash
npm run export
```

This runs `next build` (which writes the static site to `out/`) and copies it into `docs/`.

Because this repository is published as a GitHub Pages *project* site, the site is served from a sub-path (`/<repo-name>/`), so the build is run with that sub-path as the base path:

```bash
NEXT_PUBLIC_BASE_PATH=/mohamed-elhady-portfolio npm run export
```

`next.config.mjs` passes that value to Next's `basePath`, and `src/lib/asset.ts` prefixes the image paths in `public/` with it. Building without the variable produces a root-relative build, which is what you want on a custom domain or any host that serves the site from `/`.

GitHub Pages is configured to publish from the **`main`** branch, **`/docs`** folder, so the live site is rebuilt whenever `docs/` changes on `main`.

### Deploying somewhere else

The contents of `docs/` are plain static files, so the same build works on any static host — Netlify, Vercel, Cloudflare Pages, S3, or a plain web server. Point the host at the `docs/` folder (or at `out/` if you build there). No environment variables are required; set `NEXT_PUBLIC_SITE_URL` at build time only if the site moves to a different domain, so the canonical URL, OpenGraph tags and sitemap follow it.

## Notes on the static build

This repository is the static edition of the portfolio. To keep it deployable anywhere for free, the parts that required a running server were removed:

- **Admin dashboard and API routes** — the site content is now compiled in from `src/lib/defaults.ts` instead of being read from MongoDB.
- **Contact form** — instead of posting to a server, the form opens the visitor's email app with the message pre-filled and addressed to my inbox, so messages are never silently lost.
- **Project list** — the three featured projects are static data rather than database records; the detail modal, tags, status badges and GitHub links all still work.

The visual design, animations, responsive layout, SEO metadata, sitemap and QR code are unchanged.

## Contact

- **Email:** mohamed.elhady.dev@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/mohamed-elhady-78923a24b/
- **GitHub:** https://github.com/Mo-Elhady
- **Live site:** https://mo-elhady.github.io/mohamed-elhady-portfolio/

---

© Mohamed Elhady — All rights reserved.
