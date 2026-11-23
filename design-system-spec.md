# Design System Spec — Hackathon Launchpad (`v0.1`)

**Owner:** @aphrodite · **Status:** v0.1 shipped · **Date:** 2026-11-23
**Companion files:** `DESIGN.md` (machine-lintable visual identity) · `design-tokens.json` (W3C DTCG source of truth)

---

## 1. Why this system exists

Launchpad's judge-facing surface is the **Evidence Cockpit**: a table of claims, each with a machine
status. A judge must answer one question in under three seconds — *can I trust this?*

That single question drives every decision below. The system is therefore **evidence-first**:
the status palette is reserved, the action color is singular, and color never carries meaning alone.

### Non-goals (explicit)

- Not a marketing-site design system. The demo page template is the product surface; it must survive a
  judge on a projector in a bright room, not just a retina display.
- Not a component library for arbitrary products. Ten components, done properly, beat sixty, done loosely.
- Not theme-configurable beyond dark/light. No runtime theme builder, no user-chosen accent.

---

## 2. Token schema

### 2.1 Three tiers, strict direction of reference

```
primitive  →  semantic  →  component
(raw values)  (role aliases)  (per-component bindings)
```

**Rules (enforced in review):**

1. A `component` token may reference a `semantic` token. It may **never** reference a `primitive`.
2. A `semantic` token may reference a `primitive`. It may **never** reference a `component`.
3. A `primitive` may reference **nothing**. It is a literal.
4. No raw hex appears in a component token, a component CSS file, or a component `.tsx`.

This is what makes the set portable: the same `design-tokens.json` compiles to CSS custom properties
(Tailwind v4 `@theme`), to Style Dictionary output, and to a Figma Tokens Studio import — with one
edit point.

### 2.2 Naming grammar

```
<category>-<role>[-<variant>][-<state>]
```

| Segment | Allowed values |
|---|---|
| category | `color`, `space`, `radius`, `font`, `fontSize`, `fontWeight`, `lineHeight`, `duration`, `easing`, `shadow`, `focus` |
| role | the *purpose*, never the appearance — `accent`, `text-primary`, `surface-raised`, `status-pass` |
| variant | `primary`, `secondary`, `ghost`, `danger`, `pass`, `manual`, `fail`, `stale`, `expired`, `notChecked` |
| state | `hover`, `active`, `focus`, `disabled`, `loading` |

**Never** encode a raw color in a name. `--color-blue-500` is forbidden; `--color-accent` is correct.
The moment a name says "blue", the palette can no longer change without renaming every consumer.

### 2.3 Token groups shipped in v0.1

| Group | Count | Notes |
|---|---|---|
| `primitive.color` | 27 | ink (7), paper (9), lime (5), status (10) |
| `primitive.space` | 10 | 4px base grid: 4→96 |
| `primitive.radius` | 5 | xs 4 · sm 6 · md 10 · lg 14 · pill 999 |
| `primitive.font` | 2 | sans + mono, system-stack-first (zero webfont request) |
| `primitive.fontSize` | 8 | 12 → 48px |
| `primitive.fontWeight` | 4 | 400 / 500 / 600 / 700 |
| `primitive.lineHeight` | 3 | tight 1.2 · snug 1.35 · normal 1.55 |
| `primitive.duration` | 3 | fast 120 · base 180 · slow 280 |
| `primitive.easing` | 2 | standard `cubic-bezier(.2,0,0,1)` · exit `cubic-bezier(.4,0,1,1)` |
| `primitive.shadow` | 3 | floating layers only |
| `semantic.color` | 11 roles × dark/light | canvas, surface, surfaceRaised, border, borderStrong, text×3, accent, accentSubtle, focusRing, status×5 |
| `semantic.space` | 7 | none · xs · sm · md · lg · xl · 2xl |
| `semantic.radius` | 4 | sm · md · lg · pill |
| `semantic.motion` | 5 | fast · base · slow · easing · pressScale |
| `semantic.focus` | 2 | ringWidth 2px · ringOffset 2px |
| `component.*` | 7 groups | button · statusBadge · surface · codeBlock · callout · meter · input |

### 2.4 Semantic color — the canonical table

Every pair below was computed, not eyeballed. Ratios are against its own surface.

| Role | Dark | Ratio | Light | Ratio |
|---|---|---|---|---|
| `canvas` | `#0A0E14` | — | `#FFFFFF` | — |
| `surface` | `#121821` | — | `#F6F8FA` | — |
| `surfaceRaised` | `#1A2330` | — | `#FFFFFF` | — |
| `border` (decorative) | `#27313F` | 1.36 | `#D9E0E8` | 1.33 |
| `borderStrong` (structural) | `#7C8CA1` | 5.20 | `#64748B` | 4.76 |
| `text.primary` | `#E9EEF5` | 16.59 | `#0B111A` | 18.93 |
| `text.secondary` | `#A9B6C6` | 9.39 | `#48566A` | 7.46 |
| `text.muted` | `#7C8CA1` | 5.64 | `#64748B` | 4.76 |
| `accent` | `#A3E635` | 12.83 | `#4D7C0F` | 4.99 |
| `text.onAccent` | `#0A0E14` | 12.83 | `#FFFFFF` | 4.99 |
| `focusRing` | `#A3E635` | 12.83 | `#0B111A` | 18.93 |
| `status.pass` | `#34D399` | 9.27 | `#15803D` | 4.71 |
| `status.manual` | `#7DD3FC` | 10.69 | `#0369A1` | 5.57 |
| `status.fail` | `#F87171` | 6.44 | `#B91C1C` | 6.08 |
| `status.stale` | `#FBBF24` | 10.68 | `#B45309` | 4.72 |
| `status.expired` | `#94A3B8` | 6.95 | `#64748B` | 4.47 |

**Every text role clears WCAG AA 4.5:1.** Every status hue clears 3:1 as a non-text graphic on its
surface. Borders are intentionally low-contrast (decorative) — but `borderStrong` is the *only* border
allowed on anything a user must perceive structurally (input fields, table rules), and it clears 4.5:1.

**Accent is not a status.** Lime never appears in a status badge. A judge who sees lime knows it means
"actionable", not "passed". Keeping those two vocabularies disjoint is the core anti-confusion rule.

### 2.5 Light mode is a re-mapping, not an inversion

Light mode is not an algorithmic flip. Every semantic role has an independently chosen light value.
`accent` moves from `#A3E635` (lime) to `#4D7C0F` (deep lime) because `#A3E635` on white is 1.7:1 and
would fail outright. The dark-mode lime stays the *hue*; only the lightness changes. Any future theme
must be authored the same way — a role table, verified by contrast math.

---

## 3. Component inventory — the ten

Every component ships with: anatomy, a fixed state matrix, an accessibility contract, and its token map.
`docs/design-system/components/` holds the per-component spec files; this section is the contract.

### 3.1 Button

**Variants:** `primary` · `secondary` · `ghost` · `danger`
**States:** rest · hover · active · focus-visible · disabled · loading

| | primary | secondary | ghost | danger |
|---|---|---|---|---|
| background | `accent` | `surfaceRaised` | transparent | `status.fail` |
| text | `text.onAccent` | `text.primary` | `text.secondary` | `text.onAccent` |
| border | none | `borderStrong` 1px | none | none |
| radius | `radius.md` | `radius.md` | `radius.md` | `radius.md` |
| min-height | 40px | 40px | 40px | 40px |
| hover | `#84CC16` | `surface` | `surface` | `#DC2626` |
| active | scale 0.96 | scale 0.96 | scale 0.96 | scale 0.96 |

**Rules:** `primary` is the single high-emphasis action per view — never two on screen at once.
`danger` is reserved for destructive confirmation. `ghost` is for tertiary actions inside a toolbar.
**A11y:** real `<button type="button">`; `<a>` for navigation, never a clickable `<div>`. Icon-only
buttons carry `aria-label`. Focus ring = 2px `focusRing` + 2px offset. Loading state sets
`aria-busy="true"` and keeps the label width stable (no layout shift). Disabled uses
`aria-disabled` + `disabled` on the native element.

### 3.2 StatusBadge

**Variants:** `pass` · `manual` · `fail` · `stale` · `expired` · `notChecked`

Each badge = **icon glyph + text label + tinted pill**. The text label is never `aria-hidden`.
The icon glyph is decorative (`aria-hidden="true"`) because the label already carries the meaning.

**Rules:** a badge is 12px uppercase-tracked text on a `surfaceRaised` pill with a 1px border in its
status hue. **Never** use a badge as a clickable control — in v0.1 the Evidence Cockpit's badge is
presentational; the row's *Details* button is the affordance.
**A11y:** color is never the sole indicator. In greyscale, the icon glyph and the word still distinguish
all six states. In `--no-color` CLI output, the word alone is sufficient.

### 3.3 Surface / Card

Background `surfaceRaised`, 1px `border`, radius `radius.lg`, padding `space.md`.
**Rule:** no shadow on a static card. Shadows are reserved for genuinely floating layers (modal, tooltip).
Cards do not lift on hover; only *interactive* cards (stack items) get a border-color change.

### 3.4 CodeBlock

Mono, `surface` background, `radius.sm`, 12px padding, optional copy button.
**Rule:** mono is 14px, locked. It renders SHAs, hashes, commands, and manifest paths — the machine truth
of the product.
**A11y:** the copy button announces success via `role="status"` (`Copied`) — never a toast-only signal.
The block is `tabindex="0"` with `role="region"` and an `aria-label` so keyboard users can scroll it.

### 3.5 Callout

**Variants:** `info` · `success` · `warning` · `danger`
Each = tinted `surfaceRaised` + 1px border in the variant hue + icon + **a heading**, not just a color.
The stale callout is the only variant permitted to tint a whole region.
**A11y:** the warning variant uses `role="alert"` when it appears asynchronously; static callouts use
`role="note"`.

### 3.6 Meter (readiness bar)

Track = `border` color, fill = `accent`, 8px, pill radius.
**Rule:** the meter is **never the only representation of a percentage.** A visible numeric label
(`12 / 18 verified`) sits beside it.
**A11y:** `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and
`aria-valuetext` (e.g. `"12 of 18 checks verified"`).

### 3.7 Field

Label (always visible, never a placeholder-only label) + input + optional help text + optional error.
**A11y:** `<label for>`; help text wired via `aria-describedby`; error sets `aria-invalid="true"` and
`role="alert"` on the message; **input value is preserved on failure**; error text names the fix
("Enter a repository name — letters, numbers, and dashes only"), not just the failure.

### 3.8 Tabs (Readiness / Criteria Map / Judge View)

`role="tablist"` / `role="tab"` / `role="tabpanel"`.
**A11y:** roving `tabindex` — only the active tab is in the tab order; Arrow keys move between tabs;
Home/End jump to first/last; each tab has `aria-controls` pointing at its panel, and each panel has
`aria-labelledby` pointing back. The active tab carries a visible non-color cue (2px `accent` underline
**plus** weight change).

### 3.9 Modal (evidence detail sheet)

`role="dialog"`, `aria-modal="true"`, `aria-labelledby` → the heading.
**A11y:** focus moves to the dialog on open; Tab is **trapped** inside; **Escape closes**; on close,
focus **returns to the triggering button** (this is the single most-missed requirement in modals).
Backdrop click closes. Body scroll is locked while open.

### 3.10 Table (criteria)

`<caption>` (visually hidden if needed, always present), `<th scope="col">`, `<th scope="row">` for the
criterion name.
**Rule:** narrow viewports (<720px) switch to a stacked-card layout that **preserves the same column
order** — criterion, claim, status, type — so the reading order never changes between desktop and mobile.
**A11y:** sortable headers use `aria-sort`; the table has a `role="region"` wrapper with an accessible
name so it is reachable by landmark navigation.

---

## 4. Motion contract

| Token | Value | Used for |
|---|---|---|
| `duration.fast` | 120ms | hover, focus, press feedback |
| `duration.base` | 180ms | disclosure, tab switch, toast |
| `duration.slow` | 280ms | modal enter/exit |
| `easing.standard` | `cubic-bezier(.2,0,0,1)` | everything entering |
| `easing.exit` | `cubic-bezier(.4,0,1,1)` | everything leaving |
| `pressScale` | 0.96 | button/press feedback only |

**Rules:** animation must *clarify a state change* — never atmosphere. No scroll-triggered reveals, no
parallax, no animated gradients, no looping background motion. **All durations collapse to 0.01ms under
`prefers-reduced-motion: reduce`** (already implemented in `templates/demo-page/src/styles/tokens.css`).
Transitions animate `opacity`, `transform`, `background-color`, `border-color`, and `box-shadow` only —
never `width`, `height`, `top`, or `left`.

---

## 5. Anti-slop checklist (self-audit gate)

Before a UI change is merged, @aphrodite runs this list. Any **yes** is a defect.

| Check | Rule |
|---|---|
| Gradient on text | **No.** The old `.project-title` gradient (blue→purple) is removed. Hierarchy comes from weight + spacing. |
| Purple/blue default palette | **No.** Lime + ink only. |
| Glass morphism | **No.** |
| Shadow on a static card | **No.** Shadows = floating layers only. |
| Scroll-triggered animation | **No.** |
| Rounded corner on a full-bleed region | **No.** Pills are for badges/meters only. |
| Color as the sole status signal | **No.** Icon + word, always. |
| Raw hex inside a component | **No.** Semantic token only. |
| Emoji as the only status indicator | **No.** (Emoji as *decorative* iconography is acceptable.) |
| Inaccessible focus state | **No.** Visible 2px ring on every interactive element. |
| `div`/`span` with a click handler | **No.** Use `<button>` / `<a>`. |

---

## 6. Delivery plan & acceptance

### v0.1 (shipped)

- [x] `design-tokens.json` — DTCG, three tiers, strict reference direction
- [x] `DESIGN.md` — lintable via `npx @google/design.md designmd lint` → **0 errors, 0 warnings**
- [x] This spec — token schema, contrast math, ten-component contract, motion contract
- [x] Exports verified: `css-tailwind` (Tailwind v4 `@theme`) and `dtcg` (W3C JSON) both generate cleanly

### v0.2 (next, 3 days)

- [ ] Compile `design-tokens.json` → `templates/demo-page/src/styles/tokens.css` via Style Dictionary
      (single source; removes the hand-maintained duplicate)
- [ ] Migrate `globals.css` to semantic token names, deleting the gradient text and the card hover-shadow
- [ ] Component CSS files under `templates/demo-page/src/components/`
- [ ] Figma Tokens Studio import test (round-trip against `design-tokens.json`)

### Acceptance criteria (Definition of Done)

| # | Criterion | Verification |
|---|---|---|
| 1 | `DESIGN.md` lints clean | `designmd lint DESIGN.md` → 0 errors, 0 warnings |
| 2 | All text roles ≥ 4.5:1, all status hues ≥ 3:1 | contrast table in §2.4, recomputed per change |
| 3 | Every token referenced by ≥1 component | lint `orphaned-tokens` = 0 |
| 4 | Ten components documented with states + a11y contract | this document, §3 |
| 5 | Tokens are framework-agnostic | same JSON → Tailwind v4 CSS + DTCG JSON, both verified |
| 6 | No raw hex in any component | grep over `templates/demo-page/src/components/` |
| 7 | Focus visible on every interactive element | keyboard walkthrough + Playwright/axe pass |
| 8 | Reduced motion respected | `prefers-reduced-motion` collapses all durations |

### Rollback

`DESIGN.md` and `design-tokens.json` are additive files — deleting them restores the prior state with
zero impact on runtime. The v0.2 CSS migration is the only step that touches shipped code, and it lands
as a single revertible commit.

---

*@aphrodite — design-system v0.1. Next: the CSS compilation + component files. Reviewers: @zeus (token
integrity + no raw hex in security-sensitive surfaces), @heimdall (contrast gate + visual regression
baseline), @ares (a11y precedent citations).*
