import React, { useState } from 'react';
import { 
  X, 
  ShieldAlert, 
  MapPin, 
  FileText, 
  Phone, 
  Send, 
  Download, 
  Clock, 
  User, 
  Building, 
  CheckCircle,
  Sparkles,
  AlertTriangle,
  Printer
} from 'lucide-react';
import { DisputeNotice } from '../types';

interface NoticeDetailModalProps {
  notice: DisputeNotice;
  onClose: () => void;
  onUpdateStatus: (noticeId: string, status: DisputeNotice['status']) => void;
}

export const NoticeDetailModal: React.FC<NoticeDetailModalProps> = ({
  notice,
  onClose,
  onUpdateStatus
}) => {
  const [activeTab, setActiveTab] = useState<'DOSSIER' | 'LEGAL_REPLY'>('DOSSIER');
  const [dispatchSuccess, setDispatchSuccess] = useState(false);

  const handleDispatchNotice = () => {
    setDispatchSuccess(true);
    onUpdateStatus(notice.id, 'LEGAL_NOTICE_DISPATCHED');
    setTimeout(() => {
      setDispatchSuccess(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-panel rounded-2xl max-w-4xl w-full border border-slate-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="p-6 bg-slate-900/90 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                notice.severity === 'CRITICAL'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/40'
                  : notice.severity === 'HIGH'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-emerald-500 text-slate-950'
              }`}>
                {notice.severity} RISK ({notice.riskScore}/100)
              </span>

              <span className="text-xs font-mono text-cyan-400">
                [{notice.id}]
              </span>

              <span className="text-xs text-slate-400">
                Published: {notice.publicationDate} ({notice.newspaperName})
              </span>
            </div>

            <h2 className="text-lg font-bold text-white tracking-tight">
              {notice.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center gap-4 px-6 border-b border-slate-800 bg-slate-900/40">
          <button
            onClick={() => setActiveTab('DOSSIER')}
            className={`py-3 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'DOSSIER'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            Extracted Dossier & Scan
          </button>

          <button
            onClick={() => setActiveTab('LEGAL_REPLY')}
            className={`py-3 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'LEGAL_REPLY'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            AI Auto-Generated Objection Reply
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeTab === 'DOSSIER' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Scan Clipping */}
              <div className="space-y-3">
                <span className="text-slate-400 font-semibold block">Original Newspaper Clipping Scan:</span>
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900 p-2">
                  <img
                    src={notice.scanImageUrl}
                    alt="Scan"
                    className="w-full h-[280px] object-cover rounded-lg"
                  />
                </div>

                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-slate-400 font-semibold block">Advocate & Filing Law Firm:</span>
                  <p className="text-slate-200 font-bold">{notice.advocateDetails.name}</p>
                  <p className="text-slate-400">{notice.advocateDetails.firm}</p>
                  <p className="text-cyan-400 font-mono flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {notice.advocateDetails.contact}
                  </p>
                  <p className="text-slate-500">{notice.advocateDetails.address}</p>
                </div>
              </div>

              {/* Parsed Info */}
              <div className="space-y-4">
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-slate-400 font-semibold block">Extracted Legal Text:</span>
                  <p className="text-slate-300 font-mono leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-900 whitespace-pre-wrap max-h-48 overflow-y-auto">
                    {notice.rawOcrText}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">Survey / Plot Nos:</span>
                    <span className="text-cyan-300 font-bold font-mono text-sm">
                      {notice.surveyNumbers.join(', ')}
                    </span>
                  </div>

                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">Objection Expiry:</span>
                    <span className="text-amber-400 font-bold font-mono text-sm">
                      {notice.objectionExpiryDate} ({notice.objectionDeadlineDays} days left)
                    </span>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-400 font-semibold block">Disputants & Claimants:</span>
                  <p className="text-slate-300"><strong className="text-rose-400">Claimant:</strong> {notice.claimants.join(', ')}</p>
                  <p className="text-slate-300"><strong className="text-emerald-400">Land Owner:</strong> {notice.landOwners.join(', ')}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Legal Reply Generator */
            <div className="space-y-4">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-slate-300 space-y-3 leading-relaxed">
                <div className="flex items-center justify-between text-xs text-amber-400 border-b border-slate-800 pb-2">
                  <span>FORMAL LEGAL OBJECTION DRAFT (DRAFTED BY TERRAGUARD AI)</span>
                  <span>CONFIDENTIAL</span>
                </div>

                <p>To,</p>
                <p><strong>{notice.advocateDetails.name}</strong><br/>{notice.advocateDetails.firm}<br/>{notice.advocateDetails.address}</p>
                
                <p><strong>SUBJECT: FORMAL WRITTEN OBJECTION TO PUBLIC NOTICE DATED {notice.publicationDate} IN {notice.newspaperName.toUpperCase()} REGARDING SURVEY NO. {notice.surveyNumbers.join(', ')}</strong></p>

                <p>Respected Sir/Madam,</p>

                <p>Under instructions from our client <strong>Apex Realty Developers Ltd.</strong>, we hereby submit this formal objection to your public caution notice dated {notice.publicationDate}.</p>

                <p>1. Our client is the lawful purchaser/title holder of property bearing Survey No. {notice.surveyNumbers.join(', ')}, Village {notice.location.village}, District {notice.location.district}.</p>
                <p>2. The claims put forth by {notice.claimants.join(', ')} are frivolous, baseless, and aimed at illegally stalling ongoing project development.</p>

                <p>We call upon your office to withdraw the public caution notice within 7 days, failing which legal proceedings for slander of title will be initiated.</p>

                <p>Yours faithfully,<br/>Legal Counsel Cell, TerraGuard AI Network</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {dispatchSuccess && (
              <span className="text-emerald-400 font-semibold text-xs flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                Legal Dispatch Sent to Client & Advocate!
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDispatchNotice}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-cyan-600/30 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Dispatch Legal Reply PDF & Alert Client
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
