import React from 'react';

export default function LandingPage({ onExploreData, onTryAIChat }) {
  const features = [
    { icon: 'forum', title: 'Natural Language AI', desc: 'Query decades of ocean data simply by asking questions. Our specialized AI translates your natural language into complex database queries.', cols: 'md:col-span-2' },
    { icon: 'map', title: 'Interactive Maps', desc: 'Visualize ARGO float trajectories and sensor data points across the global ocean with high-performance WebGL mapping.', cols: '' },
    { icon: 'monitoring', title: 'Scientific Analytics', desc: 'Generate precise temperature, salinity, and pressure profiles with publication-ready charts.', cols: '' },
    { icon: 'manage_search', title: 'Smart Search', desc: 'Filter millions of observations by date range, geographic bounding box, float ID, or specific ocean basin instantly.', cols: '' },
    { icon: 'download', title: 'Data Export', desc: 'Download your queried datasets in standardized NetCDF, CSV, or JSON formats for offline analysis.', cols: '' }
  ];

  return (
    <div className="bg-[#101415] text-[#e0e3e5] min-h-screen overflow-x-hidden relative font-body-md select-none">
      {/* Top Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-[#42e8d4]/20 h-16 flex items-center justify-between px-6 md:px-8">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#42e8d4] text-2xl">waves</span>
          <span className="font-headline-sm text-lg font-bold text-[#42e8d4] tracking-tight">FloatChat</span>
        </div>
        <div>
          <button 
            onClick={onTryAIChat}
            className="font-code-sm text-[11px] text-[#42e8d4] hover:text-[#9bffef] uppercase tracking-widest px-4 py-2 border border-[#42e8d4]/30 rounded-full hover:bg-[#42e8d4]/10 transition-all"
          >
            Open App
          </button>
        </div>
      </nav>

      {/* Hero section */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Luminous background styling */}
        <div className="absolute inset-0 z-0 opacity-30 select-none pointer-events-none">
          <div 
            className="w-full h-full bg-cover bg-center mix-blend-screen opacity-65"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMe5C1hRWEfvcTLGvS-w8CHA7UrzHuEaiT3TXOaEoXGfWGEzowUjt7rckk0S409jx2tc1NZ7pWfjmPQDwNUrTc6DILvmgWNuZMH-9ZEKMbL8Z_CetB6TgvILzmRncNUpl3fCND8QA8oivXMYIkzoNWmkycE7GJKOkth_H7BqJklr_8d3CvfxS7Qhli2reYyj9K2kDZ5gAvZ-HxxpXMWxuyVXhpAVcwfuZBIYAabYmNA04k1r1TKZlb')` 
            }}
          />
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#42e8d4]/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#b8c7e5]/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

        <div className="container mx-auto px-6 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display-lg text-4xl md:text-5xl text-white mb-6 text-glow leading-tight font-bold">
              Talk to the Ocean.<br/>
              <span className="text-[#42e8d4]">Discover the Data.</span>
            </h1>
            <p className="text-base md:text-lg text-[#bacac6] mb-10 max-w-2xl leading-relaxed">
              An AI-powered conversational interface for discovering, querying and visualizing global ARGO ocean observations in real time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onExploreData}
                className="bg-[#42e8d4] text-[#003731] font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#9bffef] transition-all glow-shadow"
              >
                Explore Ocean Data
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button 
                onClick={onTryAIChat}
                className="glass-panel border-[#42e8d4] text-[#42e8d4] font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#42e8d4]/10 transition-all"
              >
                Try AI Chat
                <span class="material-symbols-outlined">chat</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 relative z-10 bg-[#101415]/95 border-t border-[#42e8d4]/10">
        <div className="container mx-auto px-6 md:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-2xl md:text-3xl text-white mb-3 font-semibold">Powerful Features for Deep Analysis</h2>
            <p className="text-sm md:text-base text-[#bacac6] max-w-xl mx-auto">Seamlessly interact with complex oceanographic datasets using natural language and advanced visualization tools.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feat, index) => (
              <div 
                key={index} 
                className={`glass-panel rounded-2xl p-8 hover:border-[#42e8d4]/50 transition-all duration-300 relative overflow-hidden group ${feat.cols}`}
              >
                {index === 0 && (
                  <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#42e8d4]/5 rounded-full blur-2xl group-hover:bg-[#42e8d4]/10 transition-all"></div>
                )}
                <span className="material-symbols-outlined text-[#42e8d4] text-4xl mb-4 block">{feat.icon}</span>
                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-[#bacac6] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#42e8d4]/20 bg-[#0b0f10] pt-16 pb-8">
        <div className="container mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[#42e8d4] text-2xl">waves</span>
                <span className="font-headline-sm text-lg font-bold text-[#42e8d4]">FloatChat</span>
              </div>
              <p className="text-[#bacac6] max-w-sm mb-4 text-xs leading-relaxed">
                Connecting researchers, students, and ocean enthusiasts with the world's largest underwater sensor network.
              </p>
            </div>
            <div>
              <h4 className="font-code-sm text-[10px] text-[#42e8d4] uppercase tracking-widest mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a className="text-[#bacac6] hover:text-[#9bffef] text-xs transition-colors" href="#">Documentation</a></li>
                <li><a className="text-[#bacac6] hover:text-[#9bffef] text-xs transition-colors" href="#">API Reference</a></li>
                <li><a className="text-[#bacac6] hover:text-[#9bffef] text-xs transition-colors" href="#">ARGO Program</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-code-sm text-[10px] text-[#42e8d4] uppercase tracking-widest mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a className="text-[#bacac6] hover:text-[#9bffef] text-xs transition-colors" href="#">Privacy Policy</a></li>
                <li><a className="text-[#bacac6] hover:text-[#9bffef] text-xs transition-colors" href="#">Terms of Service</a></li>
                <li className="flex items-center gap-2 mt-4 text-xs text-[#bacac6]">
                  <span className="w-2 h-2 rounded-full bg-[#42e8d4] animate-pulse"></span>
                  System Status: All Operational
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#42e8d4]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#bacac6]/50 gap-4">
            <p>© 2024 FloatChat Platform. All rights reserved.</p>
            <p>Powered by Open Ocean Data.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
