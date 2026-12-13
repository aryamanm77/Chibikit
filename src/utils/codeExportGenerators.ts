import {
  ALL_BANNERS,
  ALL_FRAMES,
  PROFILE_EFFECTS,
  ProfileLoadout,
} from '../data/megaPackData';

export function generateProfileAnimationsCss(): string {
  return `/* ============================================================================
   app_profile_animations.css
   Discord Profile Customizations — CSS3 + SVG Motion Engine
   Compositor-only animations tuned for dark Discord profile cards (#1E1F22)
   ============================================================================ */

:root {
  --vfx-speed: 1;
  --card-bg: #1e1f22;
  --card-surface: #2b2d31;
  --text-primary: #f2f3f5;
  --text-muted: #b5bac1;
  --accent: #5865f2;
}

.discord-profile-card {
  position: relative;
  width: 360px;
  border-radius: 18px;
  overflow: hidden;
  background: var(--card-bg);
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  border: 1px solid #313338;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.55);
}

.discord-profile-banner {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.discord-avatar-stage {
  position: relative;
  width: 120px;
  height: 120px;
  margin-top: -60px;
  margin-left: 18px;
  z-index: 4;
}

.discord-avatar-photo {
  position: absolute;
  inset: 16%;
  width: 68%;
  height: 68%;
  border-radius: 9999px;
  object-fit: cover;
  border: 4px solid var(--card-bg);
}

.discord-avatar-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 5;
}

/* --- Compositor-Only Motion Primitives --- */

@keyframes vfx-orbit-cw {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

@keyframes vfx-plasma-pulse {
  0%, 100% { opacity: 0.72; transform: scale(0.985); }
  50% { opacity: 1; transform: scale(1.03); }
}

@keyframes vfx-snow-fall {
  0% { transform: translateY(-10px) translateX(0); opacity: 0.25; }
  50% { transform: translateY(8px) translateX(5px); opacity: 0.95; }
  100% { transform: translateY(24px) translateX(-3px); opacity: 0.2; }
}

@keyframes vfx-glitch-shift {
  0%, 84%, 100% { transform: translate(0, 0); opacity: 0.85; }
  87% { transform: translate(-2.5px, 1px); opacity: 1; }
  90% { transform: translate(2.5px, -1px); opacity: 0.9; }
}

@keyframes vfx-ember-rise {
  0% { transform: translateY(10px) scale(0.85); opacity: 0.15; }
  45% { opacity: 1; }
  100% { transform: translateY(-16px) translateX(4px) scale(1.05); opacity: 0.08; }
}

.vfx-anim-orbit  { animation: vfx-orbit-cw calc(14s / var(--vfx-speed)) linear infinite; transform-origin: center; }
.vfx-anim-plasma { animation: vfx-plasma-pulse calc(2.5s / var(--vfx-speed)) ease-in-out infinite; transform-origin: center; }
.vfx-anim-snow   { animation: vfx-snow-fall calc(3.8s / var(--vfx-speed)) ease-in-out infinite; }
.vfx-anim-glitch { animation: vfx-glitch-shift calc(2.6s / var(--vfx-speed)) steps(2) infinite; }
.vfx-anim-ember  { animation: vfx-ember-rise calc(3.2s / var(--vfx-speed)) ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
  [class*="vfx-anim-"] {
    animation: none !important;
  }
}
`;
}

export function generateDemoPreviewHtml(loadout: ProfileLoadout): string {
  const frame = ALL_FRAMES.find((f) => f.id === loadout.frameId) ?? ALL_FRAMES[0];
  const banner = ALL_BANNERS.find((b) => b.id === loadout.bannerId) ?? ALL_BANNERS[0];
  const effect = PROFILE_EFFECTS.find((e) => e.id === loadout.effectId) ?? PROFILE_EFFECTS[0];

  const safeName = escapeHtml(loadout.displayName);
  const safeHandle = escapeHtml(loadout.handle);
  const safeBio = escapeHtml(loadout.bio);
  const safeStatus = escapeHtml(loadout.statusText);
  const bgCard = loadout.cardTheme === 'graphite' ? '#232732' : '#1e1f22';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeName} — Discord Profile Preview</title>
  <link rel="stylesheet" href="./app_profile_animations.css" />
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0b0d12;
      padding: 24px;
    }
    .discord-profile-card { background: ${bgCard}; }
    .profile-body { padding: 14px 20px 22px; }
    .profile-name { margin: 0; font-size: 20px; font-weight: 700; color: #f2f3f5; }
    .profile-handle { margin: 3px 0 14px; font-size: 13px; color: #b5bac1; }
    .profile-bio {
      margin: 0;
      font-size: 13.5px;
      line-height: 1.55;
      padding: 12px;
      border-radius: 12px;
      background: #2b2d31;
      color: #dbdee1;
    }
    .profile-meta { margin-top: 12px; font-size: 12px; color: #949ba4; }
  </style>
</head>
<body>
  <!-- Equipped: Frame "${escapeHtml(frame.title)}" | Banner "${escapeHtml(banner.title)}" | Effect "${escapeHtml(effect.name)}" -->
  <article class="discord-profile-card">
    <div class="discord-profile-banner" style="background: linear-gradient(135deg, ${banner.primaryColor}, ${banner.secondaryColor});">
      <!-- Replace with your 16:9 / 3:1 banner image -->
      <div style="width:100%;height:100%;display:grid;place-items:end;padding:14px;box-sizing:border-box;color:#fff;font-size:12px;font-weight:600;background:linear-gradient(180deg,transparent,rgba(0,0,0,0.45));">
        ${escapeHtml(banner.title)}
      </div>
    </div>

    <div class="discord-avatar-stage">
      <div class="discord-avatar-photo" style="background: ${frame.secondaryColor}; display:grid; place-items:center; font-weight:700; color:#f8fafc; font-size:26px;">
        ${escapeHtml(loadout.displayName.slice(0, 2).toUpperCase())}
      </div>
      <svg class="discord-avatar-frame" viewBox="0 0 200 200" aria-label="${escapeHtml(frame.title)}">
        <circle cx="100" cy="100" r="78" fill="none" stroke="#090b10" stroke-width="20" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="${frame.primaryColor}" stroke-width="11" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="${frame.secondaryColor}" stroke-width="3" stroke-dasharray="24 18" class="vfx-anim-orbit" />
      </svg>
    </div>

    <div class="profile-body">
      <h1 class="profile-name">${safeName}</h1>
      <p class="profile-handle">${safeHandle} · ${safeStatus}</p>
      <p class="profile-bio">${safeBio}</p>
      <p class="profile-meta">Frame: ${escapeHtml(frame.title)} · Effect: ${escapeHtml(effect.name)}</p>
    </div>
  </article>
</body>
</html>
`;
}

export function generatePythonPipelineScript(
  defaultThreshold: number = 28,
  defaultFps: number = 9,
): string {
  return `#!/usr/bin/env python3
"""
sprite_and_cutout_pipeline.py
Discord Profile Customizations — Sprite-Sheet Slicer & Pure-White (#FFFFFF) Transparent PNG Cutout Pipeline

Requirements:
    pip install pillow numpy

Usage Examples:
    # 1. Cut out a single 1:1 avatar decoration (outer corners + inner 65% white circle)
    python sprite_and_cutout_pipeline.py --input spider_glitch_frame.png --grid 1 --output ./out

    # 2. Slice a 2x2 or 3x3 sprite sheet into transparent PNGs + animated WebP & APNG
    python sprite_and_cutout_pipeline.py --input winter_lights_3x3.png --grid 3 --fps ${defaultFps} --threshold ${defaultThreshold} --output ./out
"""

from __future__ import annotations
import argparse
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image


def cutout_white_floodfill(img: Image.Image, threshold: int = ${defaultThreshold}, feather: bool = True) -> Image.Image:
    """
    Removes solid pure white (#FFFFFF) from outer corners AND the inner 65% avatar circle
    using BFS flood-fill while preserving enclosed white details (snow highlights, eyes, glints).
    """
    rgba = img.convert("RGBA")
    arr = np.array(rgba, dtype=np.uint8)
    h, w, _ = arr.shape
    min_val = max(0, 255 - threshold)

    white_mask = (arr[:, :, 0] >= min_val) & (arr[:, :, 1] >= min_val) & (arr[:, :, 2] >= min_val)
    visited = np.zeros((h, w), dtype=bool)
    removed = np.zeros((h, w), dtype=bool)

    seeds = [
        (0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1),
        (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2),
        (w // 2, h // 2),
    ]

    queue: deque[tuple[int, int]] = deque()
    for sx, sy in seeds:
        if 0 <= sx < w and 0 <= sy < h and white_mask[sy, sx] and not visited[sy, sx]:
            visited[sy, sx] = True
            queue.append((sx, sy))

    while queue:
        x, y = queue.popleft()
        removed[y, x] = True
        arr[y, x, 3] = 0
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny, nx] and white_mask[ny, nx]:
                visited[ny, nx] = True
                queue.append((nx, ny))

    if feather:
        padded = np.pad(removed, 1, mode="constant", constant_values=False)
        touches = padded[:-2, 1:-1] | padded[2:, 1:-1] | padded[1:-1, :-2] | padded[1:-1, 2:]
        lum = arr[:, :, :3].mean(axis=2)
        fringe = (~removed) & touches & (lum > 180)
        factor = np.clip(1.0 - (lum - 180.0) / 95.0, 0.25, 1.0)
        arr[:, :, 3] = np.where(fringe, (arr[:, :, 3] * factor).astype(np.uint8), arr[:, :, 3])

    return Image.fromarray(arr, mode="RGBA")


def slice_and_export(
    input_path: Path,
    output_dir: Path,
    grid: int,
    fps: int,
    threshold: int,
    feather: bool,
) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    sheet = Image.open(input_path).convert("RGBA")
    w, h = sheet.size
    cell_w, cell_h = w // grid, h // grid
    stem = input_path.stem

    frames: list[Image.Image] = []
    idx = 0
    for row in range(grid):
        for col in range(grid):
            box = (col * cell_w, row * cell_h, (col + 1) * cell_w, (row + 1) * cell_h)
            cell = sheet.crop(box)
            cut = cutout_white_floodfill(cell, threshold=threshold, feather=feather)
            frame_file = output_dir / f"{stem}_frame_{idx:02d}.png"
            cut.save(frame_file, "PNG")
            frames.append(cut)
            idx += 1

    print(f"Saved {len(frames)} transparent PNG frame(s) to {output_dir}")

    if len(frames) > 1:
        duration_ms = max(40, int(1000 / max(1, fps)))
        webp_path = output_dir / f"{stem}_animated.webp"
        apng_path = output_dir / f"{stem}_animated.png"

        frames[0].save(
            webp_path,
            save_all=True,
            append_images=frames[1:],
            duration=duration_ms,
            loop=0,
            lossless=True,
            disposal=2,
        )
        frames[0].save(
            apng_path,
            save_all=True,
            append_images=frames[1:],
            duration=duration_ms,
            loop=0,
            disposal=2,
        )
        print(f"Exported animated WebP: {webp_path}")
        print(f"Exported animated APNG: {apng_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Discord Profile Sprite-Sheet Slicer & White-Cutout Pipeline")
    parser.add_argument("--input", required=True, type=Path, help="Path to 1:1 decoration or 2x2/3x3 sprite sheet")
    parser.add_argument("--output", default=Path("./profile_output"), type=Path, help="Output folder")
    parser.add_argument("--grid", type=int, choices=[1, 2, 3], default=3, help="Grid dimensions (1=1x1, 2=2x2, 3=3x3)")
    parser.add_argument("--fps", type=int, default=${defaultFps}, help="Playback FPS for animated WebP/APNG")
    parser.add_argument("--threshold", type=int, default=${defaultThreshold}, help="White cutout tolerance (0-120)")
    parser.add_argument("--no-feather", action="store_true", help="Disable anti-halo edge feathering")
    args = parser.parse_args()

    slice_and_export(
        input_path=args.input,
        output_dir=args.output,
        grid=args.grid,
        fps=args.fps,
        threshold=args.threshold,
        feather=not args.no_feather,
    )


if __name__ == "__main__":
    main()
`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
