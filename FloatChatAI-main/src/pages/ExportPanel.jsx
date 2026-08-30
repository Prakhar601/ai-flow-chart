import React, { useState } from 'react';

export default function ExportPanel() {
  const [format, setFormat] = useState('csv');
  const [basin, setBasin] = useState('Global Ocean');
  const [exports, setExports] = useState([]);
  
  const recentDownloads = [
    { name: 'argo_global_temp_salinity_2023.csv', info: '248.3 MB · Global · 2023-01-01 to 2023-12-31', type: 'csv' },
    { name: 'argo_pacific_bgc_2022.nc', info: '1.2 GB · Pacific · 2022-01-01 to 2022-12-31', type: 'netcdf' }
  ];

  const handleStartExport = () => {
    const id = Date.now();
    const newExport = {
      id,
      name: `argo_${basin.toLowerCase().replace(/\s+/g, '_')}_2023.${format}`,
      progress: 0,
      status: 'Initializing…',
      size: format === 'netcdf' ? '1.4 GB' : format === 'csv' ? '210 MB' : '315 MB'
    };

    setExports(prev => [newExport, ...prev]);

    // Simulate progress timer
    const stages = ['Querying database…', 'Filtering observations…', 'Applying QC flags…', 'Compressing…', 'Complete'];
    let pct = 0;
    let stageIdx = 0;

    const interval = setInterval(() => {
      pct = Math.min(pct + Math.random() * 12 + 4, 100);
      
      if (stageIdx < stages.length && pct > stageIdx * 20) {
        stageIdx++;
      }

      setExports(prev => prev.map(exp => {
        if (exp.id === id) {
          return {
            ...exp,
            progress: Math.round(pct),
            status: pct >= 100 ? `✓ Complete — ${exp.size}` : stages[Math.min(stageIdx, stages.length - 1)]
          };
        }
        return exp;
      }));

      if (pct >= 100) {
        clearInterval(interval);
      }
    }, 200);
  };

  const handleDownload = (id) => {
    setExports(prev => prev.map(exp => {
      if (exp.id === id) {
        return { ...exp, downloaded: true };
      }
      return exp;
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 pb-20 select-none">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#9bffef] tracking-tight">Data Export</h1>
        <p className="text-xs text-[#bacac6] mt-0.5">Download ARGO observation datasets in standardized formats</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Configuration settings card */}
        <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#42e8d4]">tune</span>
            Export Configuration
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">Format</label>
              <div className="flex gap-2">
                {['csv', 'netcdf', 'json'].map(fmt => (
                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    className={`chip uppercase ${format === fmt ? 'active' : ''}`}
                  >
                    <span className="material-symbols-outlined text-xs">
                      {fmt === 'csv' ? 'table_view' : fmt === 'netcdf' ? 'dataset' : 'data_object'}
                    </span>
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">Ocean Basin</label>
              <select 
                value={basin}
                onChange={(e) => setBasin(e.target.value)}
                className="w-full bg-[#06172d] border border-[#42e8d4]/30 text-[#e0e3e5] rounded-lg p-2.5 text-sm focus:border-[#42e8d4] focus:ring-0 outline-none"
              >
                <option>Global Ocean</option>
                <option>North Pacific</option>
                <option>South Pacific</option>
                <option>North Atlantic</option>
                <option>Indian Ocean</option>
              </select>
            </div>

            <div>
              <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">Date Range</label>
              <div className="flex gap-2">
                <input type="date" defaultValue="2023-01-01" className="flex-1 bg-[#06172d] border border-[#42e8d4]/30 text-[#e0e3e5] rounded-lg p-2.5 text-xs outline-none" />
                <input type="date" defaultValue="2024-06-30" className="flex-1 bg-[#06172d] border border-[#42e8d4]/30 text-[#e0e3e5] rounded-lg p-2.5 text-xs outline-none" />
              </div>
            </div>

            <div>
              <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2.5">Variables</label>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {['Temperature', 'Salinity', 'Dissolved O₂', 'Chlorophyll', 'pH', 'Pressure'].map(v => (
                  <label key={v} className="flex items-center gap-2 cursor-pointer text-sm text-[#e0e3e5] select-none">
                    <input type="checkbox" defaultChecked={['Temperature', 'Salinity', 'Pressure'].includes(v)} style={{ accentColor: '#42e8d4' }} className="rounded border-[#42e8d4]/30 bg-[#06172d] text-[#42e8d4]" />
                    {v}
                  </label>
                ))}
              </div>
            </div>

            <button 
              onClick={handleStartExport}
              className="w-full bg-[#42e8d4] text-[#003731] py-3 rounded-xl font-bold text-sm hover:bg-[#9bffef] transition-all glow-btn flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">download</span>
              Export Dataset
            </button>
          </div>
        </div>

        {/* Queued pipelines list */}
        <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow flex flex-col">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#42e8d4]">queue</span>
            Export Queue
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3 max-h-[290px]">
            {exports.length === 0 ? (
              <div className="text-center py-16 text-[#bacac6] text-sm">
                <span className="material-symbols-outlined text-4xl block mb-2 text-[#42e8d4]/20">inbox</span>
                No active exports queued. Configure and start one on the left.
              </div>
            ) : (
              exports.map(exp => (
                <div key={exp.id} className="p-3.5 bg-[#42e8d4]/5 border border-[#42e8d4]/15 rounded-xl flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-[#42e8d4]">
                        {exp.progress >= 100 ? 'check_circle' : 'pending'}
                      </span>
                      <span className="font-code-sm text-xs font-semibold text-[#e0e3e5] truncate max-w-[200px]">{exp.name}</span>
                    </div>
                    <span className="font-code-sm text-xs text-[#bacac6]">{exp.progress}%</span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-[#42e8d4]/15 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#30ddca] to-[#9bffef] transition-all duration-200" 
                      style={{ width: `${exp.progress}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center mt-1">
                    <span className={`font-code-sm text-[10px] ${exp.progress >= 100 ? 'text-[#42e8d4]' : 'text-[#bacac6]'}`}>
                      {exp.status}
                    </span>
                    {exp.progress >= 100 && (
                      <button 
                        onClick={() => handleDownload(exp.id)}
                        disabled={exp.downloaded}
                        className={`px-3 py-1 text-xs rounded-lg font-bold transition-all
                          ${exp.downloaded 
                            ? 'bg-[#42e8d4]/20 text-[#9bffef] cursor-default' 
                            : 'bg-[#42e8d4] text-[#003731] hover:bg-[#9bffef]'}`}
                      >
                        {exp.downloaded ? 'Downloaded ✓' : 'Download'}
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Previously downloaded files */}
      <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-[#42e8d4]">history</span>
          Recent Downloads
        </h3>
        <div className="space-y-3">
          {recentDownloads.map((dl, idx) => (
            <div key={idx} className="flex justify-between items-center p-3 bg-[#42e8d4]/4 border border-[#42e8d4]/10 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#42e8d4] text-xl">
                  {dl.type === 'csv' ? 'table_view' : 'dataset'}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#e0e3e5]">{dl.name}</div>
                  <div className="font-code-sm text-[10px] text-[#bacac6]">{dl.info}</div>
                </div>
              </div>
              <button className="border border-[#42e8d4]/30 hover:bg-[#42e8d4]/8 p-2 rounded-lg text-[#9bffef] transition-all">
                <span className="material-symbols-outlined text-sm">download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
