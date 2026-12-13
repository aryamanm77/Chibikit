import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Pause,
  Play,
  Upload,
} from 'lucide-react';
import { AVATAR_PRESETS } from '../data/megaPackData';
import {
  CutoutMode,
  SpriteGridSize,
  cutoutWhiteBackground,
  generateSpriteCssSnippet,
  slicePixelBuffer,
} from '../utils/spriteProcessor';
import {
  SAMPLE_SPRITE_SHEETS,
  drawSampleSpriteSheet,
} from '../utils/sampleSpriteSheets';

interface SpriteSlicerViewProps {
  initialSampleId?: string;
  threshold: number;
  fps: number;
  onThresholdChange: (next: number) => void;
  onFpsChange: (next: number) => void;
  onNotify: (msg: string) => void;
}

interface SlicedFrameAsset {
  index: number;
  dataUrl: string;
  transparencyPercent: number;
  width: number;
  height: number;
}

export const SpriteSlicerView: React.FC<SpriteSlicerViewProps> = ({
  initialSampleId = 'spider-glitch-3x3',
  threshold,
  fps,
  onThresholdChange,
  onFpsChange,
  onNotify,
}) => {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(initialSampleId);
  const [sourceName, setSourceName] = useState<string>('Spider-Verse Glitch Web (3x3)');
  const [grid, setGrid] = useState<SpriteGridSize>(3);
  const [cutoutMode, setCutoutMode] = useState<CutoutMode>('flood-fill');
  const [featherEdges, setFeatherEdges] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [previewOverAvatar, setPreviewOverAvatar] = useState<boolean>(true);
  const [activeFrameIdx, setActiveFrameIdx] = useState<number>(0);
  const [slicedFrames, setSlicedFrames] = useState<SlicedFrameAsset[]>([]);
  const [sheetPreviewUrl, setSheetPreviewUrl] = useState<string>('');
  const [avgTransparency, setAvgTransparency] = useState<number>(0);
  const [copiedCss, setCopiedCss] = useState<boolean>(false);

  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const processCurrentSource = useCallback(
    (gridSize: SpriteGridSize, thresh: number, mode: CutoutMode, feather: boolean) => {
      const srcCanvas = sourceCanvasRef.current;
      if (!srcCanvas || srcCanvas.width === 0 || srcCanvas.height === 0) return;

      const ctx = srcCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const width = srcCanvas.width;
      const height = srcCanvas.height;
      const fullData = ctx.getImageData(0, 0, width, height);
      const rawCells = slicePixelBuffer(fullData.data, width, height, gridSize);

      const frameCanvas = document.createElement('canvas');
      const frameCtx = frameCanvas.getContext('2d');
      if (!frameCtx) return;

      const results: SlicedFrameAsset[] = [];
      let totalTransparency = 0;

      for (const cell of rawCells) {
        const cut = cutoutWhiteBackground(
          cell.pixels,
          cell.rect.width,
          cell.rect.height,
          { threshold: thresh, mode, featherEdges: feather },
        );

        frameCanvas.width = cell.rect.width;
        frameCanvas.height = cell.rect.height;
        const imgData = new ImageData(
          new Uint8ClampedArray(cut.pixels),
          cell.rect.width,
          cell.rect.height,
        );
        frameCtx.putImageData(imgData, 0, 0);

        totalTransparency += cut.transparencyPercent;
        results.push({
          index: cell.rect.index,
          dataUrl: frameCanvas.toDataURL('image/png'),
          transparencyPercent: cut.transparencyPercent,
          width: cell.rect.width,
          height: cell.rect.height,
        });
      }

      setSlicedFrames(results);
      setActiveFrameIdx(0);
      setAvgTransparency(
        results.length > 0 ? Math.round((totalTransparency / results.length) * 10) / 10 : 0,
      );
    },
    [],
  );

  const loadSample = useCallback(
    (sampleId: string) => {
      const canvas = sourceCanvasRef.current ?? document.createElement('canvas');
      sourceCanvasRef.current = canvas;
      const sampleGrid = drawSampleSpriteSheet(canvas, sampleId);
      const spec = SAMPLE_SPRITE_SHEETS.find((s) => s.id === sampleId) ?? SAMPLE_SPRITE_SHEETS[0];

      setSelectedSampleId(spec.id);
      setSourceName(spec.name);
      setGrid(sampleGrid);
      onFpsChange(spec.defaultFps);
      setSheetPreviewUrl(canvas.toDataURL('image/png'));
      processCurrentSource(sampleGrid, threshold, cutoutMode, featherEdges);
    },
    [cutoutMode, featherEdges, onFpsChange, processCurrentSource, threshold],
  );

  useEffect(() => {
    loadSample(initialSampleId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSampleId]);

  useEffect(() => {
    processCurrentSource(grid, threshold, cutoutMode, featherEdges);
  }, [grid, threshold, cutoutMode, featherEdges, processCurrentSource]);

  useEffect(() => {
    if (!isPlaying || slicedFrames.length <= 1) return;
    const intervalMs = Math.max(50, Math.round(1000 / Math.max(1, fps)));
    const id = window.setInterval(() => {
      setActiveFrameIdx((prev) => (prev + 1) % slicedFrames.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isPlaying, fps, slicedFrames.length]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Please upload a PNG, JPG, or WebP sprite sheet');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = sourceCanvasRef.current ?? document.createElement('canvas');
        sourceCanvasRef.current = canvas;
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.max(3, Math.round(img.width * scale));
        canvas.height = Math.max(3, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        setSelectedSampleId('custom');
        setSourceName(file.name);
        setSheetPreviewUrl(canvas.toDataURL('image/png'));
        processCurrentSource(grid, threshold, cutoutMode, featherEdges);
        onNotify(`Loaded "${file.name}" into slicer`);
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const downloadDataUrl = (url: string, filename: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleDownloadStrip = () => {
    if (slicedFrames.length === 0) return;
    const first = slicedFrames[0];
    const stripCanvas = document.createElement('canvas');
    stripCanvas.width = first.width * slicedFrames.length;
    stripCanvas.height = first.height;
    const ctx = stripCanvas.getContext('2d');
    if (!ctx) return;

    let loaded = 0;
    slicedFrames.forEach((frame, idx) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, idx * first.width, 0);
        loaded++;
        if (loaded === slicedFrames.length) {
          downloadDataUrl(
            stripCanvas.toDataURL('image/png'),
            `profile_sprite_strip_${grid}x${grid}.png`,
          );
          onNotify('Downloaded horizontal transparent PNG sprite strip');
        }
      };
      img.src = frame.dataUrl;
    });
  };

  const handleCopyCss = async () => {
    const snippet = generateSpriteCssSnippet(grid, fps, 128);
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCss(true);
      onNotify('Copied CSS steps() animation snippet');
      window.setTimeout(() => setCopiedCss(false), 1800);
    } catch {
      onNotify('Clipboard unavailable in this browser context');
    }
  };

  const activeFrame = slicedFrames[activeFrameIdx];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#1E2330]">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-100">
            Sprite-Sheet Slicer &amp; White Cutout Lab
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Slice 1x1, 2x2, or 3x3 sheets on solid #FFFFFF into transparent PNG frames with BFS outer + inner circle removal.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Sprite Sheet</span>
          </button>
        </div>
      </div>

      {/* Sample Selector Row */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
          Built-In Samples:
        </span>
        {SAMPLE_SPRITE_SHEETS.map((sample) => (
          <button
            key={sample.id}
            type="button"
            onClick={() => loadSample(sample.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedSampleId === sample.id
                ? 'bg-[#232A3A] text-slate-100 border border-[#5865F2]'
                : 'bg-[#13161E] text-slate-400 border border-[#232836] hover:text-slate-100'
            }`}
          >
            {sample.name}
          </button>
        ))}
      </div>

      {/* 3 Equal-Height Workbench Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Card 1: Source Sheet & Grid Overlay */}
        <section className="lg:col-span-4 bg-[#13161E] border border-[#232836] rounded-2xl p-4 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-sm font-semibold text-slate-100 truncate">{sourceName}</h2>
            <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
              {grid}x{grid} ({grid * grid} frames)
            </span>
          </div>

          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-[#232836]">
            {sheetPreviewUrl && (
              <img
                src={sheetPreviewUrl}
                alt="Source sprite sheet"
                className="w-full h-full object-contain"
              />
            )}
            {/* Grid Cut Overlay Lines */}
            {grid > 1 && (
              <div
                className="pointer-events-none absolute inset-0 grid"
                style={{
                  gridTemplateColumns: `repeat(${grid}, 1fr)`,
                  gridTemplateRows: `repeat(${grid}, 1fr)`,
                }}
              >
                {Array.from({ length: grid * grid }).map((_, i) => (
                  <div
                    key={i}
                    className={`border border-[#5865F2]/60 ${
                      i === activeFrameIdx ? 'bg-[#5865F2]/15' : ''
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="mt-3 text-xs text-slate-400 leading-relaxed">
            Flood-fill seeds from all 4 corners and the center pixel so enclosed white highlights stay opaque while the inner 65% avatar hole cuts cleanly.
          </p>
        </section>

        {/* Card 2: Cutout Controls */}
        <section className="lg:col-span-4 bg-[#13161E] border border-[#232836] rounded-2xl p-4 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-100">Slicing &amp; Cutout Parameters</h2>

            {/* Grid Size */}
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1.5">Sprite Grid Layout</div>
              <div className="grid grid-cols-3 gap-1.5">
                {([1, 2, 3] as SpriteGridSize[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrid(g)}
                    className={`py-2 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer ${
                      grid === g
                        ? 'bg-[#5865F2] text-white'
                        : 'bg-[#0E1016] border border-[#232836] text-slate-300 hover:bg-[#1B202C]'
                    }`}
                  >
                    {g}x{g} ({g * g}f)
                  </button>
                ))}
              </div>
            </div>

            {/* Cutout Mode */}
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1.5">White Cutout Mode</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'flood-fill', label: 'Flood-Fill (Outer+Center)' },
                    { id: 'global', label: 'Global White Key' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCutoutMode(m.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      cutoutMode === m.id
                        ? 'bg-[#5865F2] text-white'
                        : 'bg-[#0E1016] border border-[#232836] text-slate-300 hover:bg-[#1B202C]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* White Tolerance Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="white-threshold" className="text-slate-300 font-medium">
                  White Tolerance
                </label>
                <span className="font-mono text-[#38BDF8] tabular-nums">{threshold} / 120</span>
              </div>
              <input
                id="white-threshold"
                type="range"
                min={0}
                max={120}
                value={threshold}
                onChange={(e) => onThresholdChange(Number(e.target.value))}
                className="w-full accent-[#5865F2] cursor-pointer"
              />
            </div>

            {/* FPS Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="playback-fps" className="text-slate-300 font-medium">
                  Animation Playback FPS
                </label>
                <span className="font-mono text-[#38BDF8] tabular-nums">{fps} FPS</span>
              </div>
              <input
                id="playback-fps"
                type="range"
                min={1}
                max={24}
                value={fps}
                onChange={(e) => onFpsChange(Number(e.target.value))}
                className="w-full accent-[#5865F2] cursor-pointer"
              />
            </div>

            {/* Feather Toggle */}
            <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
              <span className="text-xs font-medium text-slate-300">Anti-Halo Edge Feathering</span>
              <input
                type="checkbox"
                checked={featherEdges}
                onChange={(e) => setFeatherEdges(e.target.checked)}
                className="w-4 h-4 accent-[#5865F2] rounded cursor-pointer"
              />
            </label>
          </div>

          <div className="pt-4 border-t border-[#232836] flex items-center justify-between text-xs">
            <span className="text-slate-400">Average Cutout Transparency</span>
            <span className="font-mono font-semibold text-emerald-400 tabular-nums">
              {avgTransparency}% alpha
            </span>
          </div>
        </section>

        {/* Card 3: Transparent Loop Preview & Exports */}
        <section className="lg:col-span-4 bg-[#13161E] border border-[#232836] rounded-2xl p-4 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-semibold text-slate-100">Transparent Loop Preview</h2>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                Frame {activeFrameIdx + 1}/{Math.max(1, slicedFrames.length)}
              </span>
            </div>

            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-checkerboard-dark border border-[#232836] flex items-center justify-center">
              <div className="relative w-48 h-48">
                {previewOverAvatar && (
                  <img
                    src={AVATAR_PRESETS[0].src}
                    alt="Sample avatar under decoration"
                    referrerPolicy="no-referrer"
                    className="absolute inset-[16%] w-[68%] h-[68%] rounded-full object-cover"
                  />
                )}
                {activeFrame && (
                  <img
                    src={activeFrame.dataUrl}
                    alt={`Cutout frame ${activeFrameIdx + 1}`}
                    className="relative z-10 w-full h-full object-contain"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={previewOverAvatar}
                  onChange={(e) => setPreviewOverAvatar(e.target.checked)}
                  className="accent-[#5865F2] cursor-pointer"
                />
                <span>Test Over Avatar</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadStrip}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Strip PNG</span>
              </button>
              <button
                type="button"
                onClick={handleCopyCss}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
              >
                {copiedCss ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>Copy CSS Loop</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Extracted Frames Strip */}
      <section className="bg-[#13161E] border border-[#232836] rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-100">
            Extracted Transparent PNG Frames ({slicedFrames.length})
          </h2>
          <span className="text-xs text-slate-400">Click any frame to download PNG</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2.5">
          {slicedFrames.map((frame) => (
            <button
              key={frame.index}
              type="button"
              onClick={() => {
                setActiveFrameIdx(frame.index);
                downloadDataUrl(
                  frame.dataUrl,
                  `profile_frame_${String(frame.index + 1).padStart(2, '0')}.png`,
                );
                onNotify(`Downloaded frame #${frame.index + 1}`);
              }}
              className={`group rounded-xl p-2 border transition-all cursor-pointer bg-[#0E1016] ${
                activeFrameIdx === frame.index
                  ? 'border-[#5865F2]'
                  : 'border-[#232836] hover:border-[#394258]'
              }`}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-checkerboard-dark">
                <img
                  src={frame.dataUrl}
                  alt={`Frame ${frame.index + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-slate-400 tabular-nums">
                <span>#{frame.index + 1}</span>
                <span>{frame.transparencyPercent}%</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
