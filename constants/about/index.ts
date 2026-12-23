import type { FieldName } from "@/constants/theme";
import { Card } from "@/types";

export const skills: Card[] = [
  { index: 0, color: "255, 102, 0", name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { index: 1, color: "0, 122, 204", name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { index: 2, color: "255, 153, 51", name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { index: 3, color: "0, 102, 204", name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { index: 4, color: "204, 0, 0", name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
  { index: 5, color: "72, 40, 120", name: "Playwright", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg" },
  { index: 6, color: "252, 208, 142", name: "JUnit", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/junit/junit-original.svg" },
  { index: 7, color: "97, 218, 251", name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { index: 8, color: "97, 218, 251", name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { index: 9, color: "0, 122, 204", name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original.svg" },
  { index: 10, color: "52, 168, 83", name: "GCP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
  { index: 11, color: "221, 0, 49", name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg" },
  { index: 12, color: "176, 12, 48", name: "RxJS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rxjs/rxjs-original.svg" },
  { index: 13, color: "51, 153, 51", name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
];

export interface SkillDomain {
  title: string;
  subtitle: string;
  /** Colour field the domain sits on. */
  field: FieldName;
  items: {
    name: string;
    detail: string;
    logo?: string;
  }[];
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    title: "Frontend & Interface Craft",
    subtitle: "Fluid, accessible web applications built with precision.",
    field: "sky",
    items: [
      { name: "TypeScript", detail: "Strict end-to-end type safety", logo: skills[1].logo },
      { name: "React & Next.js", detail: "App Router, SSR, Redux & Framer Motion", logo: skills[7].logo },
      { name: "Angular & RxJS", detail: "Reactive streams & enterprise SPAs", logo: skills[11].logo },
      { name: "HTML5 & Modern CSS", detail: "Tailwind CSS, design tokens & responsive layouts", logo: skills[3].logo },
    ],
  },
  {
    title: "Backend, Data & AI Workflows",
    subtitle: "Multi-tenant APIs, workflow engines, and event pipelines.",
    field: "pink",
    items: [
      { name: "Node.js", detail: "Event-driven APIs & workflow orchestration", logo: skills[13].logo },
      { name: "Java", detail: "Production REST APIs & enterprise services", logo: skills[2].logo },
      { name: "Redis", detail: "High-throughput caching & pub-sub systems", logo: skills[4].logo },
      { name: "Firebase & BigQuery", detail: "Firestore, Cloud Functions & 100M+ event analytics", logo: skills[10].logo },
    ],
  },
  {
    title: "Cloud, Infrastructure & Scale",
    subtitle: "Distributed compute, containers, and resilient deployments.",
    field: "leaf",
    items: [
      { name: "Google Cloud Platform", detail: "Cloud Run, Cloud Tasks & production telemetry", logo: skills[10].logo },
      { name: "Docker", detail: "Reproducible containers & local dev parity", logo: skills[8].logo },
      { name: "Kubernetes", detail: "Container orchestration & scalable workloads", logo: skills[9].logo },
    ],
  },
  {
    title: "Quality & Engineering Rigor",
    subtitle: "Confidence at every release through automated verification.",
    field: "marigold",
    items: [
      { name: "Playwright", detail: "End-to-end browser testing & UI stability", logo: skills[5].logo },
      { name: "JUnit 5", detail: "Unit & integration test suites for backend APIs", logo: skills[6].logo },
      { name: "RxJS & Patterns", detail: "SOLID refactoring & maintainable architecture", logo: skills[12].logo },
    ],
  },
];
