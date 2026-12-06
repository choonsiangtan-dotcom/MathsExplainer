# 🎬 Skyline Lab — Chapter Explainer Pipeline (`workflow_build-chapter.md`)

> **Agent Execution Directive:** When the user executes, opens, or references this Markdown file (e.g., *"run `workflow_build-chapter.md` for Chapter 2"*), immediately execute the parameterized workflow script at `workflows/build-chapter/workflow.py` using `run_workflow` with:
> - `ScriptPath`: `c:\Users\Asus\Documents\MathsExplainer\workflows\build-chapter\workflow.py`
> - `Args`: `{ "chapter_num", "chapter_title", "pdf_path", "pdf_pages", "voice" }`
>
> If the user only provides a chapter number, fill in `chapter_title`, `pdf_path`, and `pdf_pages` from the **Chapter Presets** table below (`voice` defaults to `"en-GB-SoniaNeural"`). After the workflow finishes, ensure `node verify.js` exits `0`.

---

## 🚀 Quick-Run Chapter Presets (Form 3 KSSM, Chapter 5)

| Chapter | Title | Textbook Pages | PDF Path | PDF Pages (`pdf_pages`) | Status |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **1** | Opposite, Adjacent & Hypotenuse | pp. 108–109 | `Mathematics_Form_3-116-137.pdf` | `PDF pages 3–4 (pp. 108–109)` | ✅ Complete |
| **2** | Sine, Cosine & Tangent: Why Size Doesn't Matter | pp. 110–111 | `Mathematics_Form_3-116-137.pdf` | `PDF pages 5–6 (pp. 110–111)` | ✅ Complete |
| **3** | How Changing the Angle Changes the Ratios | pp. 112–118 | `Mathematics_Form_3-116-137.pdf` | `PDF pages 7–13 (pp. 112–118)` | ⏳ Ready |
| **4** | Special Angles ($30^\circ, 45^\circ, 60^\circ$) Without a Calculator | pp. 119–120 | `Mathematics_Form_3-116-137.pdf` | `PDF pages 14–15 (pp. 119–120)` | ⏳ Ready |
| **5** | Degrees, Minutes & "Smart Finger" Calculator | pp. 120–122 | `Mathematics_Form_3-116-137.pdf` | `PDF pages 15–17 (pp. 120–122)` | ⏳ Ready |
| **6** | Real-World 2D Scenes & Interactive 3D Viewer | pp. 122–127 | `Mathematics_Form_3-116-137.pdf` | `PDF pages 17–22 (pp. 122–127)` | ⏳ Ready |

**How to run a chapter in one prompt:**
```text
Execute @workflow_build-chapter.md for Chapter 2
```

---

## 📋 What the Script Runs (6 Automated Phases)

When `workflows/build-chapter/workflow.py` runs, it executes all six phases in order:

### Phase 1 — Source Extraction & Visual PDF Audit
- Reads `pdf_path` **visually** for the target `pdf_pages` (never trusting text-only extractors when PDF fonts use shifted `(cid:...)` encodings).
- Extracts exact concepts, formulas, KSSM tips, EN/BM Word Bank terms, worked examples, exact SVG vertex/segment geometry, and a 5-scene video storyboard + narration script.

### Phase 2 — Interactive Webpage Section (`#ch{N}`) & Vertex Audit
- Updates `#ch{N}` in [index.html](index.html), [styles.css](styles.css), [js/diagrams.js](js/diagrams.js), [js/examples.js](js/examples.js), and [js/app.js](js/app.js).
- Keeps consistent Skyline Lab color coding:
  - **Opposite:** `#F04E45` (`--opp`)
  - **Adjacent:** `#0FA968` (`--adj`)
  - **Hypotenuse:** `#2563EB` (`--hyp`)
  - **Angle $\theta$:** `#F59E0B` (`--ang`)
  - **Special / Accent:** `#7C3AED` (`--violet`)
- Preserves offline `file:///` compatibility using classic `<script defer>` scripts under `window.TrigLab`.

### Phase 3 — Motion Graphic Video Creation (Remotion)
- Scaffolds/updates `chapter{N}-video/` with `src/theme.ts`, 5 modular scenes under `src/scenes/`, `src/Chapter{N}Explainer.tsx`, and `src/Root.tsx` (`1280×720`, 30 fps) using `remotion-dev/skills` (`useCurrentFrame()`, `spring()`, `interpolate()`).
- Renders verification keyframe PNGs across every scene and **visually inspects every PNG** to fix clipped labels or text wrapping before final export.
- Outputs `assets/chapter{N}-poster.png`.

### Phase 4 — Synced Voiceover (`edge-tts`) & Motion SFX
- Runs `chapter{N}-video/scripts/generate-audio.py` (`en-GB-SoniaNeural`, `rate="+4%"`) to synthesize scene-by-scene MP3s into `chapter{N}-video/public/audio/`, splitting multi-beat scenes (`a` / `b`) so visual cues trigger on the exact narration beat.
- Measures exact MP3 lengths (`mutagen`), wires `@remotion/media` `<Audio>` + Remotion SFX (`whoosh`, `ding`, `switch`, `page-turn`), syncs `durationInFrames` & `TOTAL_FRAMES`, and exports `assets/chapter{N}-explainer.mp4` (`--codec=h264 --pixel-format=yuv420p`).

### Phase 5 — Scoped Video Modal Integration
- Adds `#btn-open-ch{N}-video` in the `#ch{N}` header and `#ch{N}-video-modal` before `</main>` with synced timestamp jump buttons.

### Phase 6 — Mandatory Verification & Visual QA
- Runs `node verify.js` and `npx tsc --noEmit`.
- Runs `node screenshot-chapter.js {N}` to capture live Chromium screenshots of `#ch{N}` and `#example-ch{N}`, verifies 0 runtime JS errors, and **visually inspects each PNG** against the textbook PDF pages.

---

## 🛡️ Built-in Bug-Prevention Precautions

| Precaution | What It Prevents | How It Is Enforced |
| :--- | :--- | :--- |
| **Unique HTML Edit Context** | Editing `<div class="grid-2">` accidentally matched 4 chapters at once | Always include unique parent section IDs/comments in HTML edits and verify `1 replacement` |
| **Duplicate-ID & Element-Count Gate** | Double audio playback and stray video cards appearing in other chapters | Run `node verify.js` after every HTML/JS edit (fails on duplicate IDs or stray `.video-showcase` blocks) |
| **Scoped Modal Queries & No Autoplay** | Playing a hidden off-screen video or starting audio before clicking Play | Use `modal.querySelector(...)`, never auto-play on modal open, pause on Close / Backdrop / `Escape` |
| **Vertex-to-Text SVG Audit** | Missing `△KLM` or drawing `△PQT` connected to `S` (`△PQS`) | Cross-check every named triangle, vertex connection, and $90^\circ$ corner against the textbook PDF + inspect `screenshot-chapter.js` PNGs |
| **Keyframe PNG Visual QA** | Clipped legend pills and 2-line wrapped banners in video exports | Render keyframe stills across all 5 scenes and inspect every PNG visually before rendering MP4 |

---

## 🔧 Manual Verification Commands

```powershell
# 1. Run all HTML duplicate-ID, modal-count, static ID, and JS syntax checks
node verify.js

# 2. Capture live Chromium screenshots of Chapter N (#chN & #example-chN) for visual QA
node screenshot-chapter.js 1 assets/qa_web_ch1

# 3. Typecheck a chapter's Remotion video project (example: Chapter 1)
Set-Location chapter1-video; npx tsc --noEmit
```

**Linked Automation Files:**
- Workflow Script: [workflows/build-chapter/workflow.py](workflows/build-chapter/workflow.py)
- Args Schema: [workflows/build-chapter/workflow.json](workflows/build-chapter/workflow.json)
- Workspace Rule: [AGENTS.md](AGENTS.md)
- Automated Verifier: [verify.js](verify.js)
- Live Screenshot QA: [screenshot-chapter.js](screenshot-chapter.js)
