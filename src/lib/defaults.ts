/**
 * Runtime-editable defaults. Everything here can be changed through the
 * admin dashboard afterwards (values are stored in MongoDB). Defaults are
 * only used to seed the database on first run.
 */
import type { SiteConfig, Project, Technology } from "./types";
import { asset } from "./asset";

export const DEFAULT_SITE_CONFIG: Omit<SiteConfig, "_id"> = {
  name: "MOHAMED ELHADY",
  professionalTitle: "Mobile App Developer & Graphic Designer",
  tagline: "Designing Interfaces. Building Solutions. Growing Impact.",
  intro:
    "A Computer Science graduate, mobile app developer, and graphic designer who loves turning ideas into real-world solutions using code, creativity, and AI.",
  mission:
    "To combine software development, AI, and design to solve real-world problems and create meaningful experiences that make a difference.",
  coreValues: [
    "Problem Solver",
    "Always Learning",
    "Detail Oriented",
    "Team Player",
    "Impact Driven",
  ],
  currently: [
    "Computer Science Graduate",
    "Building mobile apps with Flutter & Node.js",
    "Exploring AI & Computer Vision",
    "Designing clean & modern visuals",
    "Preparing for opportunities abroad",
  ],
  interests: [
    "Artificial Intelligence",
    "Computer Vision",
    "Software Development",
    "UI/UX Design",
  ],
  quote: "I don't just write code, I build solutions that grow.",
  email: "mohamed.elhady.dev@gmail.com",
  linkedin: "https://linkedin.com/in/mohamed-elhady",
  github: "https://github.com/MohamedElhady-Dev",
  portfolioUrl: "https://mo-elhady.github.io/mohamed-elhady-portfolio/",
  profileImage: asset("/images/profile.png"),
  educationTitle: "Bachelor's Degree in Computer Science",
  university: "Faculty of Computers and Information, Zagazig University, Egypt",
  graduationStatus: "Graduated",
  educationDescription:
    "Graduated from the Faculty of Computers and Information, Zagazig University, Egypt, with a Bachelor's Degree in Computer Science. Passionate about algorithms, software engineering, and real-world applications.",
  goalTitle: "GOAL: WORK ABROAD",
  goalDescription:
    "Building skills today to create impact tomorrow, anywhere in the world.",
};

export const DEFAULT_PROJECTS: Array<Omit<Project, "_id" | "createdAt">> = [
  {
    title: "Strawberry Classification App",
    description:
      "AI-powered mobile app that classifies strawberry leaf diseases using deep learning.",
    details:
      "An AI-powered mobile application that classifies strawberry leaf diseases using deep learning. The model analyzes leaf images on-device and instantly identifies common diseases, helping farmers act early and protect their crops.",
    image: asset("/images/strawberry.svg"),
    tags: ["Flutter", "TensorFlow", "Dart"],
    status: "Completed",
    githubUrl: "https://github.com/MohamedElhady-Dev",
    demoUrl: "",
    featured: true,
    order: 1,
  },
  {
    title: "Grape Classification App",
    description:
      "Computer vision app that identifies grape leaf diseases and supports smart agriculture.",
    details:
      "A computer vision application that identifies grape leaf diseases and supports smart agriculture. Built with a deep learning pipeline and a clean Flutter interface, it brings fast, reliable diagnostics to the field.",
    image: asset("/images/grape.svg"),
    tags: ["Flutter", "TensorFlow", "Dart"],
    status: "Completed",
    githubUrl: "https://github.com/MohamedElhady-Dev",
    demoUrl: "",
    featured: true,
    order: 2,
  },
  {
    title: "Plant Tracking System",
    description:
      "An app for tracking plant health, growth, and care with AI insights and smart reminders.",
    details:
      "An application for tracking plant health, growth, and care with AI insights and smart reminders. It combines computer vision, a Node.js & MongoDB backend, and smart notifications to keep every plant healthy.",
    image: asset("/images/plant.svg"),
    tags: ["Flutter", "Node.js", "MongoDB"],
    status: "In Progress",
    githubUrl: "https://github.com/MohamedElhady-Dev",
    demoUrl: "",
    featured: true,
    order: 3,
  },
];

const icon = (file: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${file}`;

export const DEFAULT_TECHNOLOGIES: Array<Omit<Technology, "_id">> = [
  // Mobile & Backend
  { name: "Flutter", category: "Mobile & Backend", iconUrl: icon("flutter/flutter-original.svg"), order: 1 },
  { name: "Dart", category: "Mobile & Backend", iconUrl: icon("dart/dart-original.svg"), order: 2 },
  { name: "Node.js", category: "Mobile & Backend", iconUrl: icon("nodejs/nodejs-original.svg"), order: 3 },
  { name: "Express.js", category: "Mobile & Backend", iconUrl: icon("express/express-original.svg"), order: 4 },
  // Database & DevOps
  { name: "MongoDB", category: "Database & DevOps", iconUrl: icon("mongodb/mongodb-original.svg"), order: 5 },
  { name: "Docker", category: "Database & DevOps", iconUrl: icon("docker/docker-original.svg"), order: 6 },
  { name: "Git", category: "Database & DevOps", iconUrl: icon("git/git-original.svg"), order: 7 },
  { name: "Postman", category: "Database & DevOps", iconUrl: icon("postman/postman-original.svg"), order: 8 },
  // AI & Tools
  { name: "TensorFlow", category: "AI & Tools", iconUrl: icon("tensorflow/tensorflow-original.svg"), order: 9 },
  { name: "OpenCV", category: "AI & Tools", iconUrl: icon("opencv/opencv-original.svg"), order: 10 },
  { name: "Figma", category: "AI & Tools", iconUrl: icon("figma/figma-original.svg"), order: 11 },
  { name: "VS Code", category: "AI & Tools", iconUrl: icon("vscode/vscode-original.svg"), order: 12 },
];

export const TECH_CATEGORY_ORDER = [
  "Mobile & Backend",
  "Database & DevOps",
  "AI & Tools",
];
