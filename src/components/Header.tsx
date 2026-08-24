import React from 'react';
import { 
  ShieldAlert, 
  ScanLine, 
  Newspaper, 
  Layers, 
  Bell, 
  MapPin, 
  TrendingUp, 
  FileText, 
  SlidersHorizontal,
  Sparkles,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { DisputeNotice } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  notices: DisputeNotice[];
  activeAlertsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  notices,
  activeAlertsCount
}) => {
  const latestNotice = notices[0];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      {/* Top Intelligence Ticker */}
      <div className="bg-slate-900/90 border-b border-slate-800/60 px-4 py-1.5 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 whitespace-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            LIVE NOTICE STREAM
          </span>
          {latestNotice && (
            <div className="flex items-center gap-2 truncate text-slate-400">
              <span className="font-mono text-cyan-400">[{latestNotice.id}]</span>
              <span className="text-slate-200 font-medium">{latestNotice.title}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">{latestNotice.newspaperName}</span>
              <span className="text-slate-500">•</span>
              <span className="text-rose-400 font-semibold">Risk Score: {latestNotice.riskScore}/100</span>
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-4 text-slate-400 whitespace-nowrap">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            58 Regional Papers Syncing
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            OCR Engine: 98.4% Accuracy
          </span>
        </div>
      </div>

      {/* Main App Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-sky-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white font-sans">
                  TerraGuard <span className="text-cyan-400">AI</span>
                </h1>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  DISPUTE OS v2.4
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Automated Land Dispute Newspaper OCR & Client Intelligence
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'dashboard'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('scanner')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'scanner'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <ScanLine className="w-4 h-4 text-sky-400" />
              OCR Scanner Engine
            </button>

            <button
              onClick={() => setActiveTab('feed')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'feed'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              Notice Database
            </button>

            <button
              onClick={() => setActiveTab('subscriptions')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'subscriptions'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Newspaper className="w-4 h-4 text-amber-400" />
              Newspaper Subscriptions
            </button>

            <button
              onClick={() => setActiveTab('watchlists')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'watchlists'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Layers className="w-4 h-4 text-emerald-400" />
              Client Watchlists
            </button>
          </nav>

          {/* Action Center & Profile */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="relative p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
              title="Active Dispute Alerts"
            >
              <Bell className="w-5 h-5" />
              {activeAlertsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-lg shadow-rose-500/50">
                  {activeAlertsCount}
                </span>
              )}
            </button>

            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-cyan-400 text-xs">
                RE
              </div>
              <div className="text-left text-xs">
                <p className="font-semibold text-slate-200">Apex Developer Portal</p>
                <p className="text-slate-500">Enterprise Plan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Tab Navigation */}
        <div className="lg:hidden flex items-center justify-between border-t border-slate-800/80 py-2 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'dashboard' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('scanner')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'scanner' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'
            }`}
          >
            OCR Scanner
          </button>
          <button
            onClick={() => setActiveTab('feed')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'feed' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'
            }`}
          >
            Notice Feed
          </button>
          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'subscriptions' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'
            }`}
          >
            Subscriptions
          </button>
          <button
            onClick={() => setActiveTab('watchlists')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'watchlists' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'
            }`}
          >
            Watchlists
          </button>
        </div>
      </div>
    </header>
  );
};
