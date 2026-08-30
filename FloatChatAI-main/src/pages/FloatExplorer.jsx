import React, { useState, useEffect } from 'react';
import { oceanDataService } from '../services/oceanDataService';

export default function FloatExplorer({ onSelectFloat }) {
  const [floats, setFloats] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [activeFilters, setActiveFilters] = useState({ status: 'all', basin: null });

  useEffect(() => {
    fetchFloats();
  }, [searchQuery, sortBy, activeFilters]);

  const fetchFloats = () => {
    const data = oceanDataService.filterFloats({
      query: searchQuery,
      status: activeFilters.status,
      basin: activeFilters.basin
    });

    // Handle sort
    if (sortBy === 'temp') {
      data.sort((a, b) => b.temp - a.temp);
    } else if (sortBy === 'recent') {
      data.sort((a, b) => a.lastPing.localeCompare(b.lastPing));
    } else if (sortBy === 'sal') {
      data.sort((a, b) => b.salinity - a.salinity);
    } else {
      data.sort((a, b) => a.id.localeCompare(b.id));
    }

    setFloats(data);
  };

  const getStatusColor = (status) => {
    if (status === 'active') return 'bg-[#42e8d4] shadow-[0_0_8px_#42e8d4]';
    if (status === 'alert') return 'bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]';
    return 'bg-[#859490]';
  };

  const toggleFilterChip = (type, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [type]: prev[type] === value ? (type === 'status' ? 'all' : null) : value
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 pb-20 select-none">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#9bffef] tracking-tight">Float Explorer</h1>
          <p className="text-xs text-[#bacac6] mt-0.5">Browse and search the global ARGO float network</p>
        </div>
        <div className="flex gap-3 items-center w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-none">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#bacac6] text-lg pointer-events-none">search</span>
            <input 
              type="text" 
              placeholder="Search WMO, region, status…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full lg:w-60 bg-[#06172d] border border-[#42e8d4]/30 rounded-lg py-2 pl-10 pr-4 text-sm text-[#e0e3e5] focus:outline-none"
            />
          </div>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#0b1f3a] border border-[#42e8d4]/20 text-[#bacac6] text-xs font-code-sm rounded-lg p-2.5 outline-none"
          >
            <option value="id">Sort: Float ID</option>
            <option value="temp">Sort: Temperature</option>
            <option value="sal">Sort: Salinity</option>
            <option value="recent">Sort: Most Recent</option>
          </select>
        </div>
      </div>

      {/* Filter chips list */}
      <div className="flex gap-2 flex-wrap mb-5">
        <button 
          onClick={() => setActiveFilters(prev => ({ ...prev, status: 'all' }))}
          className={`chip ${activeFilters.status === 'all' ? 'active' : ''}`}
        >
          All Floats
        </button>
        <button 
          onClick={() => toggleFilterChip('status', 'active')}
          className={`chip ${activeFilters.status === 'active' ? 'active' : ''}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#42e8d4]"></span>Active
        </button>
        <button 
          onClick={() => toggleFilterChip('status', 'inactive')}
          className={`chip ${activeFilters.status === 'inactive' ? 'active' : ''}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#859490]"></span>Inactive
        </button>
        <button 
          onClick={() => toggleFilterChip('status', 'alert')}
          className={`chip ${activeFilters.status === 'alert' ? 'active' : ''}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffb4ab]"></span>Needs Attention
        </button>
        
        {['Pacific', 'Atlantic', 'Indian'].map(basin => (
          <button
            key={basin}
            onClick={() => toggleFilterChip('basin', basin)}
            className={`chip ${activeFilters.basin === basin ? 'active' : ''}`}
          >
            {basin}
          </button>
        ))}
      </div>

      {/* Telemetry data table grid */}
      <div className="glass-panel rounded-xl overflow-hidden border border-[#42e8d4]/14 glow-shadow">
        <div className="grid grid-cols-[2fr_2fr_1.5fr_1.2fr_1.2fr_1.2fr_1fr] padding py-3 px-5 border-b border-[#42e8d4]/15 bg-[#0b1f3a]/30 gap-2">
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Float ID</span>
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Location</span>
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Basin</span>
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Temp</span>
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Salinity</span>
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Last Ping</span>
          <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Status</span>
        </div>
        
        <div className="divide-y divide-[#42e8d4]/8 max-h-[calc(100vh-320px)] overflow-y-auto">
          {floats.length === 0 ? (
            <div className="text-center py-12 text-[#bacac6] text-sm">
              <span className="material-symbols-outlined text-4xl block mb-2 text-[#42e8d4]/20">search_off</span>
              No floats match your search criteria.
            </div>
          ) : (
            floats.map(f => (
              <div 
                key={f.id}
                onClick={() => onSelectFloat(f)}
                className="grid grid-cols-[2fr_2fr_1.5fr_1.2fr_1.2fr_1.2fr_1fr] py-3.5 px-5 hover:bg-[#42e8d4]/5 transition-colors cursor-pointer items-center gap-2"
              >
                <div>
                  <div className="font-code-sm font-semibold text-[#9bffef] text-sm">{f.id}</div>
                  <div className="font-code-sm text-[10px] text-[#bacac6]">{f.wmo}</div>
                </div>
                <div className="font-code-sm text-xs text-[#e0e3e5]">
                  {Math.abs(f.lat).toFixed(2)}°{f.lat >= 0 ? 'N' : 'S'}, {Math.abs(f.lon).toFixed(2)}°{f.lon >= 0 ? 'E' : 'W'}
                </div>
                <div className="text-xs text-[#bacac6]">{f.basin}</div>
                <div className={`font-code-sm text-sm ${f.temp > 24 ? 'text-[#ffb4ab]' : f.temp < 10 ? 'text-[#b8c7e5]' : 'text-[#9bffef]'}`}>
                  {f.temp}°C
                </div>
                <div className="font-code-sm text-sm text-[#e0e3e5]">{f.salinity}</div>
                <div className="font-code-sm text-xs text-[#bacac6]">{f.lastPing}</div>
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor(f.status)}`}></span>
                  <span className="text-xs text-[#bacac6] capitalize">{f.status}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
