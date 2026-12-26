/** The site's own address, used in page metadata, the sitemap and robots.txt. No trailing slash. */
export const SITE_URL = "https://portfolio-raghul-ss-projects.vercel.app";

export const SOCIAL_LINKS = {
  LINKEDIN: "https://www.linkedin.com/in/raghul-s25",
  GITHUB: "https://www.github.com/itsraghul",
  EMAIL: "mailto:raghul2521@gmail.com",
  VELT: "https://velt.dev",
  SUPERFLOW: "https://usesuperflow.ai/",
} as const;

/** A page that sets its own openGraph block replaces the site-wide one, so it must repeat this. */
export const SHARE_IMAGES = [
  { url: "/opengraph-image", width: 1200, height: 630, alt: "Raghul S, founding engineer at Velt" },
];

export const HOMEPAGE_INFO = {
  GREETING: "Founding Software Engineer @ Velt",
  NAME_INFO: "Raghul S",
  HEADLINE: "Engineering systems that feel effortless.",
  BASIC_DESC:
    "I build the backend, automation, and developer console at Velt, and lead engineering on Superflow, its AI website QA and monitoring product.",
  INTRO:
    "Founding engineer at Velt, building its backend, automation and console, and leading engineering on Superflow.",
  ROLE: "Founding Software Engineer @ Velt",
  TAGLINE: "Precision in every system. Simplicity in every interface.",
  CTA_PRIMARY: { label: "Experience Wrapped", href: "/experience" },
  CTA_SECONDARY: { label: "Selected Work", href: "/projects" },
} as const;

export const FEATURED_STATS = [
  { value: 3, suffix: "+", label: "Years Shipping", detail: "Velt, Zoho & Microsoft" },
  { value: 100, suffix: "M+", label: "Events Processed", detail: "Real-time analytics & pipelines" },
  { value: 80, suffix: "%", label: "Load Reduced", detail: "Redis & multi-layer caching" },
  { value: 11, suffix: "+", label: "Products Built", detail: "Web, security, arcade & developer tools" },
] as const;

export const ENGINEERING_PRINCIPLES = [
  {
    index: "01",
    title: "Clarity over complexity",
    description:
      "The best software hides intricate distributed machinery behind interfaces that feel obvious from the first click.",
  },
  {
    index: "02",
    title: "Performance as a feature",
    description:
      "Latency shapes perception. From Redis caching to Cloud Tasks distribution, every millisecond matters.",
  },
  {
    index: "03",
    title: "Built to endure",
    description:
      "Clean architecture, SOLID abstractions, and automated Playwright & JUnit test suites keep velocity high long after launch.",
  },
] as const;
