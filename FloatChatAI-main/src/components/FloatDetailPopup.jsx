import React from 'react';

export default function FloatDetailPopup({ float, onClose, onAskAI, onViewProfile }) {
  if (!float) return null;

  const getStatusColor = (status) => {
    if (status === 'active') return 'bg-[#42e8d4] shadow-[0_0_8px_#42e8d4]';
    if (status === 'alert') return 'bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]';
    return 'bg-[#859490]';
  };

  return (
    <div className="absolute top-8 right-8 w-80 glass-popover rounded-2xl p-6 shadow-[0px_8px_32px_rgba(66,232,212,0.15)] z-20 animate-popup">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-[#9bffef] font-bold text-lg">{float.id}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className={`w-2 h-2 rounded-full ${getStatusColor(float.status)}`}></span>
            <span className="font-code-sm text-[11px] text-[#bacac6] uppercase tracking-wider">{float.status}</span>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="text-[#bacac6] hover:text-[#9bffef] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between border-b border-[#42e8d4]/10 pb-2">
          <span className="font-code-sm text-xs text-[#bacac6]">Location</span>
          <span className="font-code-sm text-xs text-[#e0e3e5]">
            {Math.abs(float.lat).toFixed(2)}°{float.lat >= 0 ? 'N' : 'S'}, {Math.abs(float.lon).toFixed(2)}°{float.lon >= 0 ? 'E' : 'W'}
          </span>
        </div>
        <div className="flex justify-between border-b border-[#42e8d4]/10 pb-2">
          <span className="font-code-sm text-xs text-[#bacac6]">Temperature</span>
          <span className="font-code-sm text-xs text-[#9bffef] font-semibold">{float.temp} °C</span>
        </div>
        <div className="flex justify-between border-b border-[#42e8d4]/10 pb-2">
          <span className="font-code-sm text-xs text-[#bacac6]">Salinity</span>
          <span className="font-code-sm text-xs text-[#e0e3e5]">{float.salinity} psu</span>
        </div>
        <div className="flex justify-between">
          <span className="font-code-sm text-xs text-[#bacac6]">Oxygen</span>
          <span className="font-code-sm text-xs text-[#e0e3e5]">{float.oxygen} µmol/kg</span>
        </div>
      </div>

      <div className="space-y-2.5">
        <button 
          onClick={onViewProfile}
          className="w-full bg-[#42e8d4] text-[#003731] py-2.5 rounded-xl text-sm font-bold hover:bg-[#9bffef] transition-all glow-btn"
        >
          View Profile
        </button>
        <button 
          onClick={onAskAI}
          className="w-full bg-transparent border border-[#42e8d4]/40 hover:bg-[#42e8d4]/8 py-2.5 rounded-xl text-sm text-[#9bffef] font-semibold transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">smart_toy</span>
          Ask AI About This Float
        </button>
      </div>
    </div>
  );
}
