# Contributing to Teqniqks

Thank you for your interest in contributing to Teqniqks! We welcome open-source contributions from developers, technical writers, and designers.

---

## Code of Craft

1. **Zero Fluff:** Keep pull requests targeted and focused on single responsibilities.
2. **Performance First:** No dependencies added without written justification in the PR description.
3. **Flat Aesthetics:** Adhere strictly to the design tokens in `src/styles/tokens.css`. Never introduce arbitrary hex codes or gradients.
4. **Verifiable Truth:** Never submit fictional testimonials, synthetic stats, or AI placeholder tropes (no `//` or `●` markers).

---

## Active Projects

Explore our curated open-source repositories and good first issues on `/contributors` (`src/components/OpenForgeShowcase.astro`) and GitHub:

- **git-tulkun:** Procedural pixel-art Tulkun whale generated from GitHub contributions.
- **pregnantbattery:** Local browser dashboard for Android bug-report battery & thermal autopsies.
- **ByteSift:** Lightweight, offline file organizer using magic-byte inspection.
- **DirtyReadme:** Browser-only GitHub Profile README studio with drag-and-drop and templates.

---

## Getting Started

1. Fork and clone the repository.
2. Ensure [Bun](https://bun.sh/) `>=1.4.5` is installed, then install dependencies:
   ```bash
   bun install
   ```
3. Run the development server:
   ```bash
   bun run dev
   ```
4. Check formatting, type-checking, tests, and verify your build passes cleanly:
   ```bash
   bun fmt --no-script --check
   bun run check
   bun test scripts/commitlint.test.ts scripts/pr-check.test.ts scripts/sync-team-calendar.test.ts
   bun run build
   ```
5. Enable the repository commit hooks (configured automatically on `bun install` via `prepare`):
   ```bash
   git config core.hooksPath .githooks
   ```
6. Submit your PR with a clear description of the problem solved.

---

## Formatting & Pre-Commit Hook

All staged files are automatically formatted and re-staged on commit by `.githooks/pre-commit` (`scripts/pre-commit.ts`) using `bun fmt --no-script --staged`:

- JavaScript, TypeScript, CSS, JSON, YAML, and Markdown are formatted natively by `bun fmt` per `bunfig.toml`.
- `.astro` components are formatted via `.prettierrc` + `prettier-plugin-astro`.
- Generated build and calendar snapshot artifacts (`dist/` and `src/data/teamCalendar.generated.json`) are gitignored and excluded from formatting.
- If a file has both staged and unstaged changes and needs formatting, `bun fmt --staged` stops with exit code `2` — run `bun fmt` or stage the whole file and retry.

---

## Commit & Branch Ruleset

Direct commits to `main` are blocked locally by `.githooks/pre-commit` and on GitHub via Pull Request rules:

- **Branching:** Always create a branch (`git checkout -b feat/short-name`) and open a Pull Request into `main` using `.github/pull_request_template.md` (see `.github/rulesets/protect-main.json`).
- **PR Approvals:** Requires at least **1 approving review** from a reviewer other than the PR author/last pusher, stale review dismissal on new pushes, and all review threads resolved.
- **Merge Strategy & Branch Lifecycle:** Only **squash** and **rebase** merges are allowed (merge commits are disabled); branches must be up to date with `main` (via the GitHub `Update branch` button or rebase), and merged head branches are deleted automatically.
- **Required CI Checks:**
  - `Build & Verify Site` (`.github/workflows/ci-build.yml`): runs `bun fmt --no-script --check`, `bun run check` (`astro check`), script unit tests (`commitlint`, `pr-check`, `sync-team-calendar`), `bun run build` (`dist/index.html` + `dist/CNAME`), and Playwright E2E `@smoke` tests on PRs (full suite on `main`).
  - `Validate Conventional Commits` (`.github/workflows/commit-rules.yml`): validates every commit header in the PR/push via `scripts/commitlint.ts`, and on PRs (`opened`, `edited`, `synchronize`, `reopened`) also validates the PR title format and requires a meaningful PR description beyond template boilerplate via `scripts/pr-check.ts`.

All commits are validated locally by `.githooks/commit-msg` (`scripts/commitlint.ts`) and in CI by `.github/workflows/commit-rules.yml`:

- **Format:** `<type>(<scope>): <description>` (**scope is mandatory**)
- **Allowed types:** `feat`, `fix`, `housekeep`
- **Scope format:** `[A-Za-z0-9._/-]+`
- **Rules:**
  - Subject header must be 72 characters or fewer and must not end with a trailing period.
  - Separate subject header from body with a blank line.
  - Git-generated `Merge `, `Revert `, `fixup! `, and `squash! ` headers are permitted.
- **Examples:**
  - `feat(themes): add solarized dusk palette`
  - `fix(loader): resize spinner ring for brand alignment`
  - `housekeep(bun): migrate toolchain from npm to bun`
