import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  Film,
  Scissors,
  Search,
} from 'lucide-react';
import {
  ANIMATION_PROMPTS,
  ASSET_RULES,
  AssetCategory,
  MASTER_SYSTEM_PROMPT,
  UNIVERSE_CATALOG,
  UNIVERSES,
  UniverseId,
} from '../data/megaPackData';
import { buildFullPromptBundle, filterCatalogItems } from '../utils/catalogFilter';
import { CollectorBannerArt } from './CollectorBannerArt';
import { CollectorFrameArt } from './CollectorFrameArt';

interface PromptCatalogViewProps {
  onEquipAsset: (type: 'frame' | 'banner' | 'effect', id: string) => void;
  onOpenSlicerWithSample: (sampleId: string) => void;
  onNotify: (msg: string) => void;
}

export const PromptCatalogView: React.FC<PromptCatalogViewProps> = ({
  onEquipAsset,
  onOpenSlicerWithSample,
  onNotify,
}) => {
  const [selectedUniverse, setSelectedUniverse] = useState<UniverseId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSystemPrompt, setShowSystemPrompt] = useState<boolean>(false);

  const filteredItems = useMemo(
    () =>
      filterCatalogItems(UNIVERSE_CATALOG, {
        universe: selectedUniverse,
        category: selectedCategory,
        searchQuery,
      }),
    [selectedUniverse, selectedCategory, searchQuery],
  );

  const copyText = async (id: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onNotify(`Copied ${label}`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      onNotify('Clipboard unavailable in this browser context');
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#1E2330]">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-100">
            Master Prompts &amp; Asset Library
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            System instructions, 2x2 / 3x3 sprite-sheet animation loops, and production prompts tuned for dark Discord cards.
          </p>
        </div>
        <button
          type="button"
          onClick={() => copyText('master-system', MASTER_SYSTEM_PROMPT, 'Master System Prompt')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer shrink-0"
        >
          {copiedId === 'master-system' ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          <span>Copy Master System Prompt</span>
        </button>
      </div>

      {/* Part 1: Asset Rules + Collapsible Master System Prompt */}
      <section className="bg-[#13161E] border border-[#232836] rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-base text-slate-100">
              Part 1 · Pure-White Cutout &amp; Layout Rules
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Every 1:1 decoration and sprite sheet keeps an empty #FFFFFF inner circle and outer corners for instant PNG extraction.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSystemPrompt((v) => !v)}
            className="text-xs font-semibold text-[#38BDF8] hover:text-sky-300 transition-colors cursor-pointer"
          >
            {showSystemPrompt ? 'Hide System Instructions' : 'View Full System Instructions'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ASSET_RULES.map((rule) => (
            <div
              key={rule.index}
              className="rounded-xl p-3.5 bg-[#0E1016] border border-[#232836]"
            >
              <div className="text-[11px] font-mono text-[#38BDF8]">
                {rule.index} · {rule.ratio}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-100">{rule.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{rule.rule}</p>
            </div>
          ))}
        </div>

        {showSystemPrompt && (
          <pre className="p-4 rounded-xl bg-[#0B0D12] border border-[#232836] text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {MASTER_SYSTEM_PROMPT}
          </pre>
        )}
      </section>

      {/* Part 2: Sprite Sheet & Motion Loop Prompts */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-[#38BDF8]" />
          <h2 className="font-display font-bold text-lg text-slate-100">
            Part 2 · Sprite Sheet &amp; Motion Loop Prompts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ANIMATION_PROMPTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl p-4 bg-[#13161E] border border-[#232836]"
            >
              <div>
                <div className="text-[11px] font-mono text-slate-400">
                  {item.format} · {item.ratio}
                </div>
                <h3 className="mt-1 font-display font-bold text-sm text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 font-mono bg-[#0B0D12] border border-[#1E2330] rounded-lg p-3">
                  {item.prompt}
                </p>
              </div>

              <div className="mt-3.5 pt-3 border-t border-[#232836] flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      item.id,
                      buildFullPromptBundle(item.title, item.prompt),
                      item.title,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>Copy Bundle</span>
                </button>

                {item.linkedFrameId && (
                  <button
                    type="button"
                    onClick={() => onEquipAsset('frame', item.linkedFrameId!)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-[#1B202C] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                )}

                {item.sampleId && (
                  <button
                    type="button"
                    onClick={() => onOpenSlicerWithSample(item.sampleId!)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#38BDF8] hover:text-sky-300 hover:bg-[#1B202C] transition-colors cursor-pointer"
                  >
                    <Scissors className="w-3.5 h-3.5" />
                    <span>Test in Slicer</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Part 3: Full Asset & Banner Prompt Catalog */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h2 className="font-display font-bold text-lg text-slate-100">
            Part 3 · Complete Decoration &amp; Banner Catalog ({filteredItems.length})
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Spider-Verse, winter, Vice City..."
                aria-label="Search prompts"
                className="w-full sm:w-64 bg-[#13161E] border border-[#232836] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#5865F2]"
              />
            </div>

            <select
              aria-label="Filter by asset type"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as AssetCategory | 'all')}
              className="bg-[#13161E] border border-[#232836] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-[#5865F2]"
            >
              <option value="all">All Types</option>
              <option value="frame">Decorations (1:1)</option>
              <option value="banner">Banners (16:9)</option>
            </select>
          </div>
        </div>

        {/* Theme Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedUniverse('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedUniverse === 'all'
                ? 'bg-[#5865F2] text-white'
                : 'bg-[#13161E] border border-[#232836] text-slate-400 hover:text-slate-100'
            }`}
          >
            All Themes ({UNIVERSE_CATALOG.length})
          </button>
          {UNIVERSES.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setSelectedUniverse(u.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedUniverse === u.id
                  ? 'bg-[#5865F2] text-white'
                  : 'bg-[#13161E] border border-[#232836] text-slate-400 hover:text-slate-100'
              }`}
            >
              {u.shortName}
            </button>
          ))}
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl p-10 text-center bg-[#13161E] border border-[#232836]">
            <p className="text-sm text-slate-300">No prompts matched your current filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedUniverse('all');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-3 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const universeName =
                UNIVERSES.find((u) => u.id === item.universe)?.shortName ?? item.universe;

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl overflow-hidden bg-[#13161E] border border-[#232836]"
                >
                  <div>
                    {/* Visual Preview Header */}
                    {item.category === 'banner' ? (
                      <div className="h-32 w-full bg-[#0B0D12] overflow-hidden border-b border-[#232836]">
                        <CollectorBannerArt bannerId={item.id} className="w-full h-full" />
                      </div>
                    ) : (
                      <div className="h-32 w-full bg-[#0E1016] border-b border-[#232836] flex items-center justify-center">
                        <div className="w-24 h-24">
                          <CollectorFrameArt frameId={item.id} animated />
                        </div>
                      </div>
                    )}

                    <div className="p-4">
                      <div className="text-[11px] font-mono text-slate-400">
                        {universeName} · {item.ratio} · {item.vfxLabel}
                      </div>
                      <h3 className="mt-1 font-display font-bold text-sm text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-3">
                        {item.prompt}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[#232836] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          item.id,
                          buildFullPromptBundle(item.title, item.prompt),
                          item.title,
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>Copy Prompt</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onEquipAsset(item.category === 'banner' ? 'banner' : 'frame', item.id)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Equip in Studio</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
