# Changelog

All notable changes to this project will be documented in this file.

## [3.0.0.9] - 2026-12-30

### Added
- **New project: Clip That** — a Discord bot that posts the last 30 seconds of voice chat, with voice effects such as helium and robot. It sits third on the projects page and in the homepage's Work section, below World's Worst Database, with its own drawing and links to the live site and the source. The homepage now shows seven projects.

## [3.0.0.8] - 2026-12-30

### Added
- **New project: World's Worst Database** — a joke key-value database that hides encrypted records in chess games, playlists, meeting times and worse. It sits second on the projects page and in the homepage's Work section, with its own drawing and links to the live site and the source. The homepage now shows six projects.

## [3.0.0.7] - 2026-12-26

### Added
- **Superflow** — the homepage intro, the about page, the Velt entry on the experience page and the search descriptions now say that the Velt role covers its backend, automation and console, and leading engineering on Superflow, its website QA and monitoring product.
- **Ten skills** — LLM APIs and AI agents, MCP servers, Python, Puppeteer, SAML/SSO/SCIM, Stripe, Supabase, Terraform, GitHub Actions and Vitest. They come with two new sections on the skills page, AI & Agents and Platform Services. The six with a logo also join the 3D globe.

### Changed
- **Superflow's link** — it opens usesuperflow.ai instead of the old address, which redirects there.

## [3.0.0.6] - 2026-12-26

### Added
- **New project: sweepup** — a command line tool that stops what a coding agent leaves running, with sweepup-mcp for single MCP servers. It sits below Thirumba on the projects page, with its own drawing and links to the guide and the source.

## [3.0.0.5] - 2026-12-26

### Changed
- **wt-guard's website link** — it opens the wt-guard guide again. The address it used now shows a home page for three tools.

## [3.0.0.4] - 2026-12-25

### Fixed
- **The site's own address** — share previews, the sitemap, `robots.txt` and the structured data pointed to `raghuls.dev`, a domain that does not exist. They now use the Vercel address the site is served from, set once as `SITE_URL` in `constants/index.ts`.

## [3.0.0.3] - 2026-12-25

### Added
- **New project: wt-guard** — a command line tool that brings back a git worktree a coding agent deleted. It sits second on the projects page and in the homepage's Work section, with its own drawing and links to the docs and the source. The homepage now shows five projects.

## [3.0.0.2] - 2026-12-24

### Added
- **New project: Font hacks** — fonts that redraw what you type, such as Tamil typed in English letters and read in Tamil script. It sits first on the projects page and in the homepage's Work section as the newest project, with its own drawing and a link to the live site.

## [3.0.0.1] - 2026-12-23

### Removed
- **Code left over from earlier designs** — 44 files no page could reach: the homepage mini-games, the scroll timeline, the custom cursor, the progress bars, the building banner and the old landing sections, with the constants and animation presets only they used. Nothing changes on the site.
- **Unused Shadcn components** — all 48, with the two hooks only they used. `npx shadcn@latest add <component>` brings one back.
- 40 npm packages nothing imports any more, including Radix, Recharts and `zod`.
- The three old `PortfolioLogo` images.

## [3.0.0.0] - 2026-12-23

### Added
- **Poster hero** — the name set gutter to gutter with the ink portrait looking over it. Its eyes follow the pointer, taps and keyboard focus, and clicking it repaints the site's colour.
- **Vector portrait** — the 640 KB portrait PNG is traced into about 12 KB of layered paths, used in the hero, nav, footer, about page, story, favicon and share card.
- **Project drawings** — one ink illustration per project, shown when its row is open.
- **Share image on every page** — sub-pages were missing `og:image`.

### Changed
- **New design language across every page** — flat colour fields, black ink and Mona Sans replace the cards, pills, gradients and glass.
- **Projects** are full-width rows that flood with colour on hover and open in place.
- **Career story (`/experience`)** redrawn as one flat colour and one huge number per slide. It waits for you when reduced motion is requested or a slide is taller than the screen, and Space now presses a focused button instead of toggling playback.
- **Footer** is now the contact section on every page.
- The theme follows the visitor's system setting by default instead of always starting dark.
- Homepage first-load JavaScript is down from 160 kB to 124 kB.

### Removed
- Bento showcase, contact call-to-action and project card components, replaced by the above.

## [2.0.0.0] - 2026-12-17

### Added
- **Apple-inspired editorial redesign** across the entire portfolio — Geist Sans display typography with tight negative tracking, obsidian dark mode and ceramic light mode, frosted-glass navigation bar with animated active pill, and an asymmetric 12-column Apple bento showcase on the homepage.
- **Spotify Wrapped Career Experience (`/experience`)** — interactive 8-slide story deck with top segmented progress bars, auto-advance with play/pause, tap/swipe/keyboard controls, dynamic per-chapter color worlds (Velt, ZOHO, Microsoft), animated top-stack ranking, shareable summary poster card, and an instant `Wrapped / Classic` mode toggle (`?view=classic`).
- **Latest project spotlight (`Thirumba`)** — all 11 projects (including `Thirumba`, `Coin-Op Corner`, and `lockwarden`) sorted strictly newest-first with `Thirumba` featured at the top and marked with a `Latest` badge.
- **Skills Overview + 3D Orbit toggle (`/skills`)** — architectural 4-domain capability grid as the default view alongside a segmented toggle to launch the interactive 3D globe.

### Changed
- Streamlined `/about`, `/projects`, `/skills`, and `/others` into a unified minimal visual language with consistent social links and polished project copy.
- Updated GitHub Actions CI workflow to run `npm run lint` and `npm run build` on pull requests.

## [1.0.0.4] - 2026-12-17

### Added
- **New quest: Thirumba** — the Spotify song-section looper joins the projects world as a 4-star WEB quest ("THIRUMBA — THE ENDLESS ENCORE"), second in the quest list, with a link to the live site and four tech rewards.

## [1.0.0.3] - 2026-11-10

### Added
- **New quest: Coin-Op Corner** — a browser arcade of ten original retro games joins the projects world as a 4-star GAME quest ("COIN-OP CORNER — THE TEN-CABINET ARCADE"), second in the quest list, with a link to the live site and three tech rewards.

## [1.0.0.2] - 2026-07-26

### Changed
- **lockwarden leads the quest log** — the npm supply-chain security CLI now sits at the top of the projects world's quest list (and is the default-selected quest) instead of the bottom.

## [1.0.0.1] - 2026-07-05

### Added
- **New quest: lockwarden** — the npm supply-chain security CLI joins the projects world as a 5-star TOOL quest ("LOCKWARDEN — THE SUPPLY-CHAIN WARD"), with GitHub and website links and four tech rewards.

## [1.0.0.0] - 2026-06-10

### Added
- **Three themed worlds** — every page is now its own universe, with the navigation bar re-skinning itself as you travel between them:
  - **Ship's bridge (sci-fi HUD):** the home page is a starship console — drifting starfield, live ship clock, typed pilot identification, animated stat rings, and three glowing destination portals previewing the other worlds.
  - **The Grand Line (pirate parchment):** the experience page charts a career voyage across four seas, each chapter a WANTED poster with a rising bounty (฿30M → ฿1.5B) and a ship that sails the dotted route as you scroll. The about page is the matching captain's log with journal entries and wax-seal contact buttons.
  - **Classic RPG (pixel menus):** projects are a keyboard-navigable quest log (↑/↓/Enter, all 8 quests cleared) with a playable boss battle against THE LEGACY CODEBASE — REFACTOR, CACHE, DEPLOY FRIDAY, and COFFEE moves with HP/MP bars. Skills are a character sheet with equipment, attribute bars, and a 14-slot rarity-tiered inventory.
- **Comms page** (`/contact`) — radar sweep, three channel cards with animated EQ bars, and a transmission composer that hands off to your mail client.
- **Ship terminal** rebuilt — boot sequence, command history, `sudo hire-me`, `cat bounty.txt`, and a couple of undocumented commands for explorers.
- **Synthesized sound effects** — hover blips, page-warp sweeps, battle hits, and victory fanfares, generated in the browser with a mute toggle that remembers your choice.
- **Page transitions** — navigation wipes to each world's signature color.
- **Konami code** works on every page (↑↑↓↓←→←→BA — reality may destabilize).
- **Test suite** — Vitest + Testing Library, 53 tests covering the battle engine, terminal commands, navigation veil, and all animation hooks, with CI on every pull request.

### Changed
- Navigation, footer, and page layouts fully rebuilt around the three-world design; each page owns its theme, typography (6 new typefaces), and motion.
- All animations honor `prefers-reduced-motion`, and the quest log, inventory, and battle dialog are fully keyboard-accessible.

### Removed
- The previous home-page mini-games (puzzle, hop, dodge), the 3D skills globe, the light/dark theme toggle, and the custom cursor — replaced by the new worlds.

## [0.1.0.1] - 2026-04-10

### Fixed
- **Production crash** — `TypeError: (0, s.use) is not a function` caused by framer-motion's `useReducedMotion()` calling `React.use()` (a React 19 API) at runtime on React 18. Replaced with native `window.matchMedia("(prefers-reduced-motion: reduce)")` in all three affected components: `DodgeGame`, `ChapterSection`, and `ClosingSection`.

## [0.1.0.0] - 2026-04-09

### Added
- **Cinematic scroll experience** on `/experience` — full-viewport scroll-driven timeline with chapter-by-chapter reveals, spring animations, and sticky chapter navigation dots. Each company gets its own branded section with parallax text, skill tags, and project links.
- **Dodge the Stack game mode** — bullet hell arcade game on the home page. Move your cursor to dodge incoming tech stack icons (React, TypeScript, Python, Node, Rust, Docker, Next.js, Swift) rendered as glowing canvas bullets across 5 waves of increasing difficulty. Player is your profile photo (same avatar as Hop mode).
- `ScrollProgress` component — reading progress indicator for the experience page.
- `lib/scrollUtils.ts` — `computeRevealThresholds` utility for scroll-driven content reveals.
- `prefers-reduced-motion` support in both the scroll experience and the dodge game (static fallback shown when motion is disabled).

### Changed
- Experience page replaces static timeline with the new cinematic scroll layout.
- `NavBar` and `ThemeToggle` now use a `mounted` guard to eliminate hydration mismatches on the logo/theme icon.
- `GameModeBar` gains a Dodge mode button (Zap icon).
- Next.js upgraded from 14 to 15.5.15.
