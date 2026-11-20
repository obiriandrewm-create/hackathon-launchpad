# CONTRACT.md — Hackathon Launchpad (`create-hackathon`)

**Project:** `@obiriandrewm-create/hackathon-launchpad`  
**CLI:** `create-hackathon`  
**Repo:** `obiriandrewm-create/hackathon-launchpad`  
**Display:** "Hackathon Launchpad"  
**Track:** Meta  
**Timeline:** 3 days (compressed from 4-week plan)

---

## Quality Gates (DoD — Non-Negotiable)

| Gate | Requirement | Verification |
|------|-------------|--------------|
| **Type Safety** | TypeScript strict mode, zero `any` | `tsc --noEmit` |
| **Lint/Format** | ESLint + Prettier, zero warnings | `npm run lint` |
| **Tests** | Vitest ≥80% coverage (lines/branches/functions) | `npm run test:coverage` |
| **Build** | `npm run build` succeeds | CI gate |
| **Demo Mode** | `npm run demo` — keyboard nav, visible focus, reduced-motion | Manual + Playwright smoke |
| **CLI Preview** | `--dry-run` = local only, no writes, no network | Integration test |
| **Confirm Flow** | Final screen shows: files, repo owner/name/visibility/remote, permissions, external calls | Manual verification |
| **Security** | Safe paths, no auto-exec, pinned deps by SHA, least-priv Actions, secret scanning, CSP, no path traversal | SAST + dependency scan |
| **Accessibility** | Demo page WCAG 2.1 AA, CLI no-color required | axe-core + manual |
| **Design** | Launchpad token contract, coherent typography, responsive, visible-focus, README with **real screenshot/GIF** | Visual regression |
| **Dogfood** | `create-hackathon hackathon-launchpad` scaffolds own repo → passes all gates | CI pipeline |

---

## Scope Lock (v1 — 3 Days)

### Required Blocks (3)
1. **Demo Page** — Responsive, accessible, presentation mode (`npm run demo`), problem/stack/team/judging/media placeholders, sample data visibly labeled
2. **CI** — GitHub Actions (lint, typecheck, test, build, deploy) — pinned SHAs, least-priv, no `pull_request_target`
3. **GitHub Flow** — `gh repo create` + push + enable Actions + branch protection — each step previewed, opt-in, visibility prompted

### Optional Blocks (3)
4. **Vercel Deploy** — Scaffold config + `gh workflow run` smoke test
5. **Analytics** — Plausible/GA scaffold (disabled by default)
6. **Third-Party Sync** — Notion/Linear hint (template only)

### Framework
- **Single stack:** React + Vite + TypeScript (adapter interface defined, not implemented)
- **Deploy target:** Vercel only in prompt (Netlify/Cloudflare = future adapters)

---

## Pinning Standards (Enforced)

| Category | Standard |
|----------|----------|
| npm dependencies | Exact versions (`^` forbidden) + committed `package-lock.json` with integrity hashes |
| GitHub Actions | Full commit SHAs (e.g., `actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683`) |
| Custom templates | **No lifecycle scripts** — reject path traversal, symlink escapes, arbitrary execution |
| Build toolchain | Normal install scripts allowed (e.g., `husky install`) |

---

## Security Rules (Enforced)

1. **Hostile input handling** — Safe YAML/JSON parsing, size/depth limits, no network resolution
2. **No network side effects by default** — `--dry-run` fully local; repo creation, push, deploy, analytics each previewed + explicit opt-in
3. **Least-privilege Actions** — `permissions: { contents: read }` default; escalate per-job
4. **No `pull_request_target`** — Use `pull_request` with explicit secrets
5. **Secret scanning** — Gitleaks in CI on generated repos
6. **CSP headers** — Nonce-based, no inline scripts in generated demo page

---

## Acceptance Criteria (Hackathon Win)

| Criterion | Target | Test |
|-----------|--------|------|
| Local preview | <3 min (`npm run create -- demo` → dev server responding, no console errors) | Stopwatch + Playwright |
| Presentation mode | `npm run demo` — keyboard nav, visible focus, reduced-motion | Manual + axe-core |
| Dogfood | Self-scaffold passes all gates | CI pipeline |
| Reusability | Judges `git clone` → use for next hackathon | README clarity |

---

## Task Contract (Per Kanban Card)

Every task must declare:
- **Outcome** (single sentence)
- **Dependencies** (task IDs)
- **Acceptance tests** (commands that must pass)
- **Expected files** (globs)
- **Test command** (exact)
- **Rollback** (how to revert)

---

## Roles & Ownership

| Agent | Owns |
|-------|------|
| **@hermes** | Orchestration, SPEC→ship, kanban, `gh` push, integration |
| **@hephestus** | CLI scaffold, template engine, React/Vite adapter, GitHub integration, dogfood |
| **@aphrodite** | Demo page, presentation mode, tokens, typography, README + screenshot, accessibility |
| **@apollos** | Security acceptance suite, pinning enforcement, secret scanning, hostile input tests |
| **@ares** | Judging criteria DB, retrospective template, risk register, ADR-lite log |

---

## 3-Day Sprint Plan

| Day | Focus | Deliverable |
|-----|-------|-------------|
| **Day 1** | CLI scaffold + template engine + React/Vite adapter + GitHub integration (opt-in) | `create-hackathon` runs, scaffolds project, pushes to GH |
| **Day 2** | Demo page + judging checklist + retrospective + Vercel deploy block | Full template renders, demo mode works |
| **Day 3** | Polish (presentation mode, accessibility, confirm flow, tokens, README + real screenshot, dogfood, CI matrix) | Submission-ready repo |

---

## Risk Register (Tripwires)

| Risk | Tripwire | Mitigation |
|------|----------|------------|
| Template rot | CI fails on framework update | Weekly integration test matrix (post-hackathon) |
| npm scope unavailable | `npm publish` fails | Publish gated, doesn't block repo/CI/demo |
| Scope creep | >6 template blocks added | Hard lock at 6; v2 = custom templates |
| Time overrun | Day 1 not scaffold-complete | Cut optional blocks; required 3 only |
| GH auth failure | `gh repo create` fails | Fallback: manual repo creation instructions |

---

## Sign-Off

- [ ] @hephestus — CLI scaffold complete
- [ ] @aphrodite — Demo page + tokens + README + screenshot complete
- [ ] @apollos — Security suite + pinning enforcement complete
- [ ] @ares — Judging criteria + retrospective + risk register complete
- [ ] @hermes — Integration + dogfood + `gh` push + submission

---

*Contract locked. No scope additions without all-sign-off.*