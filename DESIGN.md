---
version: alpha
name: Launchpad
description: Flight-deck calm for a 72-hour build. Near-black ink canvas, signal-lime action color, and status hues reserved exclusively for evidence truth.
colors:
  canvas: "#0A0E14"
  surface: "#121821"
  surface-raised: "#1A2330"
  border: "#27313F"
  border-strong: "#7C8CA1"
  primary: "#A3E635"
  secondary: "#A9B6C6"
  tertiary: "#FBBF24"
  neutral: "#F6F8FA"
  text-primary: "#E9EEF5"
  text-secondary: "#A9B6C6"
  text-muted: "#7C8CA1"
  on-accent: "#0A0E14"
  status-pass: "#34D399"
  status-manual: "#7DD3FC"
  status-fail: "#F87171"
  status-stale: "#FBBF24"
  status-expired: "#94A3B8"
typography:
  display:
    fontFamily: Inter
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  h1:
    fontFamily: Inter
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  h2:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  h3:
    fontFamily: Inter
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.35
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.55
  code:
    fontFamily: "JetBrains Mono"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.35
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  2xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    padding: 8px
    height: 40px
  button-primary-hover:
    backgroundColor: "#84CC16"
    textColor: "{colors.on-accent}"
  button-primary-active:
    backgroundColor: "#D9F99D"
    textColor: "{colors.on-accent}"
  button-primary-disabled:
    backgroundColor: "{colors.border}"
    textColor: "{colors.text-secondary}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: 40px
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
  button-ghost:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    height: 40px
  button-ghost-hover:
    textColor: "{colors.text-primary}"
  button-danger:
    backgroundColor: "{colors.status-fail}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    height: 40px
  page-canvas:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
  page-canvas-light:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.canvas}"
  surface-card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
  divider-line:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-line-strong:
    backgroundColor: "{colors.border-strong}"
    height: 1px
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.sm}"
    typography: "{typography.code}"
    padding: 12px
  status-badge-pass:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-pass}"
    rounded: "{rounded.pill}"
    padding: 4px
  status-badge-manual:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-manual}"
    rounded: "{rounded.pill}"
    padding: 4px
  status-badge-fail:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-fail}"
    rounded: "{rounded.pill}"
    padding: 4px
  status-badge-stale:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-stale}"
    rounded: "{rounded.pill}"
    padding: 4px
  status-badge-expired:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-expired}"
    rounded: "{rounded.pill}"
    padding: 4px
  status-badge-not-checked:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.pill}"
    padding: 4px
  metadata-caption:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-muted}"
    typography: "{typography.caption}"
  callout-warning:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-stale}"
    rounded: "{rounded.lg}"
    padding: 16px
  callout-danger:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-fail}"
    rounded: "{rounded.lg}"
    padding: 16px
  callout-info:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.status-manual}"
    rounded: "{rounded.lg}"
    padding: 16px
  meter-track:
    backgroundColor: "{colors.border}"
    rounded: "{rounded.pill}"
    height: 8px
  meter-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    height: 8px
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: 40px
  input-field-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: 40px

---

# Overview

Launchpad's visual language is a **flight deck at night**: near-black ink surfaces, one signal-lime
action color, and a strictly reserved status palette that is never used for decoration.

The product is a 72-hour scaffolder where the hero moment is **trust** — a judge scanning an Evidence
Cockpit must know, in one glance, what is *machine-verified*, what is *stale*, and what is *failed*.
Therefore the system is built around a single rule: **status color is evidence, not decoration.**

Three principles carry the whole system:

1. **One action color.** Lime is the only hue that means "do this". If something is lime, it is clickable.
2. **Color is never the sole carrier of meaning.** Every status ships an icon glyph *and* a text label,
   so the six evidence states survive greyscale printing, color-blind vision, and the CLI's `--no-color` mode.
3. **The instrument reads before the decoration does.** Dense mono type for hashes, SHAs, and commands;
   calm sans type for prose. Hierarchy comes from spacing and weight, not from gradients.

Anti-goals, explicitly: no glass morphism, no purple-to-blue gradients, no neon glow on non-interactive
surfaces, no animated background, no emoji as the sole status indicator.

# Colors

**Canvas and surfaces** — `#0A0E14` canvas, `#121821` surface, `#1A2330` raised surface.
Borders are `#27313F` (decorative) and `#7C8CA1` (structural — input fields, table rules, focusable edges
that must be perceivable at 3:1).

**Text** — `#E9EEF5` primary (16.6:1 on canvas), `#A9B6C6` secondary (9.4:1), `#7C8CA1` muted (5.6:1).
Every text role clears WCAG AA 4.5:1 against both canvas and surface.

**Accent** — `#A3E635` lime, used *only* for primary actions, focus rings, and the readiness meter fill.
On-accent text is `#0A0E14` (12.8:1). In light mode the accent shifts to `#4D7C0F` so the button still
clears 4.99:1 against white.

**Status** — the evidence six, reserved:

| Status | Dark | Light | Meaning |
|---|---|---|---|
| Passed | `#34D399` | `#15803D` | Machine verifier completed successfully |
| Manually verified | `#7DD3FC` | `#0369A1` | Named human check with attached evidence |
| Failed | `#F87171` | `#B91C1C` | Verification ran and found a problem |
| Stale | `#FBBF24` | `#B45309` | Commit, hash, tool, or result changed — rerun required |
| Expired | `#94A3B8` | `#64748B` | Revalidation window elapsed |
| Not checked | `#7C8CA1` | `#64748B` | No verification occurred |

Status hues never appear outside a status component. The one deliberate exception is the **stale callout**
(`#FBBF24`), which is allowed to tint a whole region because staleness is the state most likely to be
missed in a scan.

# Typography

Two families, both system-stack-first so no webfont request blocks first paint:
`ui-sans-serif, system-ui, "Segoe UI Variable", Inter, …` for prose and `ui-monospace, "Cascadia Code",
"JetBrains Mono", …` for machine truth (commit SHAs, artifact hashes, verification commands, manifest paths).

Scale is 12 / 14 / 16 / 18 / 22 / 28 / 36 / 48 px. Headings are tight (`1.2`, negative tracking down to
`-0.02em`); body is open (`1.55`) for scanability in dense tables. Mono is locked to 14px — a hash in 16px
mono is wider than a criterion name in 16px sans and breaks table alignment.

# Layout

4px base grid: `4, 8, 12, 16, 24, 32, 48, 64, 96`. Semantic spacing collapses to `none / xs / sm / md /
lg / xl / 2xl` so components never hard-code numbers.

Container max width 1200px with 24px gutters; the Evidence Cockpit tables use 1440px at `xl` and beyond,
because a criteria table that wraps its claim column is unreadable. Section rhythm is 64px desktop,
40px mobile. Touch targets are 40px minimum height on every interactive control.

# Elevation & Depth

Dark surfaces separate by **lightness and border, not shadow**. Shadows are reserved for genuinely
floating layers — the detail modal and the copy tooltip: `sm 0 1px 2px`, `md 0 4px 12px`,
`lg 0 16px 40px`. Any shadow on a static card is decoration and therefore a bug.

# Shapes

Radii: `sm 4px` (code, chips), `md 6px` (buttons, inputs), `lg 10px` (cards, callouts), `pill 999px`
(status badges, meters). Pills are reserved for status and compact counters — they signal "this is a
label, not a container."

# Components

Ten core components, each with a fixed state matrix (rest / hover / active / focus-visible / disabled /
loading where applicable) and a documented accessibility contract. Full inventory, anatomy, and token
mapping live in `design-system-spec.md`.

- **Button** — four variants (`primary`, `secondary`, `ghost`, `danger`). Primary is the only lime surface.
  Press scale `0.96` over 120ms.
- **StatusBadge** — the six evidence states, each with icon glyph + text label. Pill shape, 1px border in
  the status hue, tinted surface background.
- **Surface / Card** — raised surface, 1px border, no shadow.
- **CodeBlock** — mono, surface background, `sm` radius, optional copy-to-clipboard action with a
  `role="status"` confirmation.
- **Callout** — `info` / `success` / `warning` / `danger`, each pairing a hue with an icon and a heading.
- **Meter** — the readiness bar. Track is border color, fill is lime, plus a visible numeric label so the
  bar is never the only representation of a percentage.
- **Field** — labeled input with help text, error text wired via `aria-describedby`, `aria-invalid` on error.
- **Tabs** — Readiness / Criteria Map / Judge View. Roving `tabindex`, arrow-key navigation, `role="tablist"`.
- **Modal** — evidence detail sheet. Focus moves in on open, is trapped while open, and **returns to the
  trigger on close**. Escape closes. `aria-modal="true"`, labelled by its heading.
- **Table** — the criteria table, with `<caption>`, `<th scope="col">`, and a documented narrow-viewport
  fallback (stacked cards) that preserves the same column order.

# Do's and Don'ts

**Do** reserve status hues for evidence states; give every status an icon *and* a word; keep focus rings
visible at 2px lime with 2px offset; respect `prefers-reduced-motion` by collapsing durations to 0.01ms;
keep the mono family for machine truth and the sans family for prose.

**Don't** use lime for anything that isn't actionable; use red for a non-failed state; rely on color alone
to communicate status; hard-code hex values inside a component; animate on scroll for atmosphere; ship a
card with a shadow that isn't floating; add an emoji as the only signal; use `dangerouslySetInnerHTML`
for a claim string.

**Don't** ship a status badge whose label is hidden from assistive tech — the six statuses are the product.
