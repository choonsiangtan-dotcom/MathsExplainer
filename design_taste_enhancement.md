# Design Taste Frontend Enhancement Plan — Skyline Lab (Chapter 5: Trigonometric Ratios)

Reviewed against **`design-taste-frontend`** (`tasteskill 2.5.1`) using `copy-lint.mjs` and manual inspection of `index.html` and `styles.css`. No code or content changes have been applied.

> **Note on verification scope:** `copy-lint.mjs` ran cleanly against `index.html`. `consistency.mjs` timed out in headless Chrome after 60s and was cancelled, so layout, motion, and accessibility findings below are based on direct inspection of `index.html` and `styles.css` against the skill's Section 5 & Section 6 checklists.

---

## What's Working Well

- **Hero & First Screen:** Single-screen hero with a clear `<h1>`, concrete real-world hook, interactive SVG theodolite lab, and two clear CTAs (`index.html` lines 94–135).
- **Subject-Led Visuals:** Every section centers on interactive SVG math diagrams, live calculators, or video explainers rather than decorative stock imagery or empty placeholders.
- **Container Discipline:** `.container` (`max-width: 1160px; padding: 0 20px`) maintains consistent left and right edges across sections (`styles.css` lines 387–391).

---

## Enhancement Checklist

### 1. Copy & Linter Findings (`copy-lint.mjs` + `copy.md`)
- **FAIL (`copy-slop-word`):** `"unlock"` in `"Mastery Goal Score 6/8 or higher to unlock the Celebration Confetti!"`
  - *Recommended fix:* Replace `"unlock"` with concrete wording (e.g., `"Score 6/8 or higher to trigger the Celebration Confetti."`).
- **WARN (`copy-exclaim`):** 14 lines contain exclamation marks (e.g., Al-Battani accordion, Hypotenuse rule, acute angle note, spire example). `copy.md` prefers ending on full stops.
- **WARN (`copy-two-fragment`):** 2 two-fragment headings (`Word Bank / Istilah Matematik (KSSM p. 107)`, `Constant Ratio Conjecture (p. 111)`) vs. a budget of 1.
- **WARN (`copy-stat-strip`):** 6 numeric table/metric runs flagged as stat strips.
- **Compact button labels:** `#btn-close-wb` (`index.html` line 65) uses `"✕"` without an `aria-label`. Add `aria-label="Close Word Bank"`.

### 2. Motion & Reduced-Motion (`SKILL.md` Sections 5 & 6)
- **Scroll-triggered `.reveal` fade-ins:** Major sections (`#ch1`–`#ch6`, `#quiz-1`, `#quiz-2`, `#summary`) use `.reveal` (`opacity: 0; transform: translateY(18px)` in `styles.css` lines 1380–1388). `design-taste-frontend` Section 6 ("Never") bans fade-ins on every section on scroll.
- **Missing `@media (prefers-reduced-motion: reduce)`:** No reduced-motion rule exists in `styles.css` to keep `.reveal` visible and disable `.animated-beam`, `popIn`, `pulseRing`, and `shake`.
- **Looping animation without pause:** `.animated-beam` on `#river-qr` (`index.html` line 177, `styles.css` lines 1414–1417) loops indefinitely (`1.1s linear infinite`) with no pause control.

### 3. Keyboard, Head & Mobile (`SKILL.md` Section 5)
- **Head & meta tags:** `index.html` (lines 1–11) omits `<meta name="description">`, Open Graph (`og:*`), `<link rel="icon">`, and `theme-color`.
- **Skip link:** No skip-to-content link before `<header class="site-header">` (`index.html` line 18), forcing keyboard users to tab through all nav pills before reaching `<main>`.
- **Heading hierarchy:** `#wordbank-drawer` uses `<h4>` (`index.html` line 64) before `<h1>` in `<main>`, skipping `h2`/`h3` levels.
- **Mobile navigation (`<= 900px`):** `.nav-pills` is hidden with `display: none` (`styles.css` lines 1433–1435) with no mobile menu toggle or fallback navigation.
- **Tap targets & focus rings:** Compact controls (`.btn-sm` `6px 12px` in `styles.css` lines 580–584, `.icon-btn` `6px 12px` in `styles.css` lines 285–300) fall below the 44px mobile tap-size target, and buttons/range sliders lack a unified `:focus-visible` ring.

### 4. Palette & Button System (`SKILL.md` Section 6 — "Never")
- **Violet/lavender usage:** `design-taste-frontend` forbids violet/lavender in a page's own accent, ground, or gradient (`--violet: #7c3aed`, `.btn-violet`, `.wb-head` gradient `#1e293b -> #312e81`, `.nav-pill.quiz-pill.active`, `.bm-tag` in `styles.css`).
  - *Note:* `AGENTS.md` explicitly requires `--violet: #7C3AED` as the workspace accent, so this is an intentional project-rule tradeoff rather than an accidental miss.
- **Button variants:** `styles.css` (lines 559–578) defines three button fills (`.btn-primary`, `.btn-secondary`, `.btn-violet`) plus `.icon-btn` pills, whereas `design-taste-frontend` expects a single primary/secondary button pair.
