import React from 'react';

export default function Sidebar({ currentView, setView, onOpenSavedQueries, isMobileOpen, toggleMobileSidebar }) {
  const menuItems = [
    { id: 'chat', label: 'FloatChat AI', icon: 'smart_toy' },
    { id: 'map', label: 'Ocean Map', icon: 'public' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics' },
    { id: 'explorer', label: 'Float Explorer', icon: 'explore' },
    { id: 'export', label: 'Export Data', icon: 'ios_share' }
  ];

  return (
    <>
      {/* Mobile background overlay */}
      {isMobileOpen && (
        <div 
          onClick={toggleMobileSidebar}
          className="fixed inset-0 bg-black/60 z-45 md:hidden"
        />
      )}

      <nav 
        className={`fixed left-0 top-0 h-full w-[280px] z-50 flex flex-col py-8
          bg-[#0a192f]/92 backdrop-blur-3xl border-r border-[#42e8d4]/25 shadow-lg
          transition-transform duration-300 md:translate-x-0
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="px-6 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#42e8d4]/15 border border-[#42e8d4]/35 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#42e8d4] text-[22px]">waves</span>
            </div>
            <div>
              <div className="font-bold text-lg text-[#9bffef] tracking-tight">FloatChat</div>
              <div className="font-code-sm text-[10px] text-[#42e8d4]/70 uppercase tracking-widest">ARGO Connected</div>
            </div>
          </div>
          <button 
            onClick={toggleMobileSidebar}
            className="md:hidden text-[#bacac6] hover:text-[#9bffef]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          <div className="px-4 py-2">
            <span className="font-code-sm text-[10px] text-[#bacac6]/40 uppercase tracking-wider">Navigation</span>
          </div>
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setView(item.id); toggleMobileSidebar(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left
                ${currentView === item.id 
                  ? 'text-[#9bffef] bg-[#42e8d4]/12 border-l-2 border-[#42e8d4] font-semibold' 
                  : 'text-[#bacac6] hover:text-[#9bffef] hover:bg-[#42e8d4]/7 border-l-2 border-transparent'}`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span className="text-[15px]">{item.label}</span>
            </button>
          ))}

          <div className="px-4 py-4">
            <span className="font-code-sm text-[10px] text-[#bacac6]/40 uppercase tracking-wider">Data</span>
          </div>
          <button
            onClick={onOpenSavedQueries}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#bacac6] hover:text-[#9bffef] hover:bg-[#42e8d4]/7 border-l-2 border-transparent text-left"
          >
            <span className="material-symbols-outlined text-xl">bookmark</span>
            <span className="text-[15px]">Saved Queries</span>
          </button>
        </div>

        <div className="border-t border-[#42e8d4]/12 px-6 pt-4 mt-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl text-[#bacac6]">account_circle</span>
            <div>
              <div className="text-sm font-semibold text-[#e0e3e5]">Dr. Marina Chen</div>
              <div className="text-xs text-[#bacac6]">Oceanographer</div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
