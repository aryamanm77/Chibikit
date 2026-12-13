import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_BANNERS,
  ALL_FRAMES,
  AVATAR_PRESETS,
  DEFAULT_LOADOUT,
  PROFILE_COMBO_PRESETS,
  PROFILE_EFFECTS,
  UNIVERSE_CATALOG,
  UNIVERSES,
} from '../data/megaPackData';
import {
  buildFullPromptBundle,
  filterCatalogItems,
  isSafeWebImageUrl,
  sanitizeLoadouts,
  validateLoadoutLabel,
} from './catalogFilter';
import {
  generateDemoPreviewHtml,
  generateProfileAnimationsCss,
  generatePythonPipelineScript,
} from './codeExportGenerators';

test('collection pack ships 200+ local downloaded web & attached collectibles across 10 universes and 20 combos', () => {
  assert.equal(UNIVERSES.length, 10);
  assert.equal(PROFILE_COMBO_PRESETS.length, 20);
  assert.ok(ALL_BANNERS.length >= 70, `Expected >=70 banners, got ${ALL_BANNERS.length}`);
  assert.ok(ALL_FRAMES.length >= 40, `Expected >=40 frames, got ${ALL_FRAMES.length}`);
  assert.ok(AVATAR_PRESETS.length >= 85, `Expected >=85 avatars, got ${AVATAR_PRESETS.length}`);
  assert.ok(PROFILE_EFFECTS.length >= 12, `Expected >=12 effects, got ${PROFILE_EFFECTS.length}`);

  const totalCollectibles =
    ALL_BANNERS.length +
    ALL_FRAMES.length +
    AVATAR_PRESETS.length +
    PROFILE_EFFECTS.filter((e) => e.id !== 'none').length;
  assert.ok(totalCollectibles >= 200, `Expected 200+ total collectibles, got ${totalCollectibles}`);

  // Verify every banner and avatar points to a local downloaded file in public/ (no external links)
  for (const banner of ALL_BANNERS) {
    assert.ok(
      typeof banner.bannerImage === 'string' &&
        (banner.bannerImage.startsWith('/assets/web/banners/') ||
          banner.bannerImage.startsWith('/assets/aistudio/')),
      `Banner ${banner.id} must use a local downloaded file path, got ${banner.bannerImage}`,
    );
    const diskPath = path.resolve('public', banner.bannerImage.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing local banner file on disk: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 512, `Banner file too small: ${diskPath}`);
  }
  for (const avatar of AVATAR_PRESETS) {
    assert.ok(
      typeof avatar.src === 'string' &&
        (avatar.src.startsWith('/assets/web/avatars/') ||
          avatar.src.startsWith('/assets/aistudio/')),
      `Avatar ${avatar.id} must use a local downloaded file path, got ${avatar.src}`,
    );
    const diskPath = path.resolve('public', avatar.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing local avatar file on disk: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 512, `Avatar file too small: ${diskPath}`);
  }
});

test('every curated combo preset resolves to valid avatar, banner, frame, and effect IDs', () => {
  const bannerIds = new Set(ALL_BANNERS.map((b) => b.id));
  const avatarIds = new Set(AVATAR_PRESETS.map((a) => a.id));
  const frameIds = new Set(ALL_FRAMES.map((f) => f.id));
  const effectIds = new Set(PROFILE_EFFECTS.map((e) => e.id));

  for (const combo of PROFILE_COMBO_PRESETS) {
    assert.ok(avatarIds.has(combo.avatarId), `Missing avatar ${combo.avatarId} in ${combo.id}`);
    assert.ok(bannerIds.has(combo.bannerId), `Missing banner ${combo.bannerId} in ${combo.id}`);
    assert.ok(frameIds.has(combo.frameId), `Missing frame ${combo.frameId} in ${combo.id}`);
    assert.ok(effectIds.has(combo.effectId), `Missing effect ${combo.effectId} in ${combo.id}`);
  }
});

test('filterCatalogItems filters across Avengers, Batman, Superman, Star Wars, Disney, and WB', () => {
  const batmanItems = filterCatalogItems(UNIVERSE_CATALOG, {
    universe: 'batman',
    category: 'all',
    searchQuery: '',
  });
  assert.ok(batmanItems.length >= 10);
  assert.ok(batmanItems.every((item) => item.universe === 'batman'));

  const supermanBanners = filterCatalogItems(UNIVERSE_CATALOG, {
    universe: 'superman',
    category: 'banner',
    searchQuery: '',
  });
  assert.ok(supermanBanners.length >= 6);
  assert.ok(supermanBanners.every((item) => item.universe === 'superman'));

  const starWarsFrames = filterCatalogItems(UNIVERSE_CATALOG, {
    universe: 'starwars',
    category: 'frame',
    searchQuery: 'beskar',
  });
  assert.equal(starWarsFrames.length, 1);
  assert.equal(starWarsFrames[0].id, 'frame-beskar-ring');
});

test('isSafeWebImageUrl accepts valid https links and blocks unsafe or local URLs', () => {
  assert.equal(
    isSafeWebImageUrl('https://th.wallhaven.cc/lg/g7/g7leed.jpg').valid,
    true,
  );
  assert.equal(isSafeWebImageUrl('javascript:alert(1)').valid, false);
  assert.equal(isSafeWebImageUrl('data:image/svg+xml,<svg/>').valid, false);
  assert.equal(isSafeWebImageUrl('http://example.com/pic.jpg').valid, false);
  assert.equal(isSafeWebImageUrl('https://localhost/secret.png').valid, false);
  assert.equal(isSafeWebImageUrl('   ').valid, false);
});

test('buildFullPromptBundle includes system instructions and asset prompt', () => {
  const bundle = buildFullPromptBundle('Gotham Signal', 'Rainy midnight skyline');
  assert.ok(bundle.includes('SYSTEM INSTRUCTIONS'));
  assert.ok(bundle.includes('Gotham Signal'));
  assert.ok(bundle.includes('Rainy midnight skyline'));
});

test('validateLoadoutLabel rejects empty and overly long names', () => {
  assert.equal(validateLoadoutLabel('   ').valid, false);
  assert.equal(validateLoadoutLabel('A'.repeat(49)).valid, false);
  assert.equal(validateLoadoutLabel('Gotham Watch').valid, true);
});

test('sanitizeLoadouts drops malformed entries and keeps valid loadouts', () => {
  const cleaned = sanitizeLoadouts([
    null,
    { id: 'bad' },
    DEFAULT_LOADOUT,
  ]);
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].id, DEFAULT_LOADOUT.id);
});

test('code export generators produce valid CSS, HTML, and Python pipeline content', () => {
  const css = generateProfileAnimationsCss();
  const html = generateDemoPreviewHtml(DEFAULT_LOADOUT);
  const py = generatePythonPipelineScript(28, 9);

  assert.ok(css.includes('@keyframes vfx-orbit-cw'));
  assert.ok(html.includes(DEFAULT_LOADOUT.displayName));
  assert.ok(py.includes('def cutout_white_floodfill'));
});
