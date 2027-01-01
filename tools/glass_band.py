"""Privacy film on the glass fronts: one even frosted band from z 850 to 1450 with cut edges, as film is cut on site. No lines, because fine lines shimmer while walking.
.venv/bin/python tools/glass_band.py   -> assets/art/glass_band_alpha.png (white = covers). One repeat is 600 mm high and starts at z = 0, so the band runs over the edge of the picture."""
import os, numpy as np
from PIL import Image
H, W, FULL = 1024, 64, .74                                    # the sheet itself ends at 850 and 1450, so the picture is even from edge to edge
a = np.full(H, FULL)
Image.fromarray((np.repeat(a[::-1, None], W, 1) * 255 + .5).astype(np.uint8)).save(os.path.join(os.path.dirname(__file__), "..", "assets/art/glass_band_alpha.png"))
print("average cover", round(float(a.mean()), 3))
