import React from 'react';
import { 
  ShieldAlert, 
  TrendingUp, 
  MapPin, 
  Building2, 
  AlertTriangle, 
  Clock, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  ArrowUpRight, 
  ExternalLink,
  ChevronRight,
  Filter,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { DisputeNotice, SystemStats, ClientWatchlist } from '../types';

interface DashboardProps {
  stats: SystemStats;
  notices: DisputeNotice[];
  watchlists: ClientWatchlist[];
  onSelectNotice: (notice: DisputeNotice) => void;
  onOpenScanner: () => void;
}

const CATEGORY_COLORS = ['#ef4444', '#f59e0b', '#6366f1', '#10b981', '#3b82f6'];

export const Dashboard: React.FC<DashboardProps> = ({
  stats,
  notices,
  watchlists,
  onSelectNotice,
  onOpenScanner
}) => {
  const activeAlerts = notices.filter(n => n.status === 'NEW_ALERT' || n.status === 'UNDER_REVIEW');

  const disputeTypeData = [
    { name: 'Title Invalidation', count: 42 },
    { name: 'Bank Attachment', count: 28 },
    { name: 'Inheritance Claim', count: 35 },
    { name: 'Court Injunction', count: 19 },
    { name: 'Objection Notice', count: 54 }
  ];

  const weeklyTrendData = [
    { day: 'Mon', notices: 140, disputes: 12 },
    { day: 'Tue', notices: 185, disputes: 18 },
    { day: 'Wed', notices: 210, disputes: 24 },
    { day: 'Thu', notices: 195, disputes: 15 },
    { day: 'Fri', notices: 260, disputes: 31 },
    { day: 'Sat', notices: 175, disputes: 14 },
    { day: 'Sun', notices: 90, disputes: 6 }
  ];

  return (
    <div className="space-y-6">
      {/* Risk Executive Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Dispute Alerts */}
        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-rose-500 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Dispute Alerts
            </span>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-sans">{stats.activeAlertsCount}</span>
            <span className="text-xs text-rose-400 font-semibold flex items-center">
              +4 new today
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">High-risk land title matches</p>
        </div>

        {/* Portfolio Value at Risk */}
        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-amber-500 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Land Capital at Risk
            </span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-sans">₹{stats.matchedPortfolioValueCr} Cr</span>
            <span className="text-xs text-amber-400 font-semibold">Across 4 Clients</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Monitored client project value</p>
        </div>

        {/* Newspaper OCR Intake */}
        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-cyan-500 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Connected Publications
            </span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-sans">{stats.connectedNewspapers}</span>
            <span className="text-xs text-cyan-400 font-semibold">Daily Intake</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">{stats.totalNoticesProcessed.toLocaleString()} notices scanned</p>
        </div>

        {/* OCR & Dispatch Health */}
        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-emerald-500 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Avg Legal Dispatch Time
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-sans">{stats.avgResponseHours} hrs</span>
            <span className="text-xs text-emerald-400 font-semibold">Real-time alert</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">From paper scan to client SMS/Email</p>
        </div>
      </div>

      {/* Main Content: Alerts Feed (7 Cols) + GIS Map & Analytics (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Real-Time Client Dispute Alerts */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  Matched Dispute Alerts Feed
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Legal notices matched against client land watchlists & survey number database
                </p>
              </div>

              <button 
                onClick={onOpenScanner}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20"
              >
                Launch OCR Scanner
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Notice Cards List */}
            <div className="space-y-4">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  onClick={() => onSelectNotice(notice)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer hover:scale-[1.01] ${
                    notice.severity === 'CRITICAL'
                      ? 'bg-rose-950/20 border-rose-500/30 hover:border-rose-500/60'
                      : notice.severity === 'HIGH'
                      ? 'bg-amber-950/20 border-amber-500/30 hover:border-amber-500/60'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          notice.severity === 'CRITICAL'
                            ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/50'
                            : notice.severity === 'HIGH'
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-emerald-500 text-slate-950'
                        }`}>
                          {notice.severity} RISK ({notice.riskScore}/100)
                        </span>

                        <span className="text-xs font-mono text-cyan-400">
                          {notice.id}
                        </span>

                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {notice.location.village}, {notice.location.district}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-white hover:text-cyan-300 transition-colors line-clamp-1">
                        {notice.title}
                      </h4>

                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {notice.rawOcrText}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-300 font-medium">{notice.newspaperName}</span>
                      <span>•</span>
                      <span className="font-mono text-amber-300">
                        Objection Deadline: {notice.objectionDeadlineDays} Days Left
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-cyan-400 font-semibold bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                        Inspect Dossier & Legal Dispatch &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: GIS Heatmap Simulation & Dispute Category Analytics */}
        <div className="lg:col-span-5 space-y-6">
          {/* GIS Regional Heatmap Card */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  GIS Regional Dispute Hotspots
                </h3>
                <p className="text-xs text-slate-400">
                  District level density of published title & court notices
                </p>
              </div>

              <span className="text-[10px] font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">
                LIVE GIS RADAR
              </span>
            </div>

            {/* Visual Heatmap Canvas Mockup */}
            <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 h-64 p-4 flex flex-col justify-between">
              {/* Grid Lines */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />

              {/* Hotspot Circles */}
              <div className="absolute top-[28%] left-[35%] group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-rose-500/30 animate-ping absolute" />
                <div className="w-6 h-6 rounded-full bg-rose-500 flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-rose-500/80">
                  18
                </div>
                <div className="hidden group-hover:block absolute bottom-8 left-0 bg-slate-950 text-slate-200 text-xs p-2 rounded-lg border border-slate-700 whitespace-nowrap z-20 shadow-xl">
                  <strong>Pune District</strong>: 18 Notices (Baner, Haveli)
                </div>
              </div>

              <div className="absolute top-[52%] left-[62%] group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-amber-500/30 animate-ping absolute" />
                <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-[10px] font-bold text-slate-950 shadow-lg">
                  12
                </div>
                <div className="hidden group-hover:block absolute bottom-8 left-0 bg-slate-950 text-slate-200 text-xs p-2 rounded-lg border border-slate-700 whitespace-nowrap z-20 shadow-xl">
                  <strong>Noida Expressway</strong>: 12 SARFAESI Bank Notices
                </div>
              </div>

              <div className="absolute top-[70%] left-[25%] group cursor-pointer">
                <div className="w-6 h-6 rounded-full bg-cyan-500/30 animate-ping absolute" />
                <div className="w-4 h-4 rounded-full bg-cyan-500 flex items-center justify-center text-[9px] font-bold text-slate-950 shadow-lg">
                  7
                </div>
                <div className="hidden group-hover:block absolute bottom-8 left-0 bg-slate-950 text-slate-200 text-xs p-2 rounded-lg border border-slate-700 whitespace-nowrap z-20 shadow-xl">
                  <strong>Bengaluru Urban</strong>: 7 Injunction Suits
                </div>
              </div>

              {/* Map Footer */}
              <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 mt-auto pt-2 border-t border-slate-800/60 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg">
                <span>Total Flagged Parcels: 42 Sites</span>
                <span className="text-cyan-400 font-semibold">Highest Density: Pune & NCR</span>
              </div>
            </div>
          </div>

          {/* Dispute Category Breakdown Chart */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-400" />
              Dispute Category Distribution
            </h3>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={disputeTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="count"
                  >
                    {disputeTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs mt-2">
              {disputeTypeData.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-2 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[idx % CATEGORY_COLORS.length] }} />
                  <span className="truncate">{item.name}:</span>
                  <span className="font-bold text-white">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
