import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Globe,
  Link2,
  Loader2,
  Pause,
  Play,
  Search,
  Shuffle,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ALL_BANNERS,
  ALL_FRAMES,
  AVATAR_PRESETS,
  PROFILE_COMBO_PRESETS,
  PROFILE_EFFECTS,
  ProfileComboPreset,
  ProfileLoadout,
  UNIVERSES,
  UniverseId,
} from '../data/megaPackData';
import {
  buildFullPromptBundle,
  isSafeWebImageUrl,
  validateLoadoutLabel,
} from '../utils/catalogFilter';
import { CollectorAvatarArt } from './CollectorAvatarArt';
import { CollectorBannerArt } from './CollectorBannerArt';
import { CollectorEffectOverlay } from './CollectorEffectOverlay';
import { CollectorFrameArt } from './CollectorFrameArt';

interface ProfileStudioViewProps {
  loadout: ProfileLoadout;
  onChangeLoadout: (next: ProfileLoadout) => void;
  savedLoadouts: ProfileLoadout[];
  onSaveLoadout: (label: string) => void;
  onDeleteSavedLoadout: (id: string) => void;
  onOpenCatalog: () => void;
  onNotify: (msg: string) => void;
}

type StudioTab = 'banners' | 'avatars' | 'websearch' | 'frames' | 'effects' | 'identity';

interface LiveWebResult {
  id: string;
  title: string;
  imageUrl: string;
  resolution: string;
  source: string;
}

const WEB_QUICK_SEARCHES = [
  'Avengers',
  'Spider-Man',
  'Star Wars',
  'Disney',
  'Batman',
  'Superman',
  'Harry Potter',
  'Anime',
] as const;

export const ProfileStudioView: React.FC<ProfileStudioViewProps> = ({
  loadout,
  onChangeLoadout,
  savedLoadouts,
  onSaveLoadout,
  onDeleteSavedLoadout,
  onOpenCatalog,
  onNotify,
}) => {
  const [studioTab, setStudioTab] = useState<StudioTab>('banners');
  const [universeFilter, setUniverseFilter] = useState<UniverseId | 'all'>('all');
  const [assetSearch, setAssetSearch] = useState<string>('');
  const [showAllCombos, setShowAllCombos] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [saveLabel, setSaveLabel] = useState<string>('');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Live Web Search & Direct URL Importer state
  const [webMode, setWebMode] = useState<'banners' | 'avatars'>('banners');
  const [webQuery, setWebQuery] = useState<string>('Avengers');
  const [webResults, setWebResults] = useState<LiveWebResult[]>([]);
  const [webLoading, setWebLoading] = useState<boolean>(false);
  const [webError, setWebError] = useState<string | null>(null);
  const [webHasSearched, setWebHasSearched] = useState<boolean>(false);
  const [pastedUrl, setPastedUrl] = useState<string>('');
  const [urlError, setUrlError] = useState<string | null>(null);

  const runLiveWebSearch = useCallback(
    async (queryToRun: string, modeToRun: 'banners' | 'avatars') => {
      const cleaned = queryToRun.trim();
      if (!cleaned) {
        setWebError('Enter a franchise or character name to search.');
        return;
      }
      setWebLoading(true);
      setWebError(null);
      setWebHasSearched(true);
      try {
        const res = await fetch(
          `/api/web-search?q=${encodeURIComponent(cleaned)}&mode=${encodeURIComponent(modeToRun)}`,
        );
        const data = (await res.json()) as { results?: LiveWebResult[]; error?: string };
        if (!res.ok) {
          setWebError(data.error ?? 'Web search is temporarily unavailable.');
          setWebResults([]);
          return;
        }
        setWebResults(Array.isArray(data.results) ? data.results : []);
      } catch {
        setWebError('Could not connect to live web search. Try again in a moment.');
        setWebResults([]);
      } finally {
        setWebLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (studioTab === 'websearch' && !webHasSearched) {
      void runLiveWebSearch('Avengers', 'banners');
    }
  }, [studioTab, webHasSearched, runLiveWebSearch]);

  const handleApplyPastedUrl = (target: 'banner' | 'avatar') => {
    const check = isSafeWebImageUrl(pastedUrl);
    if (!check.valid || !check.normalizedUrl) {
      setUrlError(check.error ?? 'Invalid HTTPS image URL.');
      return;
    }
    setUrlError(null);
    if (target === 'banner') {
      onChangeLoadout({
        ...loadout,
        customBannerUrl: check.normalizedUrl,
      });
      onNotify('Applied web image URL as profile banner');
    } else {
      onChangeLoadout({
        ...loadout,
        customAvatarUrl: check.normalizedUrl,
      });
      onNotify('Applied web image URL as profile avatar');
    }
    setPastedUrl('');
  };

  const totalCollectibles =
    ALL_BANNERS.length +
    AVATAR_PRESETS.length +
    ALL_FRAMES.length +
    PROFILE_EFFECTS.filter((e) => e.id !== 'none').length;

  const activeFrame = useMemo(
    () => ALL_FRAMES.find((f) => f.id === loadout.frameId) ?? ALL_FRAMES[0],
    [loadout.frameId],
  );
  const activeBanner = useMemo(
    () => ALL_BANNERS.find((b) => b.id === loadout.bannerId) ?? ALL_BANNERS[0],
    [loadout.bannerId],
  );
  const activeEffect = useMemo(
    () => PROFILE_EFFECTS.find((e) => e.id === loadout.effectId) ?? PROFILE_EFFECTS[0],
    [loadout.effectId],
  );
  const activeAvatar = useMemo(
    () => AVATAR_PRESETS.find((a) => a.id === loadout.avatarId) ?? AVATAR_PRESETS[0],
    [loadout.avatarId],
  );

  const query = assetSearch.trim().toLowerCase();

  const visibleBanners = useMemo(
    () =>
      ALL_BANNERS.filter((b) => {
        if (universeFilter !== 'all' && b.universe !== universeFilter) return false;
        if (!query) return true;
        return `${b.title} ${b.universe} ${b.vfxLabel}`.toLowerCase().includes(query);
      }),
    [universeFilter, query],
  );

  const visibleAvatars = useMemo(
    () =>
      AVATAR_PRESETS.filter((a) => {
        if (universeFilter !== 'all' && a.universe !== universeFilter) return false;
        if (!query) return true;
        return `${a.name} ${a.universe}`.toLowerCase().includes(query);
      }),
    [universeFilter, query],
  );

  const visibleFrames = useMemo(
    () =>
      ALL_FRAMES.filter((f) => {
        if (universeFilter !== 'all' && f.universe !== universeFilter) return false;
        if (!query) return true;
        return `${f.title} ${f.universe} ${f.vfxLabel}`.toLowerCase().includes(query);
      }),
    [universeFilter, query],
  );

  const visibleEffects = useMemo(
    () =>
      PROFILE_EFFECTS.filter((e) => {
        if (universeFilter !== 'all' && e.universe !== 'universal' && e.universe !== universeFilter) {
          return false;
        }
        if (!query) return true;
        return `${e.name} ${e.description} ${e.universe}`.toLowerCase().includes(query);
      }),
    [universeFilter, query],
  );

  const displayedCombos = useMemo(() => {
    const filtered =
      universeFilter === 'all'
        ? PROFILE_COMBO_PRESETS
        : PROFILE_COMBO_PRESETS.filter((c) => c.universe === universeFilter);
    return showAllCombos ? filtered : filtered.slice(0, 6);
  }, [universeFilter, showAllCombos]);

  const applyComboPreset = (combo: ProfileComboPreset) => {
    onChangeLoadout({
      ...loadout,
      label: combo.name,
      avatarId: combo.avatarId,
      customAvatarUrl: undefined,
      frameId: combo.frameId,
      bannerId: combo.bannerId,
      customBannerUrl: undefined,
      effectId: combo.effectId,
      displayName: combo.displayName,
      handle: combo.handle,
      statusText: combo.statusText,
      bio: combo.bio,
    });
    onNotify(`Loaded ${combo.name} preset`);
  };

  const handleRandomize = () => {
    const nextAvatar = AVATAR_PRESETS[Math.floor(Math.random() * AVATAR_PRESETS.length)];
    const nextFrame = ALL_FRAMES[Math.floor(Math.random() * ALL_FRAMES.length)];
    const nextBanner = ALL_BANNERS[Math.floor(Math.random() * ALL_BANNERS.length)];
    const nonEmptyEffects = PROFILE_EFFECTS.filter((e) => e.id !== 'none');
    const nextEffect = nonEmptyEffects[Math.floor(Math.random() * nonEmptyEffects.length)];

    onChangeLoadout({
      ...loadout,
      avatarId: nextAvatar.id,
      customAvatarUrl: undefined,
      frameId: nextFrame.id,
      bannerId: nextBanner.id,
      customBannerUrl: undefined,
      effectId: nextEffect.id,
    });
    onNotify('Randomized profile loadout');
  };

  const handleCopyActivePrompt = async () => {
    const combinedPrompt = [
      `Avatar Decoration (${activeFrame.title}):\n${activeFrame.prompt}`,
      `Profile Banner (${activeBanner.title}):\n${activeBanner.prompt}`,
      `Profile Effect (${activeEffect.name}): ${activeEffect.description}`,
    ].join('\n\n');
    const bundle = buildFullPromptBundle(
      `${activeFrame.title} + ${activeBanner.title}`,
      combinedPrompt,
    );
    try {
      await navigator.clipboard.writeText(bundle);
      setCopiedPrompt(true);
      onNotify('Copied active profile prompt bundle');
      window.setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      onNotify('Clipboard unavailable — open Prompt Catalog to copy manually');
    }
  };

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Please select a PNG, JPG, or WebP image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeLoadout({
          ...loadout,
          customAvatarUrl: reader.result,
        });
        onNotify('Applied custom avatar photo');
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLoadoutLabel(saveLabel);
    if (!validation.valid) {
      setSaveError(validation.error ?? 'Invalid name');
      return;
    }
    setSaveError(null);
    onSaveLoadout(saveLabel.trim());
    setSaveLabel('');
  };

  const cardSurfaceBg = loadout.cardTheme === 'graphite' ? 'bg-[#232732]' : 'bg-[#1E1F22]';
  const cardInsetBg = loadout.cardTheme === 'graphite' ? 'bg-[#1A1E28]' : 'bg-[#2B2D31]';
  const avatarRingBg = loadout.cardTheme === 'graphite' ? 'border-[#232732]' : 'border-[#1E1F22]';

  return (
    <div className="space-y-6">
      {/* Compact Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#1E2330]">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-100">
            Discord Profile Preview Studio
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            <span className="tabular-nums text-slate-200 font-medium">{totalCollectibles}</span> real web &amp; collector assets across{' '}
            <span className="tabular-nums text-slate-200 font-medium">{UNIVERSES.length}</span> universes · Avengers, Spider-Man, Star Wars, Disney, Batman, Superman &amp; live web search.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-[#13161E] border border-[#232836] text-slate-200 hover:bg-[#1B202C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-4 h-4" />
            <span>Randomize</span>
          </button>
          <button
            type="button"
            onClick={handleCopyActivePrompt}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-[#13161E] border border-[#232836] text-slate-200 hover:bg-[#1B202C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedPrompt ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedPrompt ? 'Copied' : 'Copy Prompt'}</span>
          </button>
        </div>
      </div>

      {/* Curated One-Click Profile Combos Strip */}
      <section aria-label="Curated Profile Combos">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <h2 className="text-xs font-semibold text-slate-300">
            Curated Franchise Combos <span className="text-slate-500 font-normal">· {PROFILE_COMBO_PRESETS.length} paired presets</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowAllCombos((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{showAllCombos ? 'Show Featured 6' : `Show All ${PROFILE_COMBO_PRESETS.length}`}</span>
            {showAllCombos ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {displayedCombos.map((combo) => {
            const isSelected =
              loadout.avatarId === combo.avatarId &&
              loadout.bannerId === combo.bannerId &&
              loadout.frameId === combo.frameId &&
              !loadout.customAvatarUrl &&
              !loadout.customBannerUrl;

            return (
              <button
                key={combo.id}
                type="button"
                onClick={() => applyComboPreset(combo)}
                className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#13161E] ${
                  isSelected
                    ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                    : 'border-[#232836] hover:border-[#394258]'
                }`}
              >
                <div className="relative h-14 w-full overflow-hidden bg-[#0E1016]">
                  <CollectorBannerArt bannerId={combo.bannerId} className="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13161E] via-transparent to-transparent" />
                  <div className="absolute bottom-1.5 left-2 w-8 h-8 rounded-full overflow-hidden border-2 border-[#13161E] bg-[#0B0D12]">
                    <CollectorAvatarArt avatarId={combo.avatarId} alt="" className="w-full h-full" />
                  </div>
                </div>
                <div className="px-2.5 py-2">
                  <div className="text-xs font-semibold text-slate-100 truncate">{combo.name}</div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">{combo.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Stage: Live Discord Profile Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="bg-[#13161E] border border-[#232836] rounded-2xl p-4 sm:p-5">
            {/* Live Discord Profile Card */}
            <article
              data-testid="discord-profile-card"
              style={{ ['--vfx-speed' as string]: speedMultiplier }}
              className={`relative mx-auto w-full max-w-[380px] rounded-[18px] overflow-hidden border border-[#2E313A] shadow-2xl ${cardSurfaceBg} ${
                isPlaying ? '' : 'vfx-paused'
              }`}
            >
              {/* Outer-Edge 9:16 Profile Effect Overlay */}
              <CollectorEffectOverlay effectId={loadout.effectId} animated={isPlaying} />

              {/* Ultra-Wide Banner Stage */}
              <div className="relative w-full aspect-[2.25/1] bg-[#0B0D12] overflow-hidden">
                <CollectorBannerArt
                  bannerId={loadout.bannerId}
                  customUrl={loadout.customBannerUrl}
                  className="w-full h-full"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Overlapping Avatar + Animated 1:1 Decoration Ring */}
              <div className="relative px-5 pb-5">
                <div className="relative -mt-14 w-[112px] h-[112px] z-10">
                  <div
                    className={`absolute inset-[15%] rounded-full overflow-hidden border-[5px] ${avatarRingBg}`}
                    style={{ backgroundColor: activeAvatar.fallbackBg }}
                  >
                    <CollectorAvatarArt
                      avatarId={loadout.avatarId}
                      customUrl={loadout.customAvatarUrl}
                      alt={loadout.displayName}
                      className="w-full h-full"
                    />
                  </div>

                  {/* Animated Decoration Ring */}
                  <div className="pointer-events-none absolute inset-0 z-10">
                    <CollectorFrameArt frameId={loadout.frameId} animated={isPlaying} />
                  </div>
                </div>

                {/* User Identity & Bio */}
                <div className="mt-2">
                  <h2 className="font-display font-bold text-xl text-slate-100 leading-snug">
                    {loadout.displayName}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {loadout.handle} · {loadout.statusText}
                  </p>

                  <div className={`mt-3.5 rounded-xl p-3.5 ${cardInsetBg} border border-white/[0.05]`}>
                    <div className="text-[11px] font-semibold text-slate-400 mb-1">
                      About Me
                    </div>
                    <p className="text-[13px] leading-relaxed text-slate-200">{loadout.bio}</p>
                  </div>

                  {/* Equipped Summary Line */}
                  <div className="mt-3.5 pt-3 border-t border-white/[0.06] text-[11px] text-slate-400 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Decoration</span>
                      <span className="text-slate-200 font-medium truncate">{activeFrame.title}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Banner</span>
                      <span className="text-slate-200 font-medium truncate">
                        {loadout.customBannerUrl ? 'Live Web Banner' : activeBanner.title}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Effect</span>
                      <span className="text-slate-200 font-medium truncate">{activeEffect.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Playback & Card Tone Controls */}
            <div className="mt-4 pt-4 border-t border-[#232836] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause VFX' : 'Play VFX'}</span>
                </button>
                <div className="inline-flex items-center rounded-lg border border-[#232836] bg-[#0E1016] p-0.5">
                  {[0.5, 1, 1.5, 2].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setSpeedMultiplier(spd)}
                      className={`px-2 py-1 rounded-md text-[11px] font-mono tabular-nums transition-colors cursor-pointer ${
                        speedMultiplier === spd
                          ? 'bg-[#5865F2] text-white'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="inline-flex items-center rounded-lg border border-[#232836] bg-[#0E1016] p-0.5">
                {(['obsidian', 'graphite'] as const).map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => onChangeLoadout({ ...loadout, cardTheme: theme })}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                      loadout.cardTheme === theme
                        ? 'bg-[#232A3A] text-slate-100'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Save Loadout Bar (localStorage) */}
          <div className="bg-[#13161E] border border-[#232836] rounded-2xl p-4">
            <form onSubmit={handleSaveSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={saveLabel}
                onChange={(e) => {
                  setSaveLabel(e.target.value);
                  if (saveError) setSaveError(null);
                }}
                placeholder="Save loadout name (e.g. Gotham Night)"
                aria-label="Loadout name"
                className="flex-1 min-w-0 bg-[#0B0D12] border border-[#232836] rounded-lg px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#5865F2]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer shrink-0"
              >
                <Bookmark className="w-4 h-4" />
                <span>Save</span>
              </button>
            </form>
            {saveError && <p className="mt-1.5 text-xs text-rose-400">{saveError}</p>}

            {savedLoadouts.length > 0 && (
              <div className="mt-3 pt-3 border-t border-[#232836] space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">
                  Saved Loadouts ({savedLoadouts.length})
                </div>
                <div className="divide-y divide-[#1E2330]">
                  {savedLoadouts.map((item) => (
                    <div
                      key={item.id}
                      className="py-2 flex items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onChangeLoadout({ ...item });
                          onNotify(`Loaded "${item.label}"`);
                        }}
                        className="text-left min-w-0 flex-1 hover:text-[#38BDF8] transition-colors cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-slate-200 truncate">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {item.displayName} · {item.savedAt ?? 'Saved'}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSavedLoadout(item.id)}
                        aria-label={`Delete ${item.label}`}
                        className="p-1.5 rounded-md text-slate-500 hover:text-rose-400 hover:bg-[#1B202C] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Workbench: 138+ Asset Pickers */}
        <div className="lg:col-span-7 bg-[#13161E] border border-[#232836] rounded-2xl p-4 sm:p-5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#232836]">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'banners', label: `Banners (${ALL_BANNERS.length})` },
                  { id: 'avatars', label: `Avatars (${AVATAR_PRESETS.length})` },
                  { id: 'websearch', label: 'Search Web' },
                  { id: 'frames', label: `Decorations (${ALL_FRAMES.length})` },
                  { id: 'effects', label: `Effects (${PROFILE_EFFECTS.length})` },
                  { id: 'identity', label: 'Identity' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStudioTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    studioTab === tab.id
                      ? 'bg-[#5865F2] text-white'
                      : 'bg-[#0E1016] text-slate-400 border border-[#232836] hover:text-slate-100'
                  }`}
                >
                  {tab.id === 'websearch' && <Globe className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenCatalog}
              className="text-xs font-medium text-[#38BDF8] hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Browse All Prompts
            </button>
          </div>

          {/* Search & 10-Universe Filter Bar */}
          {studioTab !== 'identity' && studioTab !== 'websearch' && (
            <div className="mt-4 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={assetSearch}
                  onChange={(e) => setAssetSearch(e.target.value)}
                  placeholder="Search Avengers, Batman, Superman, Star Wars, Disney, Hogwarts, Spider-Man..."
                  aria-label="Search collection assets"
                  className="w-full bg-[#0B0D12] border border-[#232836] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#5865F2]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUniverseFilter('all')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    universeFilter === 'all'
                      ? 'bg-[#232A3A] text-slate-100'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#191D28]'
                  }`}
                >
                  All 10 Universes
                </button>
                {UNIVERSES.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setUniverseFilter(u.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      universeFilter === u.id
                        ? 'bg-[#232A3A] text-slate-100'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-[#191D28]'
                    }`}
                  >
                    {u.shortName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB: BANNERS */}
          {studioTab === 'banners' && (
            <div className="mt-4">
              {visibleBanners.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  No banners matched "{assetSearch}".{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setUniverseFilter('all');
                      setAssetSearch('');
                    }}
                    className="text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[640px] overflow-y-auto pr-1">
                  {visibleBanners.map((banner) => {
                    const isSelected = !loadout.customBannerUrl && loadout.bannerId === banner.id;
                    const universeName =
                      UNIVERSES.find((u) => u.id === banner.universe)?.shortName ?? banner.universe;
                    return (
                      <button
                        key={banner.id}
                        type="button"
                        onClick={() =>
                          onChangeLoadout({
                            ...loadout,
                            bannerId: banner.id,
                            customBannerUrl: undefined,
                          })
                        }
                        className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#0E1016] ${
                          isSelected
                            ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                            : 'border-[#232836] hover:border-[#394258]'
                        }`}
                      >
                        <div className="relative aspect-[2.3/1] w-full overflow-hidden bg-[#0B0D12]">
                          <CollectorBannerArt bannerId={banner.id} className="w-full h-full" />
                        </div>
                        <div className="p-3">
                          <div className="text-xs font-semibold text-slate-100 truncate">
                            {banner.title}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                            {universeName} · {banner.vfxLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB: AVATARS */}
          {studioTab === 'avatars' && (
            <div className="mt-4 space-y-4">
              {visibleAvatars.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  No avatars matched "{assetSearch}".
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[560px] overflow-y-auto pr-1">
                  {visibleAvatars.map((avatar) => {
                    const isSelected = !loadout.customAvatarUrl && loadout.avatarId === avatar.id;
                    const universeName =
                      UNIVERSES.find((u) => u.id === avatar.universe)?.shortName ?? avatar.universe;
                    return (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() =>
                          onChangeLoadout({
                            ...loadout,
                            avatarId: avatar.id,
                            customAvatarUrl: undefined,
                          })
                        }
                        className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#0E1016] ${
                          isSelected
                            ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                            : 'border-[#232836] hover:border-[#394258]'
                        }`}
                      >
                        <div className="aspect-square w-full overflow-hidden bg-[#0B0D12]">
                          <CollectorAvatarArt
                            avatarId={avatar.id}
                            alt={avatar.name}
                            className="w-full h-full"
                          />
                        </div>
                        <div className="p-2.5">
                          <div className="text-xs font-semibold text-slate-100 truncate">
                            {avatar.name}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{universeName}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Custom Avatar Upload */}
              <div className="pt-4 border-t border-[#232836] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-200">Upload Your Own Avatar</div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Test any PNG, JPG, or WebP profile picture inside every animated frame.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Photo</span>
                  </button>
                  {loadout.customAvatarUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeLoadout({ ...loadout, customAvatarUrl: undefined })
                      }
                      className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: LIVE WEB SEARCH & DIRECT URL IMPORT */}
          {studioTab === 'websearch' && (
            <div className="mt-4 space-y-4">
              {/* Mode Switch + Live Query Form */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="inline-flex items-center rounded-lg border border-[#232836] bg-[#0E1016] p-0.5 self-start">
                  {(
                    [
                      { id: 'banners', label: 'Web Banners (16:9)' },
                      { id: 'avatars', label: 'Web Avatars' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setWebMode(m.id);
                        void runLiveWebSearch(webQuery, m.id);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        webMode === m.id
                          ? 'bg-[#5865F2] text-white'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void runLiveWebSearch(webQuery, webMode);
                  }}
                  className="flex-1 flex items-center gap-2"
                >
                  <div className="relative flex-1 min-w-0">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={webQuery}
                      onChange={(e) => setWebQuery(e.target.value)}
                      placeholder="Search live web (e.g. Iron Man, Darth Vader, Batman, Elsa...)"
                      aria-label="Search live web images"
                      className="w-full bg-[#0B0D12] border border-[#232836] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#5865F2]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={webLoading}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] disabled:opacity-60 transition-colors cursor-pointer shrink-0"
                  >
                    {webLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Globe className="w-3.5 h-3.5" />
                    )}
                    <span>Search</span>
                  </button>
                </form>
              </div>

              {/* Quick Franchise Searches */}
              <div className="flex flex-wrap items-center gap-1.5">
                {WEB_QUICK_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setWebQuery(term);
                      void runLiveWebSearch(term, webMode);
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      webQuery.toLowerCase() === term.toLowerCase()
                        ? 'bg-[#232A3A] text-slate-100'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-[#191D28]'
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results Grid */}
              {webError && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                  {webError}
                </div>
              )}

              {webLoading ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-xs text-slate-400">
                  <Loader2 className="w-5 h-5 animate-spin text-[#5865F2]" />
                  <span>Fetching real web {webMode} for &ldquo;{webQuery}&rdquo;...</span>
                </div>
              ) : webResults.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  No web {webMode} returned for &ldquo;{webQuery}&rdquo;. Try another franchise or character name.
                </div>
              ) : (
                <div
                  data-testid="web-search-results"
                  className={`grid gap-3 max-h-[460px] overflow-y-auto pr-1 ${
                    webMode === 'banners' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {webResults.map((item) => {
                    const isEquipped =
                      webMode === 'banners'
                        ? loadout.customBannerUrl === item.imageUrl
                        : loadout.customAvatarUrl === item.imageUrl;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          if (webMode === 'banners') {
                            onChangeLoadout({
                              ...loadout,
                              customBannerUrl: item.imageUrl,
                            });
                            onNotify(`Equipped live web banner (${item.title})`);
                          } else {
                            onChangeLoadout({
                              ...loadout,
                              customAvatarUrl: item.imageUrl,
                            });
                            onNotify(`Equipped live web avatar (${item.title})`);
                          }
                        }}
                        className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#0E1016] ${
                          isEquipped
                            ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                            : 'border-[#232836] hover:border-[#394258]'
                        }`}
                      >
                        <div
                          className={`relative w-full overflow-hidden bg-[#0B0D12] ${
                            webMode === 'banners' ? 'aspect-[2.3/1]' : 'aspect-square'
                          }`}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${
                              webMode === 'avatars' ? 'object-top' : 'object-center'
                            } group-hover:scale-[1.03] transition-transform duration-300`}
                          />
                        </div>
                        <div className="p-2.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-slate-100 truncate">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {item.source} · {item.resolution}
                            </div>
                          </div>
                          {isEquipped && <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Direct HTTPS Image URL Importer */}
              <div className="pt-4 border-t border-[#232836] space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <Link2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Paste Direct Web Image URL</span>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="url"
                    value={pastedUrl}
                    onChange={(e) => {
                      setPastedUrl(e.target.value);
                      if (urlError) setUrlError(null);
                    }}
                    placeholder="https://... (direct PNG, JPG, or WebP link)"
                    aria-label="Direct HTTPS image URL"
                    className="flex-1 min-w-0 bg-[#0B0D12] border border-[#232836] rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#5865F2]"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleApplyPastedUrl('banner')}
                      className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Use as Banner
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyPastedUrl('avatar')}
                      className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Use as Avatar
                    </button>
                  </div>
                </div>
                {urlError && <p className="text-xs text-rose-400">{urlError}</p>}
              </div>
            </div>
          )}

          {/* TAB: AVATAR DECORATIONS (FRAMES) */}
          {studioTab === 'frames' && (
            <div className="mt-4">
              {visibleFrames.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  No decorations matched "{assetSearch}".
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[640px] overflow-y-auto pr-1">
                  {visibleFrames.map((frame) => {
                    const isSelected = loadout.frameId === frame.id;
                    const universeName =
                      UNIVERSES.find((u) => u.id === frame.universe)?.shortName ?? frame.universe;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => onChangeLoadout({ ...loadout, frameId: frame.id })}
                        className={`text-left rounded-xl p-3 border transition-all cursor-pointer bg-[#0E1016] ${
                          isSelected
                            ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                            : 'border-[#232836] hover:border-[#394258]'
                        }`}
                      >
                        <div className="mx-auto w-24 h-24 relative">
                          <div className="absolute inset-[16%] rounded-full overflow-hidden opacity-85">
                            <CollectorAvatarArt
                              avatarId={loadout.avatarId}
                              customUrl={loadout.customAvatarUrl}
                              alt=""
                              className="w-full h-full"
                            />
                          </div>
                          <CollectorFrameArt frameId={frame.id} animated={isPlaying} />
                        </div>
                        <div className="mt-2.5">
                          <div className="text-xs font-semibold text-slate-100 truncate">
                            {frame.title}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate mt-0.5">
                            {universeName} · {frame.vfxLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB: PROFILE EFFECTS */}
          {studioTab === 'effects' && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
              {visibleEffects.map((effect) => {
                const isSelected = loadout.effectId === effect.id;
                const universeName =
                  effect.universe === 'universal'
                    ? 'Universal'
                    : (UNIVERSES.find((u) => u.id === effect.universe)?.shortName ?? effect.universe);
                return (
                  <button
                    key={effect.id}
                    type="button"
                    onClick={() => onChangeLoadout({ ...loadout, effectId: effect.id })}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer bg-[#0E1016] ${
                      isSelected
                        ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                        : 'border-[#232836] hover:border-[#394258]'
                    }`}
                  >
                    <div className="text-[11px] text-slate-500">{universeName}</div>
                    <div className="text-sm font-semibold text-slate-100 mt-0.5">{effect.name}</div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {effect.description}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAB: IDENTITY */}
          {studioTab === 'identity' && (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="profile-display-name"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Display Name
                  </label>
                  <input
                    id="profile-display-name"
                    type="text"
                    value={loadout.displayName}
                    onChange={(e) =>
                      onChangeLoadout({ ...loadout, displayName: e.target.value })
                    }
                    className="w-full bg-[#0B0D12] border border-[#232836] rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-[#5865F2]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="profile-handle"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Username Handle
                  </label>
                  <input
                    id="profile-handle"
                    type="text"
                    value={loadout.handle}
                    onChange={(e) =>
                      onChangeLoadout({ ...loadout, handle: e.target.value })
                    }
                    className="w-full bg-[#0B0D12] border border-[#232836] rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-[#5865F2]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-status"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  Custom Status
                </label>
                <input
                  id="profile-status"
                  type="text"
                  value={loadout.statusText}
                  onChange={(e) =>
                    onChangeLoadout({ ...loadout, statusText: e.target.value })
                  }
                  className="w-full bg-[#0B0D12] border border-[#232836] rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-[#5865F2]"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-bio"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  About Me Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  value={loadout.bio}
                  onChange={(e) =>
                    onChangeLoadout({ ...loadout, bio: e.target.value })
                  }
                  className="w-full bg-[#0B0D12] border border-[#232836] rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-[#5865F2]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
