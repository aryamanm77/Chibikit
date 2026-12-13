import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import { ProfileLoadout } from '../data/megaPackData';
import {
  generateDemoPreviewHtml,
  generateProfileAnimationsCss,
  generatePythonPipelineScript,
} from '../utils/codeExportGenerators';

interface CodeExportViewProps {
  loadout: ProfileLoadout;
  slicerThreshold: number;
  slicerFps: number;
  onNotify: (msg: string) => void;
}

type ExportFileId = 'css' | 'html' | 'python';

export const CodeExportView: React.FC<CodeExportViewProps> = ({
  loadout,
  slicerThreshold,
  slicerFps,
  onNotify,
}) => {
  const [activeFile, setActiveFile] = useState<ExportFileId>('css');
  const [copiedFile, setCopiedFile] = useState<ExportFileId | null>(null);

  const files = useMemo(
    () => ({
      css: {
        filename: 'app_profile_animations.css',
        subtitle: 'Compositor-only CSS3 keyframes tuned for dark Discord cards (#1E1F22)',
        content: generateProfileAnimationsCss(),
        mime: 'text/css;charset=utf-8',
      },
      html: {
        filename: 'demo_preview.html',
        subtitle: `Standalone preview pre-configured with "${loadout.displayName}"`,
        content: generateDemoPreviewHtml(loadout),
        mime: 'text/html;charset=utf-8',
      },
      python: {
        filename: 'sprite_and_cutout_pipeline.py',
        subtitle: `Python Pillow/NumPy slicer (threshold ${slicerThreshold}, ${slicerFps} FPS WebP & APNG)`,
        content: generatePythonPipelineScript(slicerThreshold, slicerFps),
        mime: 'text/x-python;charset=utf-8',
      },
    }),
    [loadout, slicerFps, slicerThreshold],
  );

  const current = files[activeFile];

  const triggerDownload = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.content);
      setCopiedFile(activeFile);
      onNotify(`Copied ${current.filename}`);
      window.setTimeout(() => setCopiedFile(null), 1800);
    } catch {
      onNotify('Clipboard unavailable in this browser context');
    }
  };

  const handleDownloadAll = () => {
    (Object.keys(files) as ExportFileId[]).forEach((key, idx) => {
      window.setTimeout(() => {
        triggerDownload(files[key].filename, files[key].content, files[key].mime);
      }, idx * 140);
    });
    onNotify('Downloaded all 3 Mega Pack code files');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#1E2330]">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-100">
            Ready-to-Use Code &amp; Python Pipeline Export
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Production CSS3 motion engine, standalone HTML demo pre-loaded with your current profile, and Python sprite slicer.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadAll}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download All 3 Files</span>
        </button>
      </div>

      {/* File Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(Object.keys(files) as ExportFileId[]).map((key) => {
          const item = files[key];
          const isSelected = activeFile === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveFile(key)}
              className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer bg-[#13161E] ${
                isSelected
                  ? 'border-[#5865F2] ring-1 ring-[#5865F2]'
                  : 'border-[#232836] hover:border-[#394258]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-100">
                <FileCode2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span className="truncate">{item.filename}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Code Viewer Panel */}
      <div className="bg-[#13161E] border border-[#232836] rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-[#232836] flex flex-wrap items-center justify-between gap-2 bg-[#0E1016]">
          <span className="font-mono text-xs font-semibold text-slate-200">
            {current.filename}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1B202C] border border-[#2C3448] text-slate-100 hover:bg-[#232A3A] transition-colors cursor-pointer"
            >
              {copiedFile === activeFile ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedFile === activeFile ? 'Copied' : 'Copy Code'}</span>
            </button>
            <button
              type="button"
              onClick={() => triggerDownload(current.filename, current.content, current.mime)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <pre className="p-4 sm:p-5 text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto max-h-[560px] overflow-y-auto bg-[#0B0D12]">
          <code>{current.content}</code>
        </pre>
      </div>
    </div>
  );
};
