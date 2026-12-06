import asyncio
import os
from pathlib import Path
import edge_tts
from mutagen.mp3 import MP3

VOICE = "en-GB-SoniaNeural"
RATE = "+4%"

SCRIPT = {
    "scene1": (
        "Ever wondered how engineers measure the height of a skyscraper without climbing it? "
        "By connecting your ground distance and line of sight into a right-angled triangle! "
        "Before we calculate any ratios, let's learn how to name its three sides."
    ),
    "scene2": (
        "Step one: always find the hypotenuse first. Look for the ninety-degree right angle, "
        "and go straight across to the longest side, P R. "
        "The hypotenuse is locked in place, and it never changes."
    ),
    "scene3a": (
        "Step two: pick your reference acute angle. When we stand at angle x, "
        "look straight across the triangle to find the opposite side, P Q. "
        "The side sitting right next to angle x is the adjacent side, Q R."
    ),
    "scene3b": (
        "Now watch what happens when we swap to angle y at the top! "
        "Opposite and adjacent switch places: Q R becomes opposite, and P Q becomes adjacent, "
        "while the hypotenuse stays locked. Remember: both acute angles are under ninety degrees "
        "and always add up to ninety degrees."
    ),
    "scene4": (
        "What if the triangle is flipped upside down or tilted, like in Example One? "
        "Don't guess! Use the three-step finder: one, across from ninety degrees is the hypotenuse; "
        "two, across from your target angle is opposite; three, next to your target angle is adjacent."
    ),
    "scene5": (
        "Let's recap! Hypotenuse, or hipotenus, is always opposite ninety degrees. "
        "Opposite sits across from your angle, and adjacent sits right next to it. "
        "Now try the interactive Angle-Swap Lab right below!"
    ),
}

async def main():
    out_dir = Path(__file__).resolve().parent.parent / "public" / "audio"
    out_dir.mkdir(parents=True, exist_ok=True)

    for name, text in SCRIPT.items():
        out_path = out_dir / f"{name}.mp3"
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(str(out_path))
        info = MP3(str(out_path)).info
        dur = info.length
        print(f"{name}.mp3 -> {dur:.2f}s ({round(dur * 30)} frames @ 30fps, {out_path.stat().st_size} bytes)")

if __name__ == "__main__":
    asyncio.run(main())
