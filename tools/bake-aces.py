"""Rebuild the ACES lesson table. Uses the built-in OCIO config, no downloads.
Run from the repo root with Python and opencolorio==2.5.2.
"""
import json
from pathlib import Path
import PyOpenColorIO as ocio

CONFIG = "cg-config-v4.0.0_aces-v2.0_ocio-v2.5"
DISPLAY = "sRGB - Display"
VIEW = "ACES 2.0 - SDR 100 nits (Rec.709)"
SIZE = 65
MAX_LIGHT = 16  # A white texel at the maximum exposure of +4 stops.

def bake():
    config = ocio.Config.CreateFromBuiltinConfig(CONFIG)
    to_work = config.getProcessor("Linear Rec.709 (sRGB)", "ACEScg").getDefaultCPUProcessor()
    to_screen = config.getProcessor(
        "ACEScg", DISPLAY, VIEW, ocio.TRANSFORM_DIR_FORWARD
    ).getDefaultCPUProcessor()
    # The only operation between these stages is multiplication by a scalar.
    # This commutes with the linear change of primaries. Index the table by
    # exposed linear sRGB and spend more samples on dark and midtone values.
    levels = [MAX_LIGHT * (i / (SIZE - 1)) ** 3 for i in range(SIZE)]
    data = bytearray()
    for b in levels:
        for g in levels:
            for r in levels:
                linear = to_work.applyRGB([r, g, b])
                pixel = to_screen.applyRGB(linear)
                data.extend(round(255 * min(1, max(0, c))) for c in pixel)
                data.append(255)
    target = Path("public/comparisons/aces-sdr.bin")
    target.write_bytes(data)
    print(CONFIG, DISPLAY, VIEW, target, len(data))
    # The independent SVG illustration uses full CPU transforms at +1 stop.
    texture = config.getProcessor("sRGB - Texture", "ACEScg").getDefaultCPUProcessor()
    patches = []
    for i in range(101):
        code = i / 100
        row = []
        for source in (texture, to_work):
            working = source.applyRGB([code] * 3)
            exposed = [v * 2 for v in working]
            output = to_screen.applyRGB(exposed)
            row.extend(round(v, 6) for v in (working[0], output[0]))
        patches.append(row)
    Path("src/illustrations/aces-gray.json").write_text(
        json.dumps(patches, separators=(",", ":")) + "\n", encoding="utf-8"
    )

if __name__ == "__main__":
    bake()
