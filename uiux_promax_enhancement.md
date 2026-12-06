# UI/UX Pro Max Enhancement Plan — Skyline Lab (Chapter 5: Trigonometric Ratios)

Baseline check: `node verify.js` passes (190 unique IDs in `index.html`, 2 matched `.video-modal` / `<video>` pairs, all JS syntax and DOM references valid).

---

## What's Working Well

- **Cohesive Visual System & Math Color-Coding:** Warm editorial background (`#fafaf7`), crisp card surfaces, and consistent semantic colors (`--opp`, `--adj`, `--hyp`, `--ang`, `--violet`) carried from CSS tokens into pills and inline math (`styles.css`).
- **Zero-Dependency Math & Offline Architecture:** Custom `.frac` and `.surd` CSS (`styles.css` lines 149–193) and classic `<script defer>` loading (`index.html` lines 1311–1315) keep `file:///` compatibility clean.
- **Helpful Learning Scaffolds:** Sticky header with scroll progress bar, scroll-spy pills, bilingual EN/BM word bank drawer + inline `.bm-tag` toggle, and `localStorage`-backed self-reflection checklist.

---

## Enhancement Checklist

### 1. Keyboard Focus Visibility (Accessibility)
- **Current issue:**
  - `input[type="range"]` sets `outline: none;` (`styles.css` line 721) with no `:focus-visible` replacement.
  - Only `.num-input:focus` defines a focus style; `.btn`, `.icon-btn`, `.tab-btn`, `.era-toggle`, and `.mood-btn` rely on browser defaults or lack a consistent `:focus-visible` ring.
- **Recommended fix:**
  - Add a global `:focus-visible` style (e.g., `2px solid var(--hyp)` with `outline-offset: 2px`) across interactive controls and range inputs.

### 2. Mobile Navigation Fallback (`<= 900px`)
- **Current issue:**
  - `.nav-pills { display: none; }` (`styles.css` lines 1433–1435) hides all section navigation below `900px` without a fallback menu or compact section jumper on a 1,300+ line page.
- **Recommended fix:**
  - Add a compact mobile section menu (or horizontal scrollable pill strip / dropdown jumper) visible at `<= 900px`.

### 3. Video Modal Focus Management
- **Current issue:**
  - `initVideoModal` (`js/app.js` lines 204–223) handles `Escape`, backdrop click, scroll locking, and pausing video on close, but `openModal()` does not move focus into the dialog, `Tab` is not trapped inside while open, and `closeModal()` does not restore focus to `openBtn`.
- **Recommended fix:**
  - Focus the close button (or dialog) on `openModal()`, trap `Tab` / `Shift+Tab` within focusable elements inside `modal`, and restore focus to `openBtn` in `closeModal()`.

### 4. Word Bank Drawer Dismissal
- **Current issue:**
  - `#wordbank-drawer` (`index.html` line 62, `js/app.js` lines 66–87) only closes via `#btn-wordbank` or `#btn-close-wb`.
- **Recommended fix:**
  - Close `#wordbank-drawer` on `Escape` key press and outside clicks, and restore focus to `#btn-wordbank` when closed via keyboard.

### 5. Reduced Motion Support
- **Current issue:**
  - `.reveal` transitions and `popIn`, `shake`, `pulseRing`, and `.animated-beam` animations (`styles.css` lines 1380–1417) run unconditionally.
- **Recommended fix:**
  - Add a `@media (prefers-reduced-motion: reduce)` block to disable or shorten transitions/animations and ensure `.reveal` elements are immediately visible.

### 6. Touch Target Sizing on Compact Controls
- **Current issue:**
  - `.tab-btn` (`styles.css` lines 672–683), `.btn-sm` (`styles.css` lines 580–584), and `.mood-btn` (`styles.css` lines 1355–1363) have `5px–7px` vertical padding, resulting in smaller touch hit areas on mobile.
- **Recommended fix:**
  - Increase `min-height` / vertical padding on touch viewports (`@media (pointer: coarse)` or mobile breakpoints) toward ~40–44px without inflating desktop density.

### 7. Cross-Browser Range Slider & Offline Fonts
- **Current issue:**
  - `input[type="range"]` (`styles.css` lines 723–733) styles `::-webkit-slider-thumb` but omits `::-moz-range-thumb` for Firefox.
  - Google Fonts in `index.html` (lines 7–9) are external, so offline users fall back to `Segoe UI` / `Consolas`.
- **Recommended fix:**
  - Add matching `::-moz-range-thumb` rules for Firefox consistency.
  - Optionally self-host `Plus Jakarta Sans` and `JetBrains Mono` (or remove the external `<link>` if strict offline-first parity is desired).
