import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { OCRScanner } from './components/OCRScanner';
import { NoticeFeed } from './components/NoticeFeed';
import { SubscriptionManager } from './components/SubscriptionManager';
import { WatchlistManager } from './components/WatchlistManager';
import { NoticeDetailModal } from './components/NoticeDetailModal';

import { 
  mockNotices, 
  mockSubscriptions, 
  mockClientWatchlists, 
  mockSystemStats 
} from './mockData';

import { DisputeNotice, NewspaperSubscription, ClientWatchlist, LandParcel } from './types';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [notices, setNotices] = useState<DisputeNotice[]>(mockNotices);
  const [subscriptions, setSubscriptions] = useState<NewspaperSubscription[]>(mockSubscriptions);
  const [watchlists, setWatchlists] = useState<ClientWatchlist[]>(mockClientWatchlists);
  const [stats, setStats] = useState(mockSystemStats);

  const [selectedNotice, setSelectedNotice] = useState<DisputeNotice>(mockNotices[0]);
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);

  const handleSelectNotice = (notice: DisputeNotice) => {
    setSelectedNotice(notice);
  };

  const handleOpenScanner = () => {
    setActiveTab('scanner');
  };

  const handleAnalyzeNotice = (notice: DisputeNotice) => {
    setSelectedNotice(notice);
    setShowDetailModal(true);
  };

  const handleAddSubscription = (newSub: NewspaperSubscription) => {
    setSubscriptions([newSub, ...subscriptions]);
    setStats(prev => ({
      ...prev,
      connectedNewspapers: prev.connectedNewspapers + 1
    }));
  };

  const handleAddParcel = (clientId: string, newParcel: LandParcel) => {
    setWatchlists(prev => prev.map(client => {
      if (client.id === clientId) {
        return {
          ...client,
          monitoredParcels: [newParcel, ...client.monitoredParcels]
        };
      }
      return client;
    }));
  };

  const handleUpdateNoticeStatus = (noticeId: string, status: DisputeNotice['status']) => {
    setNotices(prev => prev.map(n => {
      if (n.id === noticeId) {
        return { ...n, status };
      }
      return n;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      {/* App Header & Ticker */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        notices={notices}
        activeAlertsCount={notices.filter(n => n.status === 'NEW_ALERT').length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <Dashboard
            stats={stats}
            notices={notices}
            watchlists={watchlists}
            onSelectNotice={handleAnalyzeNotice}
            onOpenScanner={handleOpenScanner}
          />
        )}

        {activeTab === 'scanner' && (
          <OCRScanner
            notices={notices}
            selectedNotice={selectedNotice}
            onSelectNotice={handleSelectNotice}
            onAnalyzeNotice={handleAnalyzeNotice}
          />
        )}

        {activeTab === 'feed' && (
          <NoticeFeed
            notices={notices}
            onSelectNotice={handleAnalyzeNotice}
          />
        )}

        {activeTab === 'subscriptions' && (
          <SubscriptionManager
            subscriptions={subscriptions}
            onAddSubscription={handleAddSubscription}
          />
        )}

        {activeTab === 'watchlists' && (
          <WatchlistManager
            watchlists={watchlists}
            onAddParcel={handleAddParcel}
          />
        )}
      </main>

      {/* Notice Detail Dossier Modal */}
      {showDetailModal && (
        <NoticeDetailModal
          notice={selectedNotice}
          onClose={() => setShowDetailModal(false)}
          onUpdateStatus={handleUpdateNoticeStatus}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 bg-slate-950/80 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">TerraGuard AI Platform</span>
            <span>•</span>
            <span>Automated Land Dispute Monitoring & Newspaper Acquisition System</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>Powered by Regional Newspaper OCR v4</span>
            <span>•</span>
            <span className="text-cyan-400">Real Estate Client Intelligence Engine</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
