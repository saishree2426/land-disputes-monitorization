import React, { useState } from 'react';
import { 
  Layers, 
  Building2, 
  MapPin, 
  Bell, 
  Plus, 
  CheckCircle, 
  AlertTriangle, 
  Mail, 
  Phone, 
  ShieldCheck,
  Briefcase
} from 'lucide-react';
import { ClientWatchlist, LandParcel } from '../types';

interface WatchlistManagerProps {
  watchlists: ClientWatchlist[];
  onAddParcel: (clientId: string, parcel: LandParcel) => void;
}

export const WatchlistManager: React.FC<WatchlistManagerProps> = ({
  watchlists,
  onAddParcel
}) => {
  const [selectedClient, setSelectedClient] = useState<ClientWatchlist>(watchlists[0]);
  const [showAddParcelModal, setShowAddParcelModal] = useState(false);

  const [parcelName, setParcelName] = useState('');
  const [surveyNo, setSurveyNo] = useState('');
  const [village, setVillage] = useState('');
  const [district, setDistrict] = useState('');
  const [valueCr, setValueCr] = useState(50);

  const handleSaveParcel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parcelName || !surveyNo) return;

    const newParcel: LandParcel = {
      id: `P-${Date.now()}`,
      parcelName,
      surveyNo,
      village: village || 'Baner',
      district: district || 'Pune',
      state: 'Maharashtra',
      areaAcres: 5.5,
      estimatedValueCr: valueCr,
      currentStatus: 'CLEAN_TITLE'
    };

    onAddParcel(selectedClient.id, newParcel);
    setShowAddParcelModal(false);
    setParcelName('');
    setSurveyNo('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <Layers className="w-4 h-4" />
              Real Estate Client Watchlist & Land Bank Engine
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Real Estate Client Portfolio Watchlists
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Register survey numbers, khasras, land parcels, and site locations. Our automated engine constantly scans daily newspaper OCR feeds to detect title disputes matching your land bank.
            </p>
          </div>

          <button
            onClick={() => setShowAddParcelModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            Register Land Parcel to Watchlist
          </button>
        </div>
      </div>

      {/* Main Content Layout: Client Selector (4 Cols) + Parcel Watchlist Details (8 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Client List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider px-1">
            Registered Real Estate Clients
          </h3>

          {watchlists.map((client) => (
            <div
              key={client.id}
              onClick={() => setSelectedClient(client)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                selectedClient.id === client.id
                  ? 'bg-emerald-500/10 border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                  : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">{client.clientName}</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                  {client.subscriptionPlan}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span>{client.companyType}</span>
                <span className="font-semibold text-rose-400">
                  {client.riskAlertCount} Active Disputes
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
                <Bell className="w-3.5 h-3.5 text-slate-400" />
                <span>Channels: {client.alertChannels.join(', ')}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Land Bank Parcels Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {selectedClient.clientName} - Monitored Land Parcels
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedClient.monitoredParcels.length} Registered Land Sites under automated OCR monitoring
                </p>
              </div>

              <div className="flex items-center gap-2">
                {selectedClient.alertChannels.map((c) => (
                  <span key={c} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Parcels Table / Card List */}
            <div className="space-y-3">
              {selectedClient.monitoredParcels.map((parcel) => (
                <div
                  key={parcel.id}
                  className={`p-4 rounded-xl border transition-all ${
                    parcel.currentStatus === 'DISPUTED_ALERT'
                      ? 'bg-rose-950/20 border-rose-500/40'
                      : 'bg-slate-900/60 border-slate-800'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{parcel.parcelName}</h4>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          parcel.currentStatus === 'DISPUTED_ALERT'
                            ? 'bg-rose-500 text-white animate-pulse'
                            : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {parcel.currentStatus.replace('_', ' ')}
                        </span>
                      </div>

                      <p className="text-xs text-cyan-400 font-mono mt-1">
                        Survey No: {parcel.surveyNo} • Village: {parcel.village}, {parcel.district}
                      </p>
                    </div>

                    <div className="text-right text-xs">
                      <span className="text-slate-400 block">Est. Valuation:</span>
                      <span className="text-sm font-bold text-amber-400 font-mono">
                        ₹{parcel.estimatedValueCr} Cr ({parcel.areaAcres} Acres)
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Parcel Modal */}
      {showAddParcelModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel rounded-2xl p-6 max-w-md w-full border border-slate-700 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Register New Land Site to Watchlist</h3>
            
            <form onSubmit={handleSaveParcel} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 block font-medium mb-1">Project / Site Name</label>
                <input
                  type="text"
                  placeholder="e.g. Hinjawadi Phase 3 Land"
                  value={parcelName}
                  onChange={(e) => setParcelName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 block font-medium mb-1">Survey / Khasra No.</label>
                <input
                  type="text"
                  placeholder="e.g. Survey No. 402/1B"
                  value={surveyNo}
                  onChange={(e) => setSurveyNo(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 block font-medium mb-1">Village / Mouje</label>
                  <input
                    type="text"
                    placeholder="e.g. Baner"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block font-medium mb-1">District</label>
                  <input
                    type="text"
                    placeholder="e.g. Pune"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 block font-medium mb-1">Estimated Valuation (INR Cr)</label>
                <input
                  type="number"
                  value={valueCr}
                  onChange={(e) => setValueCr(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddParcelModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400"
                >
                  Save to Client Watchlist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
