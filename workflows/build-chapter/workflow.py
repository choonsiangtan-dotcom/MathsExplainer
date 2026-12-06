"""Reusable 6-stage Chapter Builder Workflow for Skyline Lab.

Automates the exact Chapter 1 pipeline (Source Visual Audit -> Interactive Web
Section & Vertex Audit -> Remotion Motion Video & Still QA -> Synced edge-tts
Voiceover & SFX -> Scoped Video Modal -> Mandatory Automated & Visual QA)
for any chapter number N.
"""

import os
import subprocess

ch_num = int(args["chapter_num"])
ch_title = args["chapter_title"]
pdf_path = args["pdf_path"]
pdf_pages = args["pdf_pages"]
voice = args.get("voice", "en-GB-SoniaNeural")

video_dir = f"chapter{ch_num}-video"
comp_id = f"Chapter{ch_num}Explainer"
section_id = f"ch{ch_num}"
modal_id = f"ch{ch_num}-video-modal"
open_btn_id = f"btn-open-ch{ch_num}-video"
mp4_rel = f"assets/chapter{ch_num}-explainer.mp4"
poster_rel = f"assets/chapter{ch_num}-poster.png"

log(f"Starting build-chapter workflow for Chapter {ch_num}: {ch_title} ({pdf_path}, {pdf_pages})")

# ---------------------------------------------------------------------------
# Phase 1: Source Extraction & Visual Audit
# ---------------------------------------------------------------------------
phase("1. Source Extraction & Visual Audit")
spec = await agent(
    f"""Chapter {ch_num} Visual PDF Audit ({ch_title})
Read '{pdf_path}' visually (focusing on {pdf_pages}). Do NOT rely solely on MarkItDown or extracted text if the PDF has shifted (cid:...) font encodings.

Extract and return a complete JSON specification containing:
1. Core concepts, formulas, KSSM textbook tips/bulletins, and EN/BM Word Bank terms.
2. Worked examples & exercises on these pages with exact numbers, side lengths, angles, and vertex names.
3. Exact diagram geometry for every worked example / lab (all triangle names, exact vertices, which angle is 90 deg, and which segment connects which vertices).
4. A 5-scene storyboard (Hook, Core Concept 1, Interactive/Dynamic Swap or Proof, Worked Example Walkthrough, EN/BM Recap) plus concise secondary-school narration scripts for each scene (splitting multi-beat scenes into 'a' and 'b' clips if a visual transition must fire mid-scene).""",
    schema={
        "type": "object",
        "required": ["concepts", "formulas", "en_bm_terms", "worked_examples", "storyboard"],
        "properties": {
            "concepts": {"type": "array", "items": {"type": "string"}},
            "formulas": {"type": "array", "items": {"type": "string"}},
            "kssm_tips": {"type": "array", "items": {"type": "string"}},
            "en_bm_terms": {"type": "array", "items": {"type": "object"}},
            "worked_examples": {"type": "array", "items": {"type": "object"}},
            "storyboard": {"type": "array", "items": {"type": "object"}},
        },
    },
    role=f"Ch{ch_num} PDF Auditor",
)
log(f"Extracted {len(spec['worked_examples'])} worked examples and {len(spec['storyboard'])} video scenes.")

# ---------------------------------------------------------------------------
# Phase 2: Interactive Webpage Section & Vertex-to-Text Audit
# ---------------------------------------------------------------------------
phase("2. Interactive Webpage Section & Vertex Audit")
web_result = await agent(
    f"""Implement / Verify Interactive Webpage Section #{section_id}
Using this verified textbook spec for Chapter {ch_num} ({ch_title}):
{spec}

Tasks:
1. Ensure #{section_id} in 'index.html', 'styles.css', 'js/diagrams.js', 'js/examples.js', and 'js/app.js' accurately covers all concepts, KSSM tips, EN/BM terms, interactive motion labs, and worked example steppers.
2. Maintain global Skyline Lab colors: Opposite #F04E45 (--opp), Adjacent #0FA968 (--adj), Hypotenuse #2563EB (--hyp), Angle #F59E0B (--ang), Accent #7C3AED (--violet).
3. Keep zero-install file:/// compatibility (classic defer scripts only, NO type="module").

MANDATORY PRECAUTIONS:
- Unique HTML Edit Targets: Include unique parent section IDs/comments in every edit_file Target on 'index.html' and confirm exact replacement count (1 replacement, never multi-matching across chapters).
- Vertex-to-Text Math Diagram Audit: For every SVG diagram in 'js/diagrams.js', 'js/examples.js', and 'js/quizzes.js', verify that EVERY triangle named in the prompt (e.g. ABC, KLM, PQT, RQS) is actually drawn, every segment connects the exact named vertices, and right-angle boxes sit on perpendicular corners.
- Run 'node verify.js' after editing 'index.html' or 'js/*.js' and fix any reported issue immediately.""",
    schema={"type": "string"},
    role=f"Ch{ch_num} Web Builder",
)
log(f"Web section status: {web_result}")

# ---------------------------------------------------------------------------
# Phase 3: Remotion Motion Graphic & Keyframe Visual QA
# ---------------------------------------------------------------------------
phase("3. Remotion Motion Graphic & Keyframe Visual QA")
video_build = await agent(
    f"""Build Remotion Motion Graphic in '{video_dir}/' ({comp_id})
Follow the installed workspace Remotion skills in '.agents/skills/remotion-*'.
Storyboard & math spec:
{spec['storyboard']}

Tasks:
1. If '{video_dir}/package.json' does not exist, scaffold a blank Remotion project in '{video_dir}' (`npx --yes create-video@latest --yes --blank --no-tailwind {video_dir}`) and install `@remotion/media`.
2. Build 'src/theme.ts', 5 modular scene components under 'src/scenes/', 'src/{comp_id}.tsx', and 'src/Root.tsx' (1280x720, 30 fps). Drive ALL animations via useCurrentFrame(), spring(), and interpolate()—no CSS transitions.
3. Run 'npx tsc --noEmit' inside '{video_dir}'.
4. Render one verification still PNG per scene into 'assets/qa_ch{ch_num}/' (`npx remotion render {comp_id} ../assets/qa_ch{ch_num} --frames=... --image-format=png --is-production=false`).
5. VISUALLY INSPECT every rendered PNG using read_file! Fix any clipped text, overlapping labels, or line-wrapping before continuing.
6. Render '{poster_rel}' from the hero/hook still and delete temporary 'assets/qa_ch{ch_num}/'.""",
    schema={"type": "string"},
    role=f"Ch{ch_num} Remotion Builder",
)
log(f"Remotion visual build: {video_build}")

# ---------------------------------------------------------------------------
# Phase 4: Synced Neural Voiceover (edge-tts) & Motion SFX
# ---------------------------------------------------------------------------
phase("4. Synced Voiceover & Motion SFX")
audio_info = await agent(
    f"""Generate Synced edge-tts Voiceover & Wire Audio in '{video_dir}'
Storyboard narration scripts:
{spec['storyboard']}

Tasks:
1. Write '{video_dir}/scripts/generate-audio.py' using Microsoft neural voice '{voice}' (rate='+4%') and mutagen to synthesize scene-by-scene MP3s into '{video_dir}/public/audio/' (splitting multi-beat scenes into 'a' and 'b' clips so visual cues hit on beat).
2. Run the script inside a Python 3.13 venv with edge-tts + mutagen, print exact MP3 durations, and remove the temporary venv once MP3s are verified non-zero.
3. Ensure '@remotion/media' is installed in '{video_dir}'. Wire <Audio src={{staticFile('audio/...')}} /> and subtle Remotion SFX (whoosh, ding, switch, page-turn) into '{video_dir}/src/{comp_id}.tsx'.
4. Compute exact durationInFrames per scene (audio length + ~0.8-1.0s padding @ 30fps) and exact mid-scene cue frames, update 'src/Root.tsx' TOTAL_FRAMES, and run 'npx tsc --noEmit'.
5. Do NOT run 'npx remotion render' yourself—the workflow script runs the blocking MP4 encode immediately after you call finish!
6. Return the exact scene start timestamps in whole seconds (e.g. [0, 15, 29, 61, 79]) and formatted total duration (e.g. '1:34').""",
    schema={
        "type": "object",
        "required": ["total_duration_label", "scene_timestamps"],
        "properties": {
            "total_duration_label": {"type": "string"},
            "scene_timestamps": {
                "type": "array",
                "items": {
                    "type": "object",
                    "required": ["label", "seconds", "display"],
                    "properties": {
                        "label": {"type": "string"},
                        "seconds": {"type": "integer"},
                        "display": {"type": "string"},
                    },
                },
            },
        },
    },
    role=f"Ch{ch_num} Audio & Sync",
)

# Run the long MP4 render synchronously from Python so no child agent hits a background-task timeout
log(f"Encoding {mp4_rel} synchronously via Remotion CLI...")
npx_bin = "npx.cmd" if os.name == "nt" else "npx"
subprocess.run(
    [npx_bin, "remotion", "render", comp_id, f"../{mp4_rel}", "--codec=h264", "--pixel-format=yuv420p"],
    cwd=video_dir,
    check=True,
)
log(f"Rendered {mp4_rel} ({audio_info['total_duration_label']}), timestamps={audio_info['scene_timestamps']}")

# ---------------------------------------------------------------------------
# Phase 5: Scoped Video Modal Integration
# ---------------------------------------------------------------------------
phase("5. Scoped Video Modal Integration")
modal_result = await agent(
    f"""Integrate Scoped Video Modal for Chapter {ch_num}
Rendered assets: '{mp4_rel}' and '{poster_rel}' ({audio_info['total_duration_label']}).
Scene jump timestamps: {audio_info['scene_timestamps']}

Tasks:
1. Inside '#{section_id} .section-header' in 'index.html', add a prominent button '#{open_btn_id}' ('Watch Video Explainer ({audio_info["total_duration_label"]} · Voiceover)'). Use unique surrounding context in Target and confirm exactly 1 replacement!
2. Before '</main>' in 'index.html', add ONE modal container '#{modal_id}' (class='video-modal', hidden) containing '<video id="ch{ch_num}-video" controls preload="metadata" poster="{poster_rel}">' and '#ch{ch_num}-video-chapters' jump buttons using the exact timestamps above.
3. In 'js/app.js', wire the modal using scoped queries (`modal.querySelector(...)`):
   - NEVER auto-play video/audio on modal open (wait for the reader to click Play or a scene jump button).
   - Pause video and restore body scroll on close button, backdrop click, or Escape key.
   - Sync active jump button highlight on 'timeupdate'.""",
    schema={"type": "string"},
    role=f"Ch{ch_num} Modal Integrator",
)
log(f"Modal integration: {modal_result}")

# ---------------------------------------------------------------------------
# Phase 6: Mandatory Verification & Visual QA
# ---------------------------------------------------------------------------
phase("6. Mandatory Verification & Visual QA")
qa_report = await agent(
    f"""Final QA Audit for Chapter {ch_num}
Run all mandatory automated and visual checks and report exact results:
1. Run 'node verify.js' at the workspace root (must exit 0: zero duplicate HTML IDs, zero stray .video-showcase blocks, <video> count matches .video-modal count, all static JS->HTML IDs resolve, node --check passes on all js/*.js).
2. Run 'node screenshot-chapter.js {ch_num} assets/qa_web_ch{ch_num}' at the workspace root (verifies 0 uncaught browser JS errors and captures PNG screenshots of #{section_id} and #example-ch{ch_num}).
3. VISUALLY INSPECT every PNG in 'assets/qa_web_ch{ch_num}/' using read_file side-by-side against '{pdf_path}' ({pdf_pages}) to confirm every named triangle, vertex connection, and layout is accurate. Fix any defect and re-screenshot before deleting 'assets/qa_web_ch{ch_num}/'.
4. Verify '{mp4_rel}' and '{poster_rel}' exist with non-zero sizes and 'npx tsc --noEmit' passes inside '{video_dir}'.""",
    schema={
        "type": "object",
        "required": ["passed", "summary"],
        "properties": {
            "passed": {"type": "boolean"},
            "summary": {"type": "string"},
        },
    },
    role=f"Ch{ch_num} Final QA",
)
log(f"QA passed={qa_report['passed']}: {qa_report['summary']}")
qa_report
