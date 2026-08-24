import React, { useState, useEffect } from 'react';
import { 
  ScanLine, 
  Upload, 
  Sliders, 
  Sparkles, 
  Eye, 
  FileSearch, 
  CheckCircle, 
  Languages, 
  ZoomIn, 
  Layers, 
  AlertTriangle,
  FileCode,
  ArrowRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { DisputeNotice, BoundingBox } from '../types';

interface OCRScannerProps {
  notices: DisputeNotice[];
  selectedNotice: DisputeNotice;
  onSelectNotice: (notice: DisputeNotice) => void;
  onAnalyzeNotice: (notice: DisputeNotice) => void;
}

export const OCRScanner: React.FC<OCRScannerProps> = ({
  notices,
  selectedNotice,
  onSelectNotice,
  onAnalyzeNotice
}) => {
  const [activeBox, setActiveBox] = useState<BoundingBox | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(100);
  const [selectedLanguage, setSelectedLanguage] = useState<'Marathi' | 'Hindi' | 'English'>('Marathi');
  const [contrastLevel, setContrastLevel] = useState(110);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [customUploadUrl, setCustomUploadUrl] = useState<string | null>(null);
  const [customNoticeText, setCustomNoticeText] = useState<string>('');

  const handleStartOCR = () => {
    setIsScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomUploadUrl(url);
      handleStartOCR();
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Bar */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <ScanLine className="w-4 h-4" />
              OCR Legal Notice Extraction Console
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Regional Newspaper Scan Inspection & OCR Visualizer
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Select a daily regional newspaper clipping or upload a fresh scan page. The OCR engine identifies public caution notices, title clearance advertisements, court injunctions, and plot survey details.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/30 transition-all">
              <Upload className="w-4 h-4" />
              Upload Newspaper Scan
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
              />
            </label>

            <button
              onClick={handleStartOCR}
              disabled={isScanning}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm flex items-center gap-2 border border-slate-700 transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin text-cyan-400' : ''}`} />
              {isScanning ? 'Running OCR...' : 'Re-Run Scanning'}
            </button>
          </div>
        </div>

        {/* Notice Selector Bar */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-3 overflow-x-auto pb-1">
          <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">Preloaded Daily Scans:</span>
          {notices.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                setCustomUploadUrl(null);
                onSelectNotice(n);
                handleStartOCR();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                selectedNotice.id === n.id && !customUploadUrl
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${
                n.severity === 'CRITICAL' ? 'bg-rose-500' : n.severity === 'HIGH' ? 'bg-amber-500' : 'bg-emerald-500'
              }`} />
              {n.newspaperName.split(' ')[0]} ({n.language})
            </button>
          ))}
        </div>
      </div>

      {/* Main OCR Workbench Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Image Scan Canvas (7 Cols) */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-semibold text-slate-200">
                  Original Newspaper Clipping Preview
                </span>
                <span className="text-xs font-mono text-slate-400">({selectedNotice.newspaperName})</span>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3 text-xs">
                <label className="flex items-center gap-1.5 text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showBoundingBoxes}
                    onChange={(e) => setShowBoundingBoxes(e.target.checked)}
                    className="rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-cyan-500"
                  />
                  <span>Show OCR Boxes</span>
                </label>

                <div className="flex items-center gap-1 text-slate-400">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Contrast: {contrastLevel}%</span>
                  <input
                    type="range"
                    min="80"
                    max="160"
                    value={contrastLevel}
                    onChange={(e) => setContrastLevel(Number(e.target.value))}
                    className="w-16 accent-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Image Container */}
            <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 min-h-[420px] flex items-center justify-center group">
              {/* Scan Line Laser Effect */}
              {isScanning && (
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#38bdf8] z-20 animate-laser" />
              )}

              {/* Newspaper Scan Image */}
              <img
                src={customUploadUrl || selectedNotice.scanImageUrl}
                alt="Newspaper Public Notice Scan"
                style={{ filter: `contrast(${contrastLevel}%)` }}
                className="w-full h-[450px] object-cover rounded-lg opacity-90 transition-all duration-300"
              />

              {/* Bounding Box Canvas Overlays */}
              {showBoundingBoxes && !isScanning && selectedNotice.ocrBoundingBoxes.map((box) => (
                <div
                  key={box.id}
                  onClick={() => setActiveBox(box)}
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.width}%`,
                    height: `${box.height}%`
                  }}
                  className={`absolute border-2 rounded cursor-pointer transition-all duration-200 z-10 flex items-start justify-start p-1 ${
                    activeBox?.id === box.id
                      ? 'border-cyan-400 bg-cyan-500/30 shadow-[0_0_20px_rgba(56,189,248,0.5)] scale-[1.02]'
                      : box.category === 'SURVEY_NO'
                      ? 'border-amber-400/80 bg-amber-500/10 hover:bg-amber-500/25'
                      : box.category === 'TITLE'
                      ? 'border-rose-400/80 bg-rose-500/10 hover:bg-rose-500/25'
                      : box.category === 'PARTY'
                      ? 'border-indigo-400/80 bg-indigo-500/10 hover:bg-indigo-500/25'
                      : 'border-emerald-400/80 bg-emerald-500/10 hover:bg-emerald-500/25'
                  }`}
                >
                  <span className={`text-[9px] font-mono font-bold px-1 rounded shadow ${
                    activeBox?.id === box.id
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-900/90 text-slate-200 border border-slate-700'
                  }`}>
                    {box.label}
                  </span>
                </div>
              ))}

              {/* Scan Overlay Progress Indicator */}
              {isScanning && (
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full border-4 border-cyan-500/30 border-t-cyan-400 animate-spin" />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-white">Extracting Regional OCR Data...</p>
                    <p className="text-xs text-cyan-400 font-mono mt-1">{scanProgress}% Completed</p>
                  </div>
                  <div className="w-48 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-sky-400 h-full transition-all duration-200"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Box Legend & Instructions */}
          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-rose-500" /> Title Notice
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-amber-500" /> Survey / Khasra No
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-indigo-500" /> Claimants & Disputants
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Deadline Expiry
              </span>
            </div>
            <span className="text-slate-500">Click any box to inspect extracted text</span>
          </div>
        </div>

        {/* Right Column: OCR Text Stream & Entity Breakdown (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Extracted Raw OCR Text Box */}
          <div className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-slate-200 font-medium text-sm">
                <FileCode className="w-4 h-4 text-cyan-400" />
                Raw Extracted OCR Text
              </div>
              <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
                Language: {selectedNotice.language}
              </span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-4 font-mono text-xs text-slate-300 border border-slate-800/80 leading-relaxed max-h-[180px] overflow-y-auto whitespace-pre-wrap select-text">
              {activeBox ? (
                <div>
                  <span className="text-cyan-400 font-bold block mb-1">
                    [Selected Bounding Box: {activeBox.label}]
                  </span>
                  {activeBox.text}
                </div>
              ) : (
                selectedNotice.rawOcrText
              )}
            </div>
          </div>

          {/* AI Entity Extractor Quick Card */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-cyan-400">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-semibold text-white">AI Structuring Engine</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                Risk Score: {selectedNotice.riskScore}/100
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-800">
                <span className="text-slate-400 block font-medium">Dispute Category:</span>
                <span className="text-amber-400 font-bold text-sm">{selectedNotice.disputeType}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-900/60 rounded-lg p-2.5 border border-slate-800">
                  <span className="text-slate-500 block">Identified Survey Nos:</span>
                  <span className="text-cyan-300 font-semibold font-mono">
                    {selectedNotice.surveyNumbers.join(', ')}
                  </span>
                </div>
                <div className="bg-slate-900/60 rounded-lg p-2.5 border border-slate-800">
                  <span className="text-slate-500 block">Location:</span>
                  <span className="text-slate-200 font-medium">
                    {selectedNotice.location.village}, {selectedNotice.location.district}
                  </span>
                </div>
              </div>

              <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-800 space-y-1">
                <span className="text-slate-400 block font-medium">Key Parties Involved:</span>
                <p className="text-slate-300">
                  <strong className="text-indigo-400">Claimant:</strong> {selectedNotice.claimants.join(', ')}
                </p>
                <p className="text-slate-300">
                  <strong className="text-emerald-400">Owner:</strong> {selectedNotice.landOwners.join(', ')}
                </p>
              </div>
            </div>

            <button
              onClick={() => onAnalyzeNotice(selectedNotice)}
              className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/20 transition-all"
            >
              <FileSearch className="w-4 h-4" />
              Open Full Intelligence Dossier & Dispatch Notice
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
