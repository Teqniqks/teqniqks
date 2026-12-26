<div align="center">

# Teqniqks

**Small crew, loud craft. Software, graphics, motion, and open-source tools built in-house.**

[![CI](https://img.shields.io/github/actions/workflow/status/Teqniqks/teqniqks/ci-build.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/Teqniqks/teqniqks/actions/workflows/ci-build.yml)
[![Pages](https://img.shields.io/github/actions/workflow/status/Teqniqks/teqniqks/deploy-pages.yml?branch=main&style=for-the-badge&label=PAGES)](https://github.com/Teqniqks/teqniqks/actions/workflows/deploy-pages.yml)
[![Live Site](https://img.shields.io/badge/LIVE-TEQNIQKS.COM-52a468?style=for-the-badge)](https://teqniqks.com/)
[![GitHub Actions](https://img.shields.io/badge/GITHUB%20ACTIONS-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)](https://github.com/Teqniqks/teqniqks/actions)

[![Bun](https://img.shields.io/badge/BUN-%3E%3D1.4.5-000000?style=for-the-badge&logo=bun&logoColor=FBF0DF)](https://bun.sh/)
[![Astro](https://img.shields.io/badge/ASTRO-7.4-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/PLAYWRIGHT-1.65-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/LICENSE-MIT-4c1?style=for-the-badge)](LICENSE)

[teqniqks.com](https://teqniqks.com/) · [GitHub](https://github.com/Teqniqks/teqniqks) · [contact@teqniqks.com](mailto:contact@teqniqks.com) · [Contributing](CONTRIBUTING.md) · [Agent Guide](AGENTS.md)

</div>

> Built with static-first Astro architecture, strict TypeScript, zero tracking cookies, self-hosted variable typography, and a light-first architectural SaaS palette anchored in Teqniqks brand orange (`#FF6C00`).

---

## 1. Technical Stack & Standards

- **Runtime & Package Manager:** [Bun](https://bun.sh/) (`>=1.4.5`, sole lockfile `bun.lock`)
- **Framework:** [Astro](https://astro.build/) (`^7.4.13`, Static Site Generation & Content Layer)
- **Language:** Strict TypeScript (`^6`)
- **Styling:** CSS custom properties in `src/styles/tokens.css` and `src/config/theme.ts`
- **Typography:** Self-hosted variable WOFF2 fonts (`Outfit`, `Space Grotesk`, `Sora`, `JetBrains Mono`)
- **Formatting:** Built-in `bun fmt` (with `.prettierrc` + `prettier-plugin-astro` for `.astro` components)
- **Testing:** Bun unit tests (`scripts/*.test.ts`) and Playwright end-to-end tests (`tests/e2e/`)
- **Privacy:** Zero cookies, zero third-party analytics, zero external font CDNs, aligned with Sri Lanka PDPA No. 9 of 2022 and EU GDPR

---

## 2. Architecture & Page Flow

The homepage (`src/pages/index.astro`) is composed of five modular sections inside `BaseLayout.astro`:

1. **Hero (`SaasHero.astro`)**: Light-first architectural arrival band with primary value proposition and navigation actions.
2. **Tech Proof Strip (`TechProofStrip.astro`)**: Engineering stack and delivery standards overview.
3. **Solutions by Audience (`SolutionsByAudience.astro`)**: Tailored capabilities and entry points across Teqniqks disciplines.
4. **Engagement Packages (`EngagementPackages.astro`)**: Structured engagement tiers and collaboration scope.
5. **Call to Action (`SaasCtaBanner.astro`)**: Direct project inquiry band without tracking forms or sales funnels.

Additional static routes in `src/pages/`:

- `/process` (`process.astro`)
- `/themes` (`themes.astro`)
- `/motion` (`motion.astro`)
- `/journey` (`journey.astro`)
- `/journal` (`journal/`) - Zod-validated Markdown content collection
- `/contact` (`contact.astro`)
- `/privacy` (`privacy.astro`)

**Maintenance Mode (`MaintenanceScreen.astro`):** Toggle `maintenance.enabled: true` in `src/config/site.ts` (or build with `PUBLIC_MAINTENANCE_MODE=true`) to render the status screen across all routes.

To update team members, maintenance mode, or contact details, edit `src/config/site.ts`.

---

## 3. Theme System

The active palette is defined in `src/config/theme.ts` and applied via `ThemeEngine.astro` and `src/styles/tokens.css`:

- **Teqniqks Brand Orange (`teqniqks-orange`)**: Light-first architectural SaaS palette anchored in `#FF6C00`, crisp white (`#FFFFFF`), cool light gray surfaces (`#F5F6F8`), and deep charcoal ink (`#111318`).

All components reference semantic CSS custom properties rather than arbitrary hex codes or gradients.

---

## 4. Repository Structure

```text
.
├── .githooks/
│   ├── commit-msg                 # Invokes scripts/commitlint.ts
│   └── pre-commit                 # Invokes scripts/pre-commit.ts (branch guard + bun fmt --staged)
├── .github/
│   ├── pull_request_template.md
│   ├── rulesets/protect-main.json
│   └── workflows/
│       ├── ci-build.yml           # Format check, repo tests, Astro build & dist/ verification
│       ├── commit-rules.yml       # CI commit message validation on main & PRs
│       └── deploy-pages.yml       # Builds dist/ with fresh calendar & deploys to GitHub Pages
├── .vscode/
├── public/
│   ├── CNAME                      # Custom domain (teqniqks.com)
│   ├── favicon.avif
│   ├── fonts/                     # Self-hosted variable Outfit, Space Grotesk, Sora & JetBrains Mono (.woff2)
│   ├── images/                    # Hero layers, team portraits, music covers, workshops
│   └── Logo/                      # Transparent SVG and AVIF brand marks
├── scripts/
│   ├── commitlint.ts              # Commit message validator (feat, fix, housekeep + mandatory scope)
│   ├── commitlint.test.ts         # Unit tests for commitlint
│   ├── pr-check.ts                # Pull request validation helper
│   ├── pr-check.test.ts           # Unit tests for PR check script
│   ├── pre-commit.ts              # Blocks main/master commits and formats staged files
│   ├── sync-team-calendar.ts      # Fetches last 4 months of GitHub GraphQL contributions at build time
│   └── sync-team-calendar.test.ts # Unit tests for calendar event pagination fallback
├── src/
│   ├── components/                # Modular Astro UI components (SaasHero, NavHeader, Footer, etc.)
│   ├── config/
│   │   ├── site.ts                # Team profiles, maintenance mode & contact info
│   │   └── theme.ts               # Architectural SaaS theme definition
│   ├── content/
│   │   └── journal/               # Zod-validated Markdown journal articles
│   ├── data/                      # Build-time GitHub activity consumer & generated JSON snapshot
│   ├── layouts/
│   │   └── BaseLayout.astro       # Shared document shell, NavHeader, Footer & ThemeEngine
│   ├── pages/                     # Static routes (/, /process, /themes, /motion, /journey, /journal, /contact, /privacy)
│   ├── styles/
│   │   └── tokens.css             # Base CSS custom properties & typography scale
│   ├── utils/
│   │   ├── copyEmail.ts           # Clipboard copy helper for contact email
│   │   └── url.ts                 # withBase() internal path helper
│   └── content.config.ts          # Astro Content Layer schema definitions
├── tests/
│   └── e2e/                       # Playwright end-to-end test suite
├── .gitignore
├── .prettierignore
├── .prettierrc
├── AGENTS.md                      # Engineering guardrails and standards for AI agents
├── astro.config.mjs               # Static output configuration for teqniqks.com
├── bun.lock
├── bunfig.toml                    # Bun runtime & formatter configuration
├── CONTRIBUTING.md                # Contribution, formatting, and commit guidelines
├── LICENSE
├── mise.toml                      # Tool version management config
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

---

## 5. Development & Verification

### Local Development

```bash
bun install
bun run dev
```

`dev` automatically generates `src/data/teamCalendar.generated.json` if missing before starting the Astro dev server.

### Formatting, Type Checking & Tests

```bash
bun fmt --no-script --check    # Verify formatting without writing
bun run format                 # Format repository with bun fmt
bun run check                  # Run Astro & TypeScript diagnostics
bun test scripts/commitlint.test.ts scripts/pr-check.test.ts scripts/sync-team-calendar.test.ts
bun run test:e2e:smoke         # Run @smoke Playwright E2E tests
bun run test:e2e               # Run full Playwright E2E suite
```

### Build & Deploy via GitHub Actions

```bash
CALENDAR_READ_TOKEN=$(gh auth token) bun run sync:calendar -- --strict # Optional: sync 4-month GraphQL snapshot locally
bun run build                                                        # Syncs calendar + builds static output into gitignored ./dist
```

Deployment runs via `.github/workflows/deploy-pages.yml` on every push to `main`, on a daily **00:00 Sri Lanka Standard Time** (`18:30 UTC`) schedule, and via manual `workflow_dispatch`. It builds `./dist` (including `CNAME` for `teqniqks.com`) with a fresh 4-month GitHub GraphQL contribution snapshot across all 6 members and deploys directly with `actions/deploy-pages`.

Configure repository secret `CALENDAR_READ_TOKEN` (a PAT with `read:user` scope) in **Settings -> Secrets and variables -> Actions** so CI and Pages builds can query GitHub GraphQL `contributionsCollection` cleanly and fail fast if any member fetch fails.

### GitHub Pages Setup

1. In GitHub **Settings -> Pages -> Build and deployment**, set **Source** to **GitHub Actions**.
2. Merge changes via Pull Request into `main`; `.github/workflows/deploy-pages.yml` handles all builds and deployments without committing generated artifacts.

---

## 6. Commit & Formatting Standards

- **Pre-commit formatting:** `.githooks/pre-commit` blocks direct commits to `main`/`master` and runs `bun fmt --no-script --staged` to format and re-stage committed files automatically.
- **Commit messages:** Enforced locally by `.githooks/commit-msg` (`scripts/commitlint.ts`) and in CI by `.github/workflows/commit-rules.yml`. Allowed types are `feat`, `fix`, and `housekeep` with a **mandatory scope**: `<type>(<scope>): <description>`. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.
