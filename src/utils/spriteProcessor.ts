export type SpriteGridSize = 1 | 2 | 3;
export type CutoutMode = 'flood-fill' | 'global';

export interface CutoutOptions {
  /** Tolerance from pure white (#FFFFFF) per RGB channel (0-120). */
  threshold: number;
  /** 'flood-fill' removes outer corners + inner 65% circle white; 'global' keys out all near-white pixels. */
  mode: CutoutMode;
  /** Softens 1px border fringe next to removed white pixels to reduce white halos. */
  featherEdges: boolean;
}

export interface SpriteCellRect {
  index: number;
  row: number;
  col: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CutoutResult {
  pixels: Uint8ClampedArray;
  transparentCount: number;
  totalPixels: number;
  transparencyPercent: number;
}

export function isNearWhite(
  r: number,
  g: number,
  b: number,
  a: number,
  threshold: number,
): boolean {
  if (a === 0) return true;
  const minVal = Math.max(0, 255 - threshold);
  return r >= minVal && g >= minVal && b >= minVal;
}

/**
 * Removes solid pure white (#FFFFFF) backgrounds from an RGBA pixel buffer.
 * In 'flood-fill' mode, seeds BFS from all 4 outer corners AND the center pixel
 * (the empty inner 65% avatar circle) so enclosed white highlights/eyes/clouds
 * inside the decorative frame remain opaque.
 */
export function cutoutWhiteBackground(
  sourcePixels: Uint8ClampedArray,
  width: number,
  height: number,
  options: CutoutOptions,
): CutoutResult {
  const totalPixels = width * height;
  const output = new Uint8ClampedArray(sourcePixels);
  const removedMask = new Uint8Array(totalPixels);
  const threshold = Math.max(0, Math.min(120, options.threshold));

  if (options.mode === 'global') {
    for (let i = 0; i < totalPixels; i++) {
      const idx = i * 4;
      if (isNearWhite(output[idx], output[idx + 1], output[idx + 2], output[idx + 3], threshold)) {
        output[idx + 3] = 0;
        removedMask[i] = 1;
      }
    }
  } else {
    const visited = new Uint8Array(totalPixels);
    const queue = new Int32Array(totalPixels);
    let head = 0;
    let tail = 0;

    const tryEnqueue = (x: number, y: number) => {
      if (x < 0 || x >= width || y < 0 || y >= height) return;
      const p = y * width + x;
      if (visited[p]) return;
      const idx = p * 4;
      if (isNearWhite(output[idx], output[idx + 1], output[idx + 2], output[idx + 3], threshold)) {
        visited[p] = 1;
        queue[tail++] = p;
      }
    };

    // Seed all 4 outer corners + edge midpoints + exact inner circle center
    tryEnqueue(0, 0);
    tryEnqueue(width - 1, 0);
    tryEnqueue(0, height - 1);
    tryEnqueue(width - 1, height - 1);
    tryEnqueue(Math.floor(width / 2), 0);
    tryEnqueue(Math.floor(width / 2), height - 1);
    tryEnqueue(0, Math.floor(height / 2));
    tryEnqueue(width - 1, Math.floor(height / 2));
    tryEnqueue(Math.floor(width / 2), Math.floor(height / 2));

    while (head < tail) {
      const p = queue[head++];
      removedMask[p] = 1;
      output[p * 4 + 3] = 0;

      const x = p % width;
      const y = (p - x) / width;
      if (x > 0) tryEnqueue(x - 1, y);
      if (x + 1 < width) tryEnqueue(x + 1, y);
      if (y > 0) tryEnqueue(x, y - 1);
      if (y + 1 < height) tryEnqueue(x, y + 1);
    }
  }

  // Optional 1-pass anti-halo edge feathering
  if (options.featherEdges) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const p = y * width + x;
        if (removedMask[p]) continue;
        const idx = p * 4;
        if (output[idx + 3] === 0) continue;

        let touchesTransparent = false;
        if (x > 0 && removedMask[p - 1]) touchesTransparent = true;
        else if (x + 1 < width && removedMask[p + 1]) touchesTransparent = true;
        else if (y > 0 && removedMask[p - width]) touchesTransparent = true;
        else if (y + 1 < height && removedMask[p + width]) touchesTransparent = true;

        if (touchesTransparent) {
          const lum = (output[idx] + output[idx + 1] + output[idx + 2]) / 3;
          if (lum > 180) {
            const factor = Math.max(0.25, 1 - (lum - 180) / 95);
            output[idx + 3] = Math.round(output[idx + 3] * factor);
          }
        }
      }
    }
  }

  let transparentCount = 0;
  for (let i = 0; i < totalPixels; i++) {
    if (output[i * 4 + 3] === 0) {
      transparentCount++;
    }
  }

  const transparencyPercent =
    totalPixels > 0 ? Math.round((transparentCount / totalPixels) * 1000) / 10 : 0;

  return {
    pixels: output,
    transparentCount,
    totalPixels,
    transparencyPercent,
  };
}

export function computeSpriteCells(
  width: number,
  height: number,
  grid: SpriteGridSize,
): SpriteCellRect[] {
  const cellWidth = Math.floor(width / grid);
  const cellHeight = Math.floor(height / grid);
  const cells: SpriteCellRect[] = [];

  let index = 0;
  for (let row = 0; row < grid; row++) {
    for (let col = 0; col < grid; col++) {
      cells.push({
        index,
        row,
        col,
        x: col * cellWidth,
        y: row * cellHeight,
        width: cellWidth,
        height: cellHeight,
      });
      index++;
    }
  }

  return cells;
}

export function slicePixelBuffer(
  sourcePixels: Uint8ClampedArray,
  width: number,
  height: number,
  grid: SpriteGridSize,
): Array<{ rect: SpriteCellRect; pixels: Uint8ClampedArray }> {
  const cells = computeSpriteCells(width, height, grid);
  return cells.map((rect) => {
    const cellPixels = new Uint8ClampedArray(rect.width * rect.height * 4);
    for (let row = 0; row < rect.height; row++) {
      const srcOffset = ((rect.y + row) * width + rect.x) * 4;
      const dstOffset = row * rect.width * 4;
      cellPixels.set(sourcePixels.subarray(srcOffset, srcOffset + rect.width * 4), dstOffset);
    }
    return { rect, pixels: cellPixels };
  });
}

export function generateSpriteCssSnippet(
  grid: SpriteGridSize,
  fps: number,
  frameSizePx: number = 128,
): string {
  const totalFrames = grid * grid;
  const durationSec = (totalFrames / Math.max(1, fps)).toFixed(2);
  const stripWidth = totalFrames * frameSizePx;

  return `/* Ready-to-use CSS Sprite Loop (${grid}x${grid} -> ${totalFrames} frames @ ${fps} FPS) */
.chibi-avatar-sprite {
  width: ${frameSizePx}px;
  height: ${frameSizePx}px;
  background-image: url('./chibi_frame_strip.png');
  background-size: ${stripWidth}px ${frameSizePx}px;
  background-repeat: no-repeat;
  animation: chibi-sprite-loop ${durationSec}s steps(${totalFrames}) infinite;
  pointer-events: none;
}

@keyframes chibi-sprite-loop {
  from { background-position: 0px 0px; }
  to   { background-position: -${stripWidth}px 0px; }
}`;
}
