import React, { useEffect, useState } from 'react';
import {
  Code2,
  Download,
  Layers,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  ALL_BANNERS,
  ALL_FRAMES,
  DEFAULT_LOADOUT,
  ProfileLoadout,
} from './data/megaPackData';
import { sanitizeLoadouts } from './utils/catalogFilter';
import { ProfileStudioView } from './components/ProfileStudioView';
import { PromptCatalogView } from './components/PromptCatalogView';
import { SpriteSlicerView } from './components/SpriteSlicerView';
import { CodeExportView } from './components/CodeExportView';

type ActiveTab = 'studio' | 'catalog' | 'slicer' | 'export';

const STORAGE_CURRENT_KEY = 'chibikit_current_loadout_v3';
const STORAGE_SAVED_KEY = 'chibikit_saved_loadouts_v2';

function loadInitialLoadout(): ProfileLoadout {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_KEY);
    if (!raw) return DEFAULT_LOADOUT;
    const parsed = JSON.parse(raw) as Partial<ProfileLoadout>;
    if (
      typeof parsed.frameId === 'string' &&
      typeof parsed.bannerId === 'string' &&
      typeof parsed.effectId === 'string'
    ) {
      return {
        ...DEFAULT_LOADOUT,
        ...parsed,
        cardTheme: parsed.cardTheme === 'graphite' ? 'graphite' : 'obsidian',
      };
    }
  } catch {
    // Ignore storage read failures
  }
  return DEFAULT_LOADOUT;
}

function loadSavedLoadouts(): ProfileLoadout[] {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    if (!raw) return [];
    return sanitizeLoadouts(JSON.parse(raw));
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('studio');
  const [loadout, setLoadout] = useState<ProfileLoadout>(loadInitialLoadout);
  const [savedLoadouts, setSavedLoadouts] = useState<ProfileLoadout[]>(loadSavedLoadouts);
  const [slicerSampleId, setSlicerSampleId] = useState<string>('spider-glitch-3x3');
  const [slicerThreshold, setSlicerThreshold] = useState<number>(28);
  const [slicerFps, setSlicerFps] = useState<number>(9);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENT_KEY, JSON.stringify(loadout));
    } catch {
      // Ignore quota errors
    }
  }, [loadout]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedLoadouts));
    } catch {
      // Ignore quota errors
    }
  }, [savedLoadouts]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleSaveLoadout = (label: string) => {
    const entry: ProfileLoadout = {
      ...loadout,
      id: `saved-${Date.now()}`,
      label,
      savedAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    };
    setSavedLoadouts((prev) => [entry, ...prev].slice(0, 12));
    showToast(`Saved "${label}" to local loadouts`);
  };

  const handleDeleteSavedLoadout = (id: string) => {
    setSavedLoadouts((prev) => prev.filter((item) => item.id !== id));
    showToast('Removed saved loadout');
  };

  const handleEquipFromCatalog = (type: 'frame' | 'banner' | 'effect', id: string) => {
    setLoadout((prev) => ({
      ...prev,
      frameId: type === 'frame' ? id : prev.frameId,
      bannerId: type === 'banner' ? id : prev.bannerId,
      customBannerUrl: type === 'banner' ? undefined : prev.customBannerUrl,
      effectId: type === 'effect' ? id : prev.effectId,
    }));
    setActiveTab('studio');
    const title =
      type === 'frame'
        ? ALL_FRAMES.find((f) => f.id === id)?.title
        : type === 'banner'
          ? ALL_BANNERS.find((b) => b.id === id)?.title
          : 'Profile Effect';
    showToast(`Equipped ${title ?? id} in Studio`);
  };

  const handleOpenSlicerWithSample = (sampleId: string) => {
    setSlicerSampleId(sampleId);
    setActiveTab('slicer');
  };

  const navItems: Array<{ id: ActiveTab; label: string; mobileLabel: string; icon: React.ReactNode }> = [
    { id: 'studio', label: 'Profile Studio', mobileLabel: 'Studio', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'catalog', label: 'Prompt Catalog', mobileLabel: 'Catalog', icon: <Layers className="w-4 h-4" /> },
    { id: 'slicer', label: 'Sprite Slicer', mobileLabel: 'Slicer', icon: <Scissors className="w-4 h-4" /> },
    { id: 'export', label: 'Code Export', mobileLabel: 'Export', icon: <Code2 className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#E6E9F0] flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-[#0B0D12]/95 backdrop-blur-md border-b border-[#1E2330]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left Zone: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('studio')}
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5865F2] rounded-lg"
          >
            <span className="w-8 h-8 rounded-lg bg-[#5865F2] flex items-center justify-center text-white font-display font-bold text-sm tracking-tight">
              CK
            </span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-[15px] tracking-tight text-slate-100">
                ChibiKit Studio
              </span>
              <span className="hidden sm:block text-[11px] text-slate-400">
                Discord Profile &amp; VFX Workbench
              </span>
            </span>
          </button>

          {/* Center Zone: 4 Navigation Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1F2C] text-slate-100 border border-[#2C3448]'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-[#13161E] border border-transparent'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Zone: Single Primary CTA */}
          <button
            type="button"
            onClick={() => setActiveTab('export')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export Mega Pack</span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Bar (4-Column Clean Grid) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden sticky top-16 z-30 bg-[#0F1219] border-b border-[#1E2330] px-3 py-2"
      >
        <div className="grid grid-cols-4 gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#5865F2] text-white'
                    : 'text-slate-400 hover:bg-[#171B26] hover:text-slate-100'
                }`}
              >
                {item.icon}
                <span>{item.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'studio' && (
          <ProfileStudioView
            loadout={loadout}
            onChangeLoadout={setLoadout}
            savedLoadouts={savedLoadouts}
            onSaveLoadout={handleSaveLoadout}
            onDeleteSavedLoadout={handleDeleteSavedLoadout}
            onOpenCatalog={() => setActiveTab('catalog')}
            onNotify={showToast}
          />
        )}

        {activeTab === 'catalog' && (
          <PromptCatalogView
            onEquipAsset={handleEquipFromCatalog}
            onOpenSlicerWithSample={handleOpenSlicerWithSample}
            onNotify={showToast}
          />
        )}

        {activeTab === 'slicer' && (
          <SpriteSlicerView
            initialSampleId={slicerSampleId}
            threshold={slicerThreshold}
            fps={slicerFps}
            onThresholdChange={setSlicerThreshold}
            onFpsChange={setSlicerFps}
            onNotify={showToast}
          />
        )}

        {activeTab === 'export' && (
          <CodeExportView
            loadout={loadout}
            slicerThreshold={slicerThreshold}
            slicerFps={slicerFps}
            onNotify={showToast}
          />
        )}
      </main>

      {/* Transient Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1A1F2C] border border-[#313B52] text-slate-100 text-sm font-medium px-4 py-2.5 rounded-lg shadow-2xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
