import {
  AssetCategory,
  CatalogPromptItem,
  MASTER_SYSTEM_PROMPT,
  ProfileLoadout,
  UniverseId,
} from '../data/megaPackData';

export interface CatalogFilterOptions {
  universe: UniverseId | 'all';
  category: AssetCategory | 'all';
  searchQuery: string;
}

export function filterCatalogItems(
  items: CatalogPromptItem[],
  options: CatalogFilterOptions,
): CatalogPromptItem[] {
  const query = options.searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (options.universe !== 'all' && item.universe !== options.universe) {
      return false;
    }
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${item.title} ${item.prompt} ${item.vfxLabel} ${item.universe} ${item.category}`.toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });
}

export function buildFullPromptBundle(
  assetTitle: string,
  assetPrompt: string,
  systemPrompt: string = MASTER_SYSTEM_PROMPT,
): string {
  return [
    '=== SYSTEM INSTRUCTIONS (GOOGLE AI STUDIO) ===',
    systemPrompt.trim(),
    '',
    `=== ASSET PROMPT: ${assetTitle.trim()} ===`,
    assetPrompt.trim(),
  ].join('\n');
}

export function validateLoadoutLabel(label: string): { valid: boolean; error?: string } {
  const trimmed = label.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Enter a loadout name before saving.' };
  }
  if (trimmed.length > 48) {
    return { valid: false, error: 'Loadout name must be 48 characters or fewer.' };
  }
  return { valid: true };
}

export function sanitizeLoadouts(raw: unknown): ProfileLoadout[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter((entry): entry is ProfileLoadout => {
    if (typeof entry !== 'object' || entry === null) return false;
    const candidate = entry as Record<string, unknown>;
    return (
      typeof candidate.id === 'string' &&
      typeof candidate.label === 'string' &&
      typeof candidate.displayName === 'string' &&
      typeof candidate.frameId === 'string' &&
      typeof candidate.bannerId === 'string' &&
      typeof candidate.effectId === 'string'
    );
  });
}

export function isSafeWebImageUrl(
  rawUrl: string,
): { valid: boolean; normalizedUrl?: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'Paste an HTTPS image link first.' };
  }
  if (trimmed.length > 2048) {
    return { valid: false, error: 'Image link is too long.' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return {
        valid: false,
        error: 'Only secure https:// web image links are allowed.',
      };
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local')
    ) {
      return { valid: false, error: 'Please enter a public web image URL.' };
    }
    return { valid: true, normalizedUrl: parsed.toString() };
  } catch {
    return { valid: false, error: 'Enter a valid https:// web image URL.' };
  }
}

