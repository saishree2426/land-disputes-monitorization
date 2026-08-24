import React, { useState } from 'react';
import { 
  Newspaper, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  RefreshCw, 
  Globe, 
  FileCheck, 
  DollarSign, 
  Layers,
  Activity,
  Cpu,
  Server
} from 'lucide-react';
import { NewspaperSubscription } from '../types';

interface SubscriptionManagerProps {
  subscriptions: NewspaperSubscription[];
  onAddSubscription: (sub: NewspaperSubscription) => void;
}

export const SubscriptionManager: React.FC<SubscriptionManagerProps> = ({
  subscriptions,
  onAddSubscription
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubLanguage, setNewSubLanguage] = useState('Marathi');
  const [newSubRegion, setNewSubRegion] = useState('Western India');
  const [newSubCost, setNewSubCost] = useState(15000);

  const totalMonthlySpend = subscriptions.reduce((acc, item) => acc + item.monthlyCost, 0);
  const totalPagesScannedToday = subscriptions.reduce((acc, item) => acc + item.scannedPagesToday, 0);
  const totalNoticesFoundToday = subscriptions.reduce((acc, item) => acc + item.noticesDetectedToday, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName) return;

    const newSub: NewspaperSubscription = {
      id: `SUB-00${subscriptions.length + 1}`,
      name: newSubName,
      language: newSubLanguage,
      region: newSubRegion,
      type: 'DIGITAL_EPAPER',
      dailyCirculation: '850,000 Copies',
      acquisitionStatus: 'ACTIVE_INGESTION',
      scannedPagesToday: 0,
      noticesDetectedToday: 0,
      monthlyCost: newSubCost,
      lastSyncTime: 'Just now',
      deliveryVendor: 'Automated Crawler Node',
      scraperHealth: 100.0
    };

    onAddSubscription(newSub);
    setShowAddModal(false);
    setNewSubName('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Metrics */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <Newspaper className="w-4 h-4" />
              Newspaper Content Acquisition Engine
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Physical & Digital Newspaper Subscription Manager
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Automated acquisition pipeline for 50+ regional and national daily editions. Integrates physical paper flatbed scanners and real-time digital e-paper scrapers.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Publication Subscription
          </button>
        </div>

        {/* Acquisition Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-800">
          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-lg bg-amber-500/10 text-amber-400">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Monthly Subscription Cost</span>
              <span className="text-xl font-bold text-white font-mono">
                ₹{totalMonthlySpend.toLocaleString()} / mo
              </span>
            </div>
          </div>

          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Pages Scanned Today</span>
              <span className="text-xl font-bold text-white font-mono">
                {totalPagesScannedToday.toLocaleString()} Pages
              </span>
            </div>
          </div>

          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Dispute Notices Extracted Today</span>
              <span className="text-xl font-bold text-emerald-400 font-mono">
                +{totalNoticesFoundToday} Notices
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Registry Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subscriptions.map((sub) => (
          <div
            key={sub.id}
            className="glass-panel rounded-2xl p-5 border border-slate-800 hover:border-amber-500/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  sub.acquisitionStatus === 'ACTIVE_INGESTION'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : sub.acquisitionStatus === 'OCR_PROCESSING'
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {sub.acquisitionStatus.replace('_', ' ')}
                </span>

                <span className="text-xs font-mono text-slate-400">
                  {sub.type}
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{sub.name}</h3>

              <div className="mt-2 space-y-1 text-xs text-slate-400">
                <p><strong className="text-slate-300">Language & Region:</strong> {sub.language} • {sub.region}</p>
                <p><strong className="text-slate-300">Daily Circulation:</strong> {sub.dailyCirculation}</p>
                <p><strong className="text-slate-300">Vendor Node:</strong> {sub.deliveryVendor}</p>
              </div>

              {/* Scraper Health Indicator */}
              <div className="mt-4 bg-slate-900/80 rounded-xl p-3 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">OCR & Scraper Health:</span>
                  <span className={`font-mono font-bold ${
                    sub.scraperHealth > 95 ? 'text-emerald-400' : 'text-amber-400'
                  }`}>
                    {sub.scraperHealth}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full ${sub.scraperHealth > 95 ? 'bg-emerald-400' : 'bg-amber-400'}`}
                    style={{ width: `${sub.scraperHealth}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-amber-400 font-semibold">
                ₹{sub.monthlyCost.toLocaleString()}/mo
              </span>
              <span className="text-slate-400">Sync: {sub.lastSyncTime}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Subscription Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel rounded-2xl p-6 max-w-md w-full border border-slate-700 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Regional Newspaper Feed</h3>
            
            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 block font-medium mb-1">Publication Name</label>
                <input
                  type="text"
                  placeholder="e.g. Navbharat Times (Mumbai)"
                  value={newSubName}
                  onChange={(e) => setNewSubName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 block font-medium mb-1">Language</label>
                <select
                  value={newSubLanguage}
                  onChange={(e) => setNewSubLanguage(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                >
                  <option value="Marathi">Marathi</option>
                  <option value="Hindi">Hindi</option>
                  <option value="English">English</option>
                  <option value="Gujarati">Gujarati</option>
                  <option value="Tamil">Tamil</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 block font-medium mb-1">Region / Coverage</label>
                <input
                  type="text"
                  placeholder="e.g. MMR Region & Thane"
                  value={newSubRegion}
                  onChange={(e) => setNewSubRegion(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-slate-300 block font-medium mb-1">Monthly Cost (INR)</label>
                <input
                  type="number"
                  value={newSubCost}
                  onChange={(e) => setNewSubCost(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400"
                >
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
