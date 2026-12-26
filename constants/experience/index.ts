import type { FieldName } from "@/constants/theme";

export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceWrappedMeta {
  eraLabel: string;
  headline: string;
  heroMetric: string;
  heroMetricLabel: string;
  secondaryMetric?: string;
  secondaryMetricLabel?: string;
  topTools: string[];
  accentFrom: string;
  accentTo: string;
  glowColor: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  description: string[];
  links: ExperienceLink[];
  logo?: string;
  date: string;
  color: string;
  /** Colour field used for this chapter of the story. */
  field: FieldName;
  wrapped: ExperienceWrappedMeta;
}

export const experience: Experience[] = [
  {
    id: 0,
    company: "Velt",
    role: "Founding Software Engineer",
    description: [
      "Lead development of the Velt Developer Console and the multi-tenant backend behind Velt, built on Firebase (Firestore, Cloud Functions, Cloud Run).",
      "Lead engineering on Superflow, a website QA and monitoring product for agencies and web teams, across its web app, backend, and the MCP server that connects it to Claude and Cursor.",
      "Build Superflow's AI QA agents, which check pages for broken links, accessibility problems, and copy errors before launch, and the monitoring that keeps checking after it.",
      "Designed and built a scalable workflow automation engine (triggers, actions, two-way sync) integrating Slack, Asana, ClickUp, and more.",
      "Developing AI-powered features including context-aware automation, intelligent processing nodes, and workflow decision systems.",
      "Implemented high-performance data pipelines and analytics integrations (BigQuery, Amplitude, Mixpanel) processing hundreds of millions of events.",
      "Optimized system performance and reduced latency through caching strategies, efficient querying, and distributed task processing via Cloud Tasks.",
      "Collaborating across product, design, and DevOps to deliver production-grade features with robust CI/CD pipelines and monitoring.",
    ],
    links: [
      { label: "Velt", url: "https://velt.dev/" },
      { label: "Superflow", url: "https://usesuperflow.ai/" },
    ],
    logo: "/images/logos/velt.svg",
    date: "March 2025 – Present",
    color: "#6366f1",
    field: "lilac",
    wrapped: {
      eraLabel: "CURRENT ERA · CHAPTER 01",
      headline: "Building Velt's backend, automation, and console, and leading engineering on Superflow.",
      heroMetric: "100M+",
      heroMetricLabel: "Analytics events processed across BigQuery, Amplitude & Mixpanel",
      secondaryMetric: "2-Way Sync",
      secondaryMetricLabel: "Workflow engine across Slack, Asana & ClickUp",
      topTools: ["TypeScript", "Angular", "Next.js", "Firebase", "Cloud Run", "BigQuery", "AI Agents", "MCP"],
      accentFrom: "#312e81",
      accentTo: "#09090b",
      glowColor: "#6366f1",
    },
  },
  {
    id: 2,
    company: "ZOHO Corporation",
    role: "Full Stack Developer",
    description: [
      "Developed and optimized core front-end features for Zoho Desk using React and Redux, increasing user interaction efficiency by 15%.",
      "Minimized UI regressions by building comprehensive automated end-to-end test suites with Playwright.",
      "Designed and engineered 10+ production REST APIs in Java backed by thorough JUnit5 test coverage.",
      "Decreased server load by 80% for a high-traffic feature API by engineering a multi-layer caching strategy using Redis and browser storage.",
      "Collaborated with DevOps and QA teams to ship reliable releases across staging and production CI/CD pipelines.",
    ],
    links: [
      { label: "Zoho Desk", url: "https://www.zoho.com/en-in/desk/" },
    ],
    logo: "/images/logos/zoho.svg",
    date: "June 2023 – March 2025",
    color: "#ef4444",
    field: "pink",
    wrapped: {
      eraLabel: "THE SCALE ERA · CHAPTER 02",
      headline: "Slashing server load and elevating enterprise UX at scale.",
      heroMetric: "80%",
      heroMetricLabel: "Server load reduction through Redis & browser caching",
      secondaryMetric: "+15%",
      secondaryMetricLabel: "Faster user interaction efficiency in React & Redux",
      topTools: ["React", "Redux", "Java", "Redis", "Playwright", "JUnit5"],
      accentFrom: "#7f1d1d",
      accentTo: "#09090b",
      glowColor: "#f43f5e",
    },
  },
  {
    id: 3,
    company: "ZOHO Corporation",
    role: "Project Trainee",
    description: [
      "Built the front-end application for an internal Zoho Desk developer tool in React, accelerating feature testing and product development.",
      "Reduced feature creation time by over 20% through thoughtful UI architecture and workflow improvements.",
      "Resolved legacy defects by refactoring modules with SOLID principles and design patterns, shrinking code volume by 25%.",
      "Authored and delivered a comprehensive training course for internal developers, cutting onboarding time by 50%.",
    ],
    date: "Jan 2023 – May 2023",
    links: [
      { label: "Zoho Desk", url: "https://www.zoho.com/en-in/desk/" },
    ],
    logo: "/images/logos/zoho.svg",
    color: "#f59e0b",
    field: "leaf",
    wrapped: {
      eraLabel: "THE CRAFT ERA · CHAPTER 03",
      headline: "Turning legacy complexity into clean architecture and faster teams.",
      heroMetric: "50%",
      heroMetricLabel: "Faster developer onboarding via custom internal course",
      secondaryMetric: "-25%",
      secondaryMetricLabel: "Codebase reduction through SOLID refactoring",
      topTools: ["React", "SOLID Principles", "Design Patterns", "Internal Tooling"],
      accentFrom: "#78350f",
      accentTo: "#09090b",
      glowColor: "#f59e0b",
    },
  },
  {
    id: 4,
    company: "Microsoft",
    role: "Azure Virtual Intern — FutureReadyTalent",
    description: [
      "Explored cloud architecture across Microsoft Azure services and built an end-to-end project integrating Azure Bot Service for real-time user assistance.",
    ],
    date: "Oct 2021 – Mar 2022",
    links: [],
    color: "#3b82f6",
    field: "sky",
    wrapped: {
      eraLabel: "THE ORIGIN · CHAPTER 04",
      headline: "Where cloud-native thinking and conversational AI first sparked.",
      heroMetric: "2021",
      heroMetricLabel: "First cloud architecture & Azure Bot integration shipped",
      secondaryMetric: "Azure",
      secondaryMetricLabel: "FutureReadyTalent Virtual Internship",
      topTools: ["Microsoft Azure", "Azure Bot", "Cloud Architecture"],
      accentFrom: "#1e3a8a",
      accentTo: "#09090b",
      glowColor: "#38bdf8",
    },
  },
];

export const WRAPPED_HEADLINE_STATS = [
  { value: "100M+", label: "Events Processed", sublabel: "BigQuery, Amplitude & Mixpanel" },
  { value: "80%", label: "Server Load Cut", sublabel: "Redis & browser caching" },
  { value: "50%", label: "Faster Onboarding", sublabel: "Internal developer curriculum" },
  { value: "+15%", label: "UX Efficiency", sublabel: "React & Redux optimization" },
] as const;

export const WRAPPED_TOP_STACK = [
  { rank: "01", name: "TypeScript & JavaScript", share: 96, tag: "Primary Language" },
  { rank: "02", name: "React, Next.js & Redux", share: 92, tag: "Frontend Craft" },
  { rank: "03", name: "Firebase, GCP & Cloud Run", share: 88, tag: "Cloud & Scale" },
  { rank: "04", name: "Java, Node.js & REST APIs", share: 84, tag: "Backend Systems" },
  { rank: "05", name: "Redis, BigQuery & Playwright", share: 78, tag: "Performance & QA" },
] as const;
