"""Extract website-ready product captures from the existing marketing source."""
from pathlib import Path
from PIL import Image
import shutil

root = Path(__file__).resolve().parents[2]
out = Path(__file__).resolve().parent / "dist" / "assets"
source = root / "AppStoreAssets/AppStoreConnect/en-US-2026-09-19"
out.mkdir(parents=True, exist_ok=True)
regions = {
    "overview": ("01-silivue-overview.png", (1693, 365, 2466, 1715)),
    "health": ("02-silivue-system-health.png", (485, 395, 2395, 1755)),
    "replay": ("03-silivue-performance-replay.png", (471, 395, 2409, 1755)),
    "cpu": ("04-silivue-cpu.png", (438, 425, 2442, 1725)),
    "memory": ("05-silivue-memory.png", (447, 425, 2433, 1725)),
    "network": ("06-silivue-network.png", (547, 395, 2333, 1755)),
    "disk": ("07-silivue-disk.png", (170, 426, 2710, 1284)),
}
for name, (filename, box) in regions.items():
    im = Image.open(source / filename).crop(box).convert("RGB")
    im.thumbnail((1500, 1500))
    im.save(out / f"{name}.webp", quality=92)
shutil.copy2(root / "Sources/StatusStats/Assets.xcassets/AppIcon.appiconset/icon_256x256.png", out / "icon.png")
shutil.copy2(root / "AppStoreAssets/PrivacyPolicy/index.html", out.parent / "privacy.html")
