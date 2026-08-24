import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Download, 
  Eye, 
  ChevronRight,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import { DisputeNotice, DisputeSeverity, DisputeType } from '../types';

interface NoticeFeedProps {
  notices: DisputeNotice[];
  onSelectNotice: (notice: DisputeNotice) => void;
}

export const NoticeFeed: React.FC<NoticeFeedProps> = ({ notices, onSelectNotice }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [languageFilter, setLanguageFilter] = useState<string>('ALL');

  const filteredNotices = notices.filter(n => {
    const matchesSearch = 
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.surveyNumbers.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
      n.location.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.location.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.claimants.some(c => c.toLowerCase().includes(searchTerm.toLowerCase())) ||
      n.landOwners.some(l => l.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesSeverity = severityFilter === 'ALL' || n.severity === severityFilter;
    const matchesType = typeFilter === 'ALL' || n.disputeType === typeFilter;
    const matchesLanguage = languageFilter === 'ALL' || n.language === languageFilter;

    return matchesSearch && matchesSeverity && matchesType && matchesLanguage;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Search Bar */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <FileText className="w-6 h-6 text-cyan-400" />
              Regional Newspaper Dispute Notice Database
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Search and filter across thousands of archived legal caution notices, public objection ads, and SARFAESI bank attachments.
            </p>
          </div>

          <button 
            onClick={() => alert('Exporting Legal Notice Archive to CSV/PDF...')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-medium text-xs flex items-center gap-2 border border-slate-700 transition-all"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            Export Dispute Dossier (CSV/PDF)
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search Survey No, Village, Claimant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
            />
          </div>

          {/* Severity Filter */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Severity Levels</option>
            <option value="CRITICAL">Critical Risk (90+ Score)</option>
            <option value="HIGH">High Risk (75-89 Score)</option>
            <option value="MEDIUM">Medium Risk (50-74 Score)</option>
            <option value="LOW">Low Risk (&lt;50 Score)</option>
          </select>

          {/* Dispute Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Dispute Categories</option>
            <option value="Title Invalidation">Title Invalidation</option>
            <option value="Bank Attachment">Bank Attachment (SARFAESI)</option>
            <option value="Inheritance Dispute">Inheritance Partition</option>
            <option value="Objection Notice">Objection Notice</option>
          </select>

          {/* Language Filter */}
          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Newspaper Languages</option>
            <option value="English">English</option>
            <option value="Marathi">Marathi</option>
            <option value="Hindi">Hindi</option>
            <option value="Gujarati">Gujarati</option>
          </select>
        </div>
      </div>

      {/* Notice List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            onClick={() => onSelectNotice(notice)}
            className="glass-panel rounded-2xl p-5 border border-slate-800/80 hover:border-cyan-500/40 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  notice.severity === 'CRITICAL'
                    ? 'bg-rose-500 text-white'
                    : notice.severity === 'HIGH'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-emerald-500 text-slate-950'
                }`}>
                  {notice.severity} • RISK {notice.riskScore}/100
                </span>

                <span className="text-xs font-mono text-slate-400">
                  {notice.publicationDate}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                {notice.title}
              </h3>

              <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                <span className="text-cyan-400 font-mono font-semibold">
                  Survey Nos: {notice.surveyNumbers.join(', ')}
                </span>
                <span>•</span>
                <span>{notice.location.village}, {notice.location.district}</span>
              </div>

              <p className="text-xs text-slate-300 mt-3 line-clamp-3 bg-slate-900/60 p-3 rounded-lg border border-slate-800 font-mono leading-relaxed">
                {notice.rawOcrText}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="text-slate-300 font-medium">{notice.newspaperName}</span>
              <span className="text-cyan-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                View Full Notice Dossier
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
