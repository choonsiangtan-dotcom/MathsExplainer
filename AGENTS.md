# Skyline Lab — Workspace Guardrails

Always-on quality & bug-prevention rules for this **Form 3 Mathematics (KSSM)** workspace. For the full 6-stage chapter pipeline and presets, see [workflow_build-chapter.md](workflow_build-chapter.md) (`workflows/build-chapter/workflow.py`).

## Mandatory Precautions

1. **Prevent Duplicate IDs & Accidental Multi-Matches**
   - Include unique surrounding context (e.g., parent section `id="ch{N}"`) on every `index.html` edit and verify the replacement count matches intent (`1` replacement).
   - Run `node verify.js` after **every** HTML/JS edit (enforces zero duplicate `id="..."` attributes, zero stray `.video-showcase` blocks, and `<video>` count matching `.video-modal` count).
   - Scope modal DOM lookups (`modal.querySelector(...)`), **never** call `video.play()` automatically on modal open, and pause video on close (`✕ Close`, backdrop click, or `Escape`).

2. **Visual & Vertex-to-Text Verification Against Source PDF**
   - Always inspect PDF pages visually (do not trust text-only extractors when PDFs use shifted `(cid:...)` encodings).
   - Cross-check every math SVG (`js/diagrams.js`, `js/examples.js`, `js/quizzes.js`) so every named triangle (`△ABC`, `△KLM`, `△PQT`, `△RQS`, etc.) is drawn, segments connect exact named vertices (`P → T`, not `P → S`), and right-angle boxes sit on perpendicular corners.
   - Visually inspect Remotion keyframe PNGs (`read_file`) before encoding MP4, and run `node screenshot-chapter.js <N>` to capture and inspect live webpage screenshots before handoff.

3. **Zero-Install Offline Compatibility & Palette**
   - Keep `file:///` compatibility: use classic `<script defer>` scripts under `window.TrigLab` (never `<script type="module">`).
   - Preserve color coding: Opposite `#F04E45` (`--opp`), Adjacent `#0FA968` (`--adj`), Hypotenuse `#2563EB` (`--hyp`), Angle $\theta$ `#F59E0B` (`--ang`), Accent `#0D9488` (`--violet` token / teal).
