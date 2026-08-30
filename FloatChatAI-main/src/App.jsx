import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import LandingPage from './pages/LandingPage';
import ChatPanel from './pages/ChatPanel';
import OceanMap from './pages/OceanMap';
import AnalyticsPanel from './pages/AnalyticsPanel';
import FloatExplorer from './pages/FloatExplorer';
import ExportPanel from './pages/ExportPanel';

export default function App() {
  const [page, setPage] = useState('landing'); // 'landing' or 'app'
  const [view, setView] = useState('chat'); // 'chat', 'map', 'analytics', 'explorer', 'export'
  const [prefilledQuery, setPrefilledQuery] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Sync hash routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (['chat', 'map', 'analytics', 'explorer', 'export'].includes(hash)) {
        setPage('app');
        setView(hash);
      } else if (hash === 'landing' || !hash) {
        setPage('landing');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigateView = (targetView) => {
    setView(targetView);
    window.location.hash = targetView;
  };

  const handleSelectFloatFromOtherView = (float) => {
    setPrefilledQuery(`Tell me detailed information about float ${float.id}`);
    handleNavigateView('chat');
  };

  const handleGlobalSearch = (query) => {
    setGlobalSearch(query);
    const q = query.toLowerCase();
    
    // Auto route based on keywords
    if (q.includes('float') || q.match(/wmo|5[89]\d{5}/)) {
      handleNavigateView('explorer');
    } else if (q.includes('map') || q.includes('region')) {
      handleNavigateView('map');
    } else if (q.includes('analytic') || q.includes('chart') || q.includes('trend')) {
      handleNavigateView('analytics');
    }
  };

  if (page === 'landing') {
    return (
      <LandingPage 
        onExploreData={() => { setPage('app'); handleNavigateView('map'); }}
        onTryAIChat={() => { setPage('app'); handleNavigateView('chat'); }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#06172D] text-[#e0e3e5] relative flex overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle at 50% -20%, rgba(66, 232, 212, 0.15) 0%, transparent 70%)' }}></div>

      {/* Sidebar navigation */}
      <Sidebar 
        currentView={view}
        setView={handleNavigateView}
        isMobileOpen={isMobileSidebarOpen}
        toggleMobileSidebar={setIsMobileSidebarOpen}
        onOpenSavedQueries={() => {
          setPrefilledQuery('Show me saved queries');
          handleNavigateView('chat');
        }}
      />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-h-screen relative md:ml-[280px] overflow-hidden">
        {/* Top header bar */}
        <Topbar 
          onSearch={handleGlobalSearch}
          toggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          setView={handleNavigateView}
        />

        {/* Content View routers */}
        <main className="flex-1 pt-[60px] h-[calc(100vh-60px)] overflow-hidden relative z-10 flex flex-col">
          {view === 'chat' && (
            <ChatPanel 
              navigateView={handleNavigateView}
              prefilledQuery={prefilledQuery}
              setPrefilledQuery={setPrefilledQuery}
            />
          )}

          {view === 'map' && (
            <OceanMap 
              onSelectFloat={handleSelectFloatFromOtherView}
            />
          )}

          {view === 'analytics' && (
            <AnalyticsPanel 
              onAskAI={(q) => {
                setPrefilledQuery(q);
                handleNavigateView('chat');
              }}
            />
          )}

          {view === 'explorer' && (
            <FloatExplorer 
              onSelectFloat={handleSelectFloatFromOtherView}
            />
          )}

          {view === 'export' && (
            <ExportPanel />
          )}
        </main>
      </div>
    </div>
  );
}
