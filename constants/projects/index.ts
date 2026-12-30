import { Project } from "@/types";

/**
 * Projects from newest to oldest, except that Font hacks keeps the first place and
 * sweepup sits below Thirumba.
 * The homepage shows the featured ones in this order.
 */
export const PROJECTS: Project[] = [
  {
    name: "Font hacks — Fonts that redraw what you type",
    field: "lilac",
    glyph: "signboard",
    stack: "OpenType | fontTools | HarfBuzz | Playwright",
    description:
      "Type Tamil in English letters and read it in Tamil script: vanakkam is drawn as வணக்கம், while copy and search still get the letters you typed. Rules inside each of the 16 fonts do the work, with no JavaScript. Others in the set colour Markdown and diffs, work out 12+30=, or draw an abacus. It grew out of taking apart Geist Mono Highlight, Shu Ding's font that colours code.",
    githubLink: "",
    websiteLink: "https://fonthacks.xyz",
    category: "tools",
    featured: true,
    latest: true,
    techDescriptions: {
      OpenType: "Substitution rules that redraw the text",
      fontTools: "Python scripts that build every font",
      HarfBuzz: "Tests each font's output against a reference",
      Playwright: "Browser checks in Chrome, Firefox & WebKit",
    },
  },
  {
    name: "World's Worst Database — Hide records in chess games",
    field: "pink",
    glyph: "disguise",
    stack: "JavaScript | Web Crypto | npm",
    description:
      "A joke key-value database that takes its job seriously. It encrypts each record, then hides it in a chess game, a playlist, meeting times, pixel art, shuffled cards, a quiz, a Go game or a badly pulled espresso. A damaged record gives an error, never a wrong value. Open source: invent your own disguise, or plug in your own database and cache. The live site uses simulated accounts, and nothing has been saved on a real platform yet.",
    githubLink: "https://github.com/itsraghul/wwdb",
    websiteLink: "https://worlds-worst-database.pages.dev",
    category: "tools",
    featured: true,
    techDescriptions: {
      JavaScript: "Eight disguises that turn bytes into something silly & back",
      "Web Crypto": "AES-GCM, with keys made from your passphrase",
      npm: "npm install worlds-worst-database",
    },
  },
  {
    name: "Clip That — Clip the last 30 seconds of a Discord call",
    field: "sky",
    glyph: "balloon",
    stack: "TypeScript | discord.js | FFmpeg | SQLite",
    description:
      "Someone says something ridiculous in voice chat. Type /clip, and the last 30 seconds land in the channel as a sound file, in everyone's real voices or as helium, a robot, a walkie-talkie and more. Calls stay in memory for 60 seconds and are saved only when someone makes a clip. By default, it records only people who opt in. Open source: an early version that you run for your own server.",
    githubLink: "https://github.com/itsraghul/clip-that",
    websiteLink: "https://clip-that.pages.dev",
    category: "tools",
    featured: true,
    techDescriptions: {
      TypeScript: "A 60-second buffer for each speaker, lined up & mixed",
      "discord.js": "Slash commands, buttons & live voice capture",
      FFmpeg: "Seven voice effects, always made from the clean mix",
      SQLite: "Remembers who opted in & who can delete each clip",
    },
  },
  {
    name: "wt-guard — Bring back a deleted git worktree",
    field: "leaf",
    glyph: "stump",
    stack: "Rust | Git | Claude Code",
    description:
      "A coding agent deletes its git worktree, and the uncommitted work goes with it. wt-guard snapshots the worktree along the way, so one command rebuilds it: edits, staged changes, untracked files, even .env. Snapshots are git commits in the shared repository; ignored files stay in a private folder outside git, so secrets are never pushed. An early version, installed from source.",
    githubLink: "https://github.com/itsraghul/agent-guard",
    websiteLink: "https://itsraghul.github.io/agent-guard/site/",
    category: "tools",
    featured: true,
    techDescriptions: {
      Rust: "Command line tool for macOS & Linux, 181 tests",
      Git: "Each snapshot is a commit under its own ref",
      "Claude Code": "Hooks that snapshot before a destructive command",
    },
  },
  {
    name: "Thirumba (திரும்ப) — Loop the part of a song you love",
    field: "marigold",
    glyph: "loop",
    stack: "React | TypeScript | Supabase | Spotify Web API",
    description:
      "Thirumba, Tamil for \"again\", repeats any part of a song playing on your Spotify. Drag A and B over the bit you love and it loops seamlessly across phone, computer, or speaker without copying audio. Syncs saved loops across devices, visualizes a personal replay heatmap, and includes an opt-in server looper that keeps playing with the screen off.",
    githubLink: "",
    websiteLink: "https://thirumba.vercel.app",
    category: "web",
    featured: true,
    techDescriptions: {
      React: "Installable PWA with a canvas timeline",
      TypeScript: "Latency-aware A–B loop engine",
      Supabase: "Auth, synced loops, heatmap & edge functions",
      "Spotify Web API": "Playback control, playlists & PKCE auth",
    },
  },
  {
    name: "sweepup — Stop what a coding agent leaves running",
    field: "pink",
    glyph: "broom",
    stack: "Rust | macOS | MCP",
    description:
      "Coding agents start dev servers, file watchers and helpers, and often leave them behind. Start the agent through sweepup, and whatever it left running is stopped when it exits, crashes or is killed. It stops only what it can trace back to the agent, never by name. sweepup-mcp does the same for a single MCP server. An early version for macOS, installed from source.",
    githubLink: "https://github.com/itsraghul/agent-guard",
    websiteLink: "https://itsraghul.github.io/agent-guard/site/sweepup.html",
    category: "tools",
    techDescriptions: {
      Rust: "Two command line tools, 69 tests",
      macOS: "The kernel reports each process as it starts",
      MCP: "A wrapper that goes in front of a server's command",
    },
  },
  {
    name: "Coin-Op Corner — Retro Arcade Games in the Browser",
    field: "sky",
    glyph: "joystick",
    stack: "JavaScript | HTML5 Canvas | Web Audio API",
    description:
      "A browser arcade of ten original games across classic genres—from a pseudo-3D motorbike racer and carnival shooting gallery to top-down tank defence and maze chase. Every game renders hand-authored pixel art to a half-resolution framebuffer and synthesizes all sound effects at runtime with zero external assets, dependencies, or build step.",
    githubLink: "",
    websiteLink: "https://retro-arcade-games-two.vercel.app/",
    category: "game",
    featured: true,
    techDescriptions: {
      JavaScript: "Vanilla ES modules, no framework or build",
      "HTML5 Canvas": "Low-res framebuffer & pixel-art sprites",
      "Web Audio API": "Every sound effect synthesized at runtime",
    },
  },
  {
    name: "lockwarden — npm Supply-Chain Security CLI",
    field: "lilac",
    glyph: "padlock",
    stack: "TypeScript | Node.js | SARIF | SLSA Provenance",
    description:
      "An open-source, local-first CLI that audits what an npm dependency tree can execute—install scripts, native build hooks, AI-agent hooks, and IDE tasks—for day-zero supply-chain triage directly from lockfiles. Features PR delta-scoring, tarball/Docker vendored scanning, --offline airgapped mode, SARIF GitHub Security output, and 270+ tests.",
    githubLink: "https://github.com/itsraghul/lockwarden",
    websiteLink: "https://lockwarden.dev",
    category: "tools",
    featured: true,
    techDescriptions: {
      TypeScript: "Core CLI, custom parsers & detection engine",
      "Node.js": "Lockfile-only npx runtime, zero install",
      SARIF: "Findings directly in the GitHub Security tab",
      "SLSA Provenance": "Signed, automated release pipeline",
    },
  },
  {
    name: "Mock Data — Realistic Fake Data Generator",
    field: "pink",
    glyph: "dice",
    stack: "Next.js | Faker.js | TailwindCSS",
    description:
      "A fast, customizable mock data platform built for developers and QA teams. Supports 26 categories, 200+ unique data types, and generation across 43 languages for realistic API testing and prototyping.",
    githubLink: "",
    websiteLink: "https://www.mock-data.com",
    category: "web",
    techDescriptions: {
      "Next.js": "App Router, API routes & SSR",
      "Faker.js": "200+ data types across 43 locales",
      TailwindCSS: "Responsive UI & design system",
    },
  },
  {
    name: "DataForge — AI Web-Scraping Workflows",
    field: "leaf",
    glyph: "flow",
    stack: "Next.js | Puppeteer | Prisma | OpenAI",
    description:
      "An ML dataset builder powered by configurable web-scraping workflows. Uses OpenAI for intelligent selector extraction, cron-based scheduling, and webhook delivery to automate dataset collection.",
    githubLink: "https://github.com/itsraghul/FlowBuilder",
    websiteLink: "https://flow-data-forge.vercel.app/",
    category: "web",
    techDescriptions: {
      "Next.js": "Full-stack app with API routes",
      Puppeteer: "Headless browser scraping engine",
      Prisma: "Type-safe ORM for workflow persistence",
      OpenAI: "AI-powered CSS selector extraction",
    },
  },
  {
    name: "Hearty Foods — Full-Stack Food Delivery",
    field: "marigold",
    glyph: "bowl",
    stack: "Next.js | MongoDB | Cloudinary | PayPal API",
    description:
      "An end-to-end food ordering and delivery platform featuring customer order tracking, cash and PayPal checkout, JWT authentication, and an owner dashboard for menu management and revenue analytics.",
    githubLink: "https://github.com/itsraghul/hearty-foods",
    websiteLink: "https://hearty-foods.vercel.app/",
    category: "web",
    techDescriptions: {
      "Next.js": "Server-side rendering & routing",
      MongoDB: "Menu items & order storage",
      Cloudinary: "Dish media upload & CDN delivery",
      "PayPal API": "Secure payment checkout",
    },
  },
  {
    name: "MediNet — Decentralized Medical Network",
    field: "sky",
    glyph: "cross",
    stack: "Next.js | Ethereum | Web3 | IPFS",
    description:
      "A decentralized healthcare platform giving patients ownership of their medical records while enabling doctors to collaborate across verified networks with IPFS-backed file sharing.",
    githubLink: "https://github.com/itsraghul/medi-net",
    websiteLink: "https://medinet.vercel.app/",
    category: "blockchain",
    techDescriptions: {
      "Next.js": "Frontend app & patient dashboard",
      Ethereum: "Smart contracts for record ownership",
      Web3: "Wallet connection & contract calls",
      IPFS: "Decentralized medical file storage",
    },
  },
  {
    name: "CampFund — Decentralized Crowdfunding",
    field: "leaf",
    glyph: "tent",
    stack: "Next.js | Ethereum | Solidity | Azure",
    description:
      "A transparent public crowdfunding platform backed by Ethereum smart contracts. Contributors approve every spending request on-chain to prevent misuse, paired with an Azure Bot for support.",
    githubLink: "https://github.com/itsraghul/camp-fund",
    websiteLink: "https://my-camp-fund.vercel.app/",
    category: "blockchain",
    techDescriptions: {
      "Next.js": "Campaign UI & contributor dashboard",
      Ethereum: "Transparent on-chain fund transfers",
      Solidity: "Contract factory for each campaign",
      Azure: "Azure Bot for contributor support",
    },
  },
  {
    name: "RS Blockchain — Miniature Blockchain",
    field: "lilac",
    glyph: "blocks",
    stack: "JavaScript | Redis",
    description:
      "A lightweight blockchain implementation built from scratch in JavaScript, leveraging a Redis pub-sub architecture for peer-to-peer transaction broadcasting and block mining.",
    githubLink: "https://github.com/itsraghul/rs-blockchain/",
    websiteLink: "",
    category: "tools",
    techDescriptions: {
      JavaScript: "Core blockchain & proof-of-work mining",
      Redis: "Pub-sub network for peer transactions",
    },
  },
  {
    name: "TriviaWebApp — Interactive Quiz App",
    field: "pink",
    glyph: "question",
    stack: "JavaScript | HTML | CSS",
    description:
      "A crisp, lightweight trivia application serving randomized questions with instant feedback and persistent browser-storage high score tracking.",
    githubLink: "https://github.com/itsraghul/TriviaWebApp",
    websiteLink: "https://trivia-web-app.vercel.app/",
    category: "web",
    techDescriptions: {
      JavaScript: "Quiz logic & score persistence",
      HTML: "Semantic markup & accessibility",
      CSS: "Clean styling & responsive layout",
    },
  },
  {
    name: "Cosmic Breakout — Endless Runner",
    field: "sky",
    glyph: "planet",
    stack: "GDevelop5",
    description:
      "A fast-paced endless runner mobile game built for Android using GDevelop5.",
    githubLink: "https://github.com/itsraghul/CosmicBreakoutGameAndroid",
    websiteLink: "",
    category: "game",
    techDescriptions: {
      GDevelop5: "Game engine & Android packaging",
    },
  },
];
