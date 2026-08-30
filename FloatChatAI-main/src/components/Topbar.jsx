import React from 'react';

export default function Topbar({ onSearch, toggleMobileSidebar, setView }) {
  return (
    <header className="fixed top-0 left-0 md:left-[280px] right-0 h-[60px] z-40 flex items-center justify-between px-6 bg-[#06172d]/88 backdrop-blur-md border-b border-[#42e8d4]/14">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={toggleMobileSidebar}
          className="md:hidden text-[#bacac6] hover:text-[#9bffef] p-1 rounded-lg"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>
        
        <div className="relative max-w-md w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#bacac6] text-lg pointer-events-none">search</span>
          <input 
            type="text" 
            placeholder="Search floats, regions, metrics…" 
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-[#0b1f3a]/50 border border-[#42e8d4]/20 rounded-full py-2 pl-10 pr-4 text-sm text-[#e0e3e5] focus:outline-none focus:border-[#42e8d4]/60 focus:shadow-[0_0_12px_rgba(66,232,212,0.2)] transition-all font-body-md"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setView('analytics')}
          className="px-4 py-1.5 bg-[#42e8d4]/12 border border-[#42e8d4]/30 text-[#9bffef] rounded-lg font-code-sm text-xs font-semibold tracking-wider hover:bg-[#42e8d4]/22 transition-all flex items-center gap-2"
        >
          <span className="w-2 h-2 bg-[#42e8d4] rounded-full animate-pulse shadow-[0_0_8px_#42e8d4]"></span>
          LIVE DATA
        </button>

        <button className="text-[#bacac6] hover:text-[#9bffef] p-2 hover:bg-[#42e8d4]/8 rounded-xl transition-all relative">
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ffb4ab] rounded-full animate-pulse"></span>
          <span className="material-symbols-outlined text-2xl">notifications</span>
        </button>
      </div>
    </header>
  );
}
