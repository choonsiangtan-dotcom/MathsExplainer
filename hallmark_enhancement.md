# Hallmark Enhancement Plan — Skyline Lab (Chapter 5: Trigonometric Ratios)

Audited against **Hallmark** (`v2.0.0`) using `sloplint.mjs` and `theme.mjs deal --genre editorial` on `index.html` and `styles.css`. No code or style changes have been applied from this plan yet.

---

## 1. Hallmark Audit Summary (`sloplint.mjs`)

`node .agents/skills/hallmark/scripts/sloplint.mjs index.html` reported **127 FAIL, 116 REFLEX, 28 WARN**:

### Key `FAIL` Items (Floor Violations)
- **Tokenization (`48`):** Literal hex/rgba colors appear outside `:root` in `styles.css` (e.g., `#fff`, `#b45309`, `#1d4ed8`, `#0f766e`, `#1e293b`, `#0f172a`) and inline at `index.html` line 1047 (`#fbbf24`).
- **Pure `#fff` (`7a`):** 18 occurrences of literal `#fff` instead of a paper-tinted token.
- **Transitions & Overflow (`10a`, `34`):**
  - `transition: all` on `.icon-btn`, `.tab-btn`, `.quiz-dot`, and `.quiz-opt`.
  - `width` transitions on `.progress-fill` and `.gauge-bar`.
  - `overflow-x: hidden` on `body` (`styles.css` line 72) instead of `overflow-x: clip` on both `html` and `body`, and `calc(100vw - 32px)` on `.wordbank-drawer`.
- **Emoji & Typography (`30a`, `19`, `63`, `67`):**
  - Emoji used as UI icons in buttons and headings (`🔊`, `📖`, `🧭`, `🎬`, `📊`, `🗺️`, `✅`).
  - Em-dash `—` in `<title>` (`index.html` line 6).
  - Middle-dot meta strings in the concept map (`index.html` lines 1212, 1222).
  - Small-caps/uppercase labels at 12–13px (`RATIOS LOCKED`, `DEG MODE`, `0:17 SOH-CAH-TOA`).
- **Canvas Accessibility (`33`):** `<canvas>` at `index.html` line 1158 lacks `aria-hidden` or `aria-label`.
- **Hallmark Stamp (`20`):** Line 1 of `styles.css` has no Hallmark stamp comment.

### Key `WARN` & `REFLEX` Items
- **Contrast (`40`):** Soft pills and active states below `4.5:1` (`.pill-opp` 3.22:1, `.pill-adj` 2.89:1, `.pill-vio` / `.bm-tag` / `.standard-pill` 3.59:1, `.mood-btn.selected-review` 2.15:1).
- **Spacing & Surfaces (`24b`, `3`, `29`, `F24`):** Off-4px padding/gaps, `border-left` accent stripes on `.callout` / `.step-card`, `backdrop-filter` glass header on `.site-header`, and border + wide-shadow combo on `.wordbank-drawer`.
- **Copy & Hero (`58`, `F4`, `F3`):** 1,591 visible words across the full chapter (vs. 450 landing-page ceiling), 40-word hero paragraph, two filled hero buttons side by side, and missing `text-wrap: balance` on display heads.

---

## 2. Proposed Hallmark Design Style Feed

Running `theme.mjs deal --genre editorial` produced three directions:
1. **Newsprint (`newsprint`)** — Pale newsprint stock, warm black ink, `Zilla Slab` + `Spectral`, hairline column rules, dried-brick signal.
2. **Manifesto (`manifesto`)** — Dark near-black ground, condensed `Anton` poster caps, `Public Sans`, fighting-red accent.
3. **Ink (`ink: paper`)** — White paper (`oklch(99.5% 0.003 100)`), hueless black ink (`oklch(16% 0 0)`), `Epilogue` 700/400 + `IBM Plex Mono` for tabular/math figures, 1px hairline rules, flat `--color-paper-2` wells (shadows reserved for floating modals/drawers), and **one chromatic teal accent (`oklch(50% 0.095 188)`)**.

### Recommended Direction: **Hallmark `Ink` (`ink: paper`)**

```css
/* Proposed Ink Token Alignment (preserving semantic math colors) */
:root {
  --color-paper: oklch(99.5% 0.003 100);
  --color-paper-2: oklch(97% 0.004 100);
  --color-paper-3: oklch(94% 0.006 100);
  --color-ink: oklch(16% 0 0);
  --color-ink-2: oklch(28% 0 0);
  --color-muted: oklch(44% 0 0);
  --color-rule: oklch(89% 0.004 100);
  --color-rule-2: oklch(93.5% 0.003 100);
  --color-accent: oklch(50% 0.095 188);
  --color-accent-ink: oklch(99.5% 0.003 100);
  --color-accent-soft: oklch(93% 0.05 190);
  --color-accent-soft-ink: oklch(27% 0.045 190);
  --color-focus: oklch(50% 0.095 188);
  --font-display: "Epilogue", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-body: var(--font-display);
  --font-outlier: "IBM Plex Mono", "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 12px;
  --radius-pill: 999px;
  --rule-hair: 1px;
  --shadow-card: 0 20px 40px oklch(20% 0 0 / 0.16);
}
```

### Why `Ink` Fits Skyline Lab
- **Teal-first UI + reserved math palette:** Uses chromatic teal (`oklch(50% 0.095 188)` / `#0d9488`) for active UI controls and state pills while keeping `--opp`, `--adj`, `--hyp`, and `--ang` strictly for triangle geometry and formulas.
- **Flat paper over resting shadows:** Replaces card drop-shadows at rest with `--color-paper-2` wells and `1px` `--color-rule` hairlines, reserving `--shadow-card` for `#wordbank-drawer` and `.video-modal-dialog`.
- **Crisper math & table hierarchy:** Pairs `Epilogue` (display/body) with `IBM Plex Mono` (equations, ratios, calculator, tables) and removes tracked-uppercase pill labels.
- **Incremental Floor fixes:**
  1. Lift all literal colors into `:root` tokens and replace `#fff` with `--color-paper` / `--color-accent-ink`.
  2. Switch `overflow-x: hidden` on `body` to `overflow-x: clip` on `html, body`.
  3. Replace `transition: all` and `width` transitions with explicit `transform` / `opacity` / `background-color` / `border-color` transitions.
  4. Replace UI emoji icons with crisp inline SVGs, add `aria-label` to the 3D `<canvas>`, and raise `.pill-*` text contrast to `>= 4.5:1`.
