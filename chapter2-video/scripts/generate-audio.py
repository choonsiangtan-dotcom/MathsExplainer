import asyncio
from pathlib import Path
import edge_tts
from mutagen.mp3 import MP3

VOICE = "en-GB-SoniaNeural"
RATE = "+4%"

SCRIPT = {
    "scene1": (
        "Does making a right-angled triangle bigger change its trigonometric ratios? "
        "Start with a tiny three-four-five triangle, then stretch it twice, three times, "
        "even four times larger while keeping angle P locked. Watch what happens to the side ratios!"
    ),
    "scene2": (
        "Meet the three trigonometric ratios: sine, cosine, and tangent—from the Greek "
        "trigonon, triangle, and metron, to measure. Sine is opposite over hypotenuse. "
        "Cosine is adjacent over hypotenuse. And tangent is opposite over adjacent."
    ),
    "scene3a": (
        "In Brainstorming One, we draw four parallel cuts inside triangle P Q R, "
        "sixteen units wide by twelve units tall. By Pythagoras' theorem, "
        "the hypotenuses measure five, ten, fifteen, and twenty units."
    ),
    "scene3b": (
        "Now compare the ratios! Opposite over hypotenuse simplifies to three-fifths "
        "for every single triangle. Adjacent over hypotenuse is always four-fifths, "
        "and opposite over adjacent is always three-quarters. Fixed angle means constant ratios!"
    ),
    "scene4a": (
        "Let's solve Example Two on triangle P Q R, right-angled at Q. "
        "From angle x at P, sine x is Q R over P R, cosine x is P Q over P R, "
        "and tangent x is Q R over P Q. Swap to angle y at R, and opposite and adjacent switch!"
    ),
    "scene4b": (
        "Watch out for Mind Test five point one b, diagram three! Angle Q at the top "
        "is not ninety degrees—the right angle sits at S on the base. "
        "So use triangle P Q S for angle x, and triangle R Q S for angle y."
    ),
    "scene5": (
        "Let's recap! Sine, or sinus, is opposite over hypotenuse. "
        "Cosine, or kosinus, is adjacent over hypotenuse. "
        "Tangent, or tangen, is opposite over adjacent. "
        "As long as the acute angle stays fixed, the ratios stay constant. "
        "Try the Scaling Ratio Lab below!"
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
        print(
            f"{name}.mp3 -> {dur:.2f}s ({round(dur * 30)} frames @ 30fps, {out_path.stat().st_size} bytes)"
        )


if __name__ == "__main__":
    asyncio.run(main())
