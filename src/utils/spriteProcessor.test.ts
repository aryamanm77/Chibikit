import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSpriteCells,
  cutoutWhiteBackground,
  generateSpriteCssSnippet,
  slicePixelBuffer,
} from './spriteProcessor';

/**
 * Helper: builds a 9x9 solid white (#FFFFFF) canvas with a red square ring
 * around x=2..6, y=2..6, and a pure white enclosed dot at (3,2) inside the red ring
 * plus a pure white center at (4,4).
 */
function createMockRingImage(): Uint8ClampedArray {
  const size = 9;
  const buf = new Uint8ClampedArray(size * size * 4);

  // Fill entire image with solid pure white (#FFFFFF, alpha 255)
  for (let i = 0; i < size * size; i++) {
    buf[i * 4] = 255;
    buf[i * 4 + 1] = 255;
    buf[i * 4 + 2] = 255;
    buf[i * 4 + 3] = 255;
  }

  // Draw thick red ring (x in 1..7, y in 1..7) excluding inner center (x in 3..5, y in 3..5)
  for (let y = 1; y <= 7; y++) {
    for (let x = 1; x <= 7; x++) {
      const inInnerHole = x >= 3 && x <= 5 && y >= 3 && y <= 5;
      if (!inInnerHole) {
        const idx = (y * size + x) * 4;
        buf[idx] = 220;
        buf[idx + 1] = 38;
        buf[idx + 2] = 38;
        buf[idx + 3] = 255;
      }
    }
  }

  // Add an enclosed pure-white polka dot at (2,2) completely surrounded by red
  // Wait: at (2,2) neighbors are (1,2), (3,2), (2,1), (2,3) — all red!
  const dotIdx = (2 * size + 2) * 4;
  buf[dotIdx] = 255;
  buf[dotIdx + 1] = 255;
  buf[dotIdx + 2] = 255;
  buf[dotIdx + 3] = 255;

  return buf;
}

test('flood-fill white cutout clears outer corners and inner center while preserving enclosed white polka dot', () => {
  const buf = createMockRingImage();
  const result = cutoutWhiteBackground(buf, 9, 9, {
    threshold: 20,
    mode: 'flood-fill',
    featherEdges: false,
  });

  // Outer corner (0,0) must be transparent
  assert.equal(result.pixels[3], 0);
  // Inner center (4,4) must be transparent
  assert.equal(result.pixels[(4 * 9 + 4) * 4 + 3], 0);
  // Red ring pixel (1,1) must remain opaque
  assert.equal(result.pixels[(1 * 9 + 1) * 4 + 3], 255);
  // Enclosed white polka dot (2,2) inside the red ring MUST remain opaque!
  assert.equal(result.pixels[(2 * 9 + 2) * 4 + 3], 255);
});

test('global white cutout clears all near-white pixels including enclosed white dots', () => {
  const buf = createMockRingImage();
  const result = cutoutWhiteBackground(buf, 9, 9, {
    threshold: 20,
    mode: 'global',
    featherEdges: false,
  });

  // Outer corner, inner center, AND enclosed white polka dot (2,2) are transparent
  assert.equal(result.pixels[3], 0);
  assert.equal(result.pixels[(4 * 9 + 4) * 4 + 3], 0);
  assert.equal(result.pixels[(2 * 9 + 2) * 4 + 3], 0);
  // Red ring pixel stays opaque
  assert.equal(result.pixels[(1 * 9 + 1) * 4 + 3], 255);
});

test('computeSpriteCells produces uniform 2x2 and 3x3 grid coordinates', () => {
  const cells2 = computeSpriteCells(200, 200, 2);
  assert.equal(cells2.length, 4);
  assert.deepEqual(cells2[3], {
    index: 3,
    row: 1,
    col: 1,
    x: 100,
    y: 100,
    width: 100,
    height: 100,
  });

  const cells3 = computeSpriteCells(300, 300, 3);
  assert.equal(cells3.length, 9);
  assert.equal(cells3[8].x, 200);
  assert.equal(cells3[8].y, 200);
});

test('slicePixelBuffer copies exact quadrant colors into 4 sliced cells', () => {
  // 2x2 pixel buffer where each pixel is a distinct quadrant color
  const pixels = new Uint8ClampedArray([
    255, 0, 0, 255,   // top-left: red
    0, 255, 0, 255,   // top-right: green
    0, 0, 255, 255,   // bottom-left: blue
    255, 255, 0, 255, // bottom-right: yellow
  ]);

  const sliced = slicePixelBuffer(pixels, 2, 2, 2);
  assert.equal(sliced.length, 4);
  assert.deepEqual(Array.from(sliced[0].pixels), [255, 0, 0, 255]);
  assert.deepEqual(Array.from(sliced[1].pixels), [0, 255, 0, 255]);
  assert.deepEqual(Array.from(sliced[2].pixels), [0, 0, 255, 255]);
  assert.deepEqual(Array.from(sliced[3].pixels), [255, 255, 0, 255]);
});

test('generateSpriteCssSnippet produces valid steps() animation', () => {
  const css = generateSpriteCssSnippet(3, 9, 128);
  assert.match(css, /steps\(9\)/);
  assert.match(css, /1\.00s/);
  assert.match(css, /-1152px/);
});
