#!/usr/bin/env python3
"""Compose source app captures into 2880x1800 Mac App Store screenshots."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont


CANVAS = (2880, 1800)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    name = "SFNSDisplay-Bold.otf" if bold else "SFNSDisplay-Regular.otf"
    candidates = [
        Path("/System/Library/Fonts") / name,
        Path("/System/Library/Fonts/SFNS.ttf"),
        Path("/System/Library/Fonts/Helvetica.ttc"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)
    return ImageFont.load_default(size=size)


def cover(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    ratio = max(size[0] / image.width, size[1] / image.height)
    resized = image.resize(
        (round(image.width * ratio), round(image.height * ratio)), Image.Resampling.LANCZOS
    )
    left = (resized.width - size[0]) // 2
    top = (resized.height - size[1]) // 2
    return resized.crop((left, top, left + size[0], top + size[1]))


def fit(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    ratio = min(size[0] / image.width, size[1] / image.height)
    return image.resize(
        (round(image.width * ratio), round(image.height * ratio)), Image.Resampling.LANCZOS
    )


def base(background: Image.Image) -> Image.Image:
    canvas = cover(background.convert("RGB"), CANVAS)
    overlay = Image.new("RGBA", CANVAS, (2, 5, 18, 68))
    return Image.alpha_composite(canvas.convert("RGBA"), overlay)


def add_title(canvas: Image.Image, eyebrow: str, title: str, subtitle: str,
              accent: tuple[int, int, int], index: int) -> None:
    draw = ImageDraw.Draw(canvas)
    draw.text((180, 105), eyebrow.upper(), font=font(42, True), fill=(*accent, 255))
    draw.text((180, 165), title, font=font(96, True), fill=(247, 249, 255, 255))
    draw.text((185, 285), subtitle, font=font(40), fill=(168, 181, 214, 255))
    draw.text((2700, 115), f"{index:02d} / 07", font=font(32, True),
              fill=(121, 139, 179, 255), anchor="ra")


def paste_card(canvas: Image.Image, image: Image.Image, box: tuple[int, int, int, int]) -> None:
    x, y, width, height = box
    fitted = fit(image.convert("RGBA"), (width, height))
    px = x + (width - fitted.width) // 2
    py = y + (height - fitted.height) // 2
    shadow = Image.new("RGBA", CANVAS, (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle(
        (px - 22, py - 18, px + fitted.width + 22, py + fitted.height + 36),
        radius=50,
        fill=(0, 0, 0, 190),
    )
    canvas.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(28)))
    mask = Image.new("L", fitted.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, fitted.width, fitted.height), radius=34, fill=255)
    fitted.putalpha(ImageChops.multiply(fitted.getchannel("A"), mask))
    canvas.alpha_composite(fitted, (px, py))


def crop_fraction(image: Image.Image, left: float, top: float, right: float, bottom: float) -> Image.Image:
    return image.crop(
        (round(image.width * left), round(image.height * top), round(image.width * right), round(image.height * bottom))
    )


def compose(
    background: Image.Image,
    source: Image.Image,
    eyebrow: str,
    title: str,
    subtitle: str,
    box: tuple[int, int, int, int],
    accent: tuple[int, int, int],
    index: int,
    crop: tuple[float, float, float, float] | None = None,
) -> Image.Image:
    canvas = base(background)
    add_title(canvas, eyebrow, title, subtitle, accent, index)
    content = crop_fraction(source, *crop) if crop else source
    paste_card(canvas, content, box)
    return canvas.convert("RGB")


def compose_overview(background: Image.Image, source: Image.Image) -> Image.Image:
    canvas = base(background)
    add_title(canvas, "REAL-TIME OVERVIEW", "System health at a glance",
              "A compact menu for the signals that matter.", (47, 230, 220), 1)
    draw = ImageDraw.Draw(canvas)
    features = [
        ("CPU activity", (47, 225, 246)),
        ("Memory pressure", (183, 113, 255)),
        ("Network speeds", (65, 218, 168)),
        ("Disk space", (65, 202, 202)),
    ]
    for offset, (label, color) in enumerate(features):
        y = 690 + offset * 185
        draw.rounded_rectangle((180, y, 191, y + 92), radius=5, fill=(*color, 255))
        draw.text((235, y + 5), label, font=font(60, True), fill=(239, 245, 255, 255))
    paste_card(canvas, source, (1550, 365, 1060, 1350))
    return canvas.convert("RGB")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--background", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("images", nargs=7, type=Path)
    args = parser.parse_args()

    args.output.mkdir(parents=True, exist_ok=True)
    background = Image.open(args.background)
    images = [Image.open(path) for path in args.images]

    overview = compose_overview(background, images[0])
    overview.save(args.output / "01-silivue-overview.png", format="PNG", optimize=True)

    specs = [
        ("SYSTEM HEALTH", "Know what needs attention", "24-hour and 7-day summaries with practical guidance.", (170, 395, 2540, 1360), (47, 209, 160), None),
        ("PERFORMANCE REPLAY", "Understand the last 15 minutes", "Local findings explain recent system pressure.", (170, 395, 2540, 1360), (255, 154, 70), None),
        ("CPU", "See processor activity clearly", "User, system and idle usage, plus a 24-hour trend.", (170, 425, 2540, 1300), (47, 225, 246), (0, 0, 1, 0.93)),
        ("MEMORY", "Understand memory pressure", "Track usage, swap and macOS pressure together.", (170, 425, 2540, 1300), (183, 113, 255), (0, 0, 1, 0.93)),
        ("NETWORK", "Follow live network activity", "Upload and download rates with daily totals and history.", (170, 395, 2540, 1360), (65, 218, 168), None),
        ("DISK", "Keep free space in sight", "Volume usage with practical storage guidance.", (170, 280, 2540, 1150), (65, 202, 202), (0, 0, 1, 0.54)),
    ]

    for index, (eyebrow, title, subtitle, box, accent, crop) in enumerate(specs, start=2):
        result = compose(background, images[index - 1], eyebrow, title, subtitle, box, accent, index, crop)
        result.save(args.output / f"{index:02d}-silivue-{eyebrow.lower().replace(' ', '-')}.png", format="PNG", optimize=True)


if __name__ == "__main__":
    main()
