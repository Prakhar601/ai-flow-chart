import React, { useState, useEffect, useRef } from 'react';
import { oceanDataService } from '../services/oceanDataService';
import FloatDetailPopup from '../components/FloatDetailPopup';

export default function OceanMap({ onSelectFloat }) {
  const [region, setRegion] = useState('global');
  const [dateStart, setDateStart] = useState('2023-01-01');
  const [dateEnd, setDateEnd] = useState('2024-06-30');
  const [maxDepth, setMaxDepth] = useState(2000);
  
  const [showActive, setShowActive] = useState(true);
  const [showInactive, setShowInactive] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  
  const [activeLayer, setActiveLayer] = useState('temperature');
  const [floats, setFloats] = useState([]);
  const [selectedFloat, setSelectedFloat] = useState(null);

  const canvasRef = useRef(null);
  
  // Map navigation state
  const scaleRef = useRef(1);
  const offsetXRef = useRef(0);
  const offsetYRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startDragRef = useRef({ x: 0, y: 0 });

  // Get active floats list
  useEffect(() => {
    const data = oceanDataService.getAllFloats();
    setFloats(data);
  }, []);

  // Filter floats for stats
  const filteredFloats = floats.filter(f => {
    if (f.status === 'active' && !showActive) return false;
    if (f.status === 'inactive' && !showInactive) return false;
    if (f.status === 'alert' && !showAlert) return false;
    if (region !== 'global' && !f.basin.toLowerCase().includes(region.toLowerCase())) return false;
    return true;
  });

  // Re-draw map on interaction
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Coordinate conversions
    const getCanvasCoords = (lon, lat) => {
      const W = canvas.width;
      const H = canvas.height;
      const px = ((lon + 180) / 360) * W * scaleRef.current + offsetXRef.current;
      const py = ((90 - lat) / 180) * H * scaleRef.current + offsetYRef.current;
      return [px, py];
    };

    const drawMap = () => {
      t += 0.012;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Radial dark ocean gradient
      const oceanBg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H));
      oceanBg.addColorStop(0, '#041224');
      oceanBg.addColorStop(1, '#020b17');
      ctx.fillStyle = oceanBg;
      ctx.fillRect(0, 0, W, H);

      // Map grid
      ctx.strokeStyle = 'rgba(66, 232, 212, 0.04)';
      ctx.lineWidth = 1;
      const gridCount = 12;
      for (let i = 0; i <= gridCount; i++) {
        const x = offsetXRef.current + i * ((W * scaleRef.current) / gridCount);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let i = 0; i <= 8; i++) {
        const y = offsetYRef.current + i * ((H * scaleRef.current) / 8);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Equator
      const [, eqY] = getCanvasCoords(0, 0);
      ctx.strokeStyle = 'rgba(66, 232, 212, 0.12)';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(0, eqY);
      ctx.lineTo(W, eqY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw floats
      filteredFloats.forEach(f => {
        const [cx, cy] = getCanvasCoords(f.lon, f.lat);
        if (cx < -20 || cx > W + 20 || cy < -20 || cy > H + 20) return;

        let col = '66, 232, 212'; // Default teal
        if (f.status === 'inactive') col = '133, 148, 144';
        if (f.status === 'alert') col = '255, 180, 171';

        const wave = Math.sin(t + f.wmo) * 0.5 + 0.5;

        // Outer pulsing ring
        ctx.beginPath();
        ctx.arc(cx, cy, (12 + wave * 8) * scaleRef.current, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${col}, ${0.08 + wave * 0.06})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner pulsing ring
        ctx.beginPath();
        ctx.arc(cx, cy, (6 + wave * 4) * scaleRef.current, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${col}, ${0.2 + wave * 0.1})`;
        ctx.stroke();

        // Center dot
        ctx.beginPath();
        ctx.arc(cx, cy, 4 * scaleRef.current, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col}, 0.95)`;
        ctx.fill();

        // Layer color overlays
        if (activeLayer !== 'temperature' && f.status === 'active') {
          ctx.beginPath();
          ctx.arc(cx, cy, 8 * scaleRef.current, 0, Math.PI * 2);
          ctx.fillStyle = activeLayer === 'salinity' ? 'rgba(184, 199, 229, 0.15)' : 'rgba(48, 221, 202, 0.15)';
          ctx.fill();
        }
      });

      // Render dense coordinate clusters
      const clusters = [
        { lat: 35, lon: -35, count: 68 },
        { lat: -12, lon: 155, count: 124 },
        { lat: 25, lon: 65, count: 48 }
      ];
      clusters.forEach(c => {
        const [cx, cy] = getCanvasCoords(c.lon, c.lat);
        if (cx < 0 || cx > W || cy < 0 || cy > H) return;

        const r = 18 * scaleRef.current;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(66, 232, 212, 0.15)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(66, 232, 212, 0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = '#9bffef';
        ctx.font = `bold ${Math.max(10, 11 * scaleRef.current)}px JetBrains Mono`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.count, cx, cy);
      });

      animId = requestAnimationFrame(drawMap);
    };

    drawMap();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animId);
    };
  }, [filteredFloats, activeLayer]);

  // Click handler to select floats
  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const getCanvasCoords = (lon, lat) => {
      const W = canvas.width;
      const H = canvas.height;
      const px = ((lon + 180) / 360) * W * scaleRef.current + offsetXRef.current;
      const py = ((90 - lat) / 180) * H * scaleRef.current + offsetYRef.current;
      return [px, py];
    };

    let closest = null;
    let minDist = 22;

    filteredFloats.forEach(f => {
      const [cx, cy] = getCanvasCoords(f.lon, f.lat);
      const d = Math.hypot(cx - mx, cy - my);
      if (d < minDist) {
        minDist = d;
        closest = f;
      }
    });

    setSelectedFloat(closest);
  };

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    startDragRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startDragRef.current.x;
    const dy = e.clientY - startDragRef.current.y;
    offsetXRef.current += dx;
    offsetYRef.current += dy;
    startDragRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleZoom = (factor) => {
    scaleRef.current = Math.min(Math.max(scaleRef.current * factor, 0.4), 6);
  };

  const resetView = () => {
    scaleRef.current = 1;
    offsetXRef.current = 0;
    offsetYRef.current = 0;
  };

  return (
    <div className="flex-1 flex overflow-hidden h-full">
      {/* Map canvas */}
      <div className="flex-1 relative bg-[#030d1a] overflow-hidden select-none">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Floating map navigation controls */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          <button 
            onClick={() => handleZoom(1.15)}
            className="glass-panel w-9 h-9 border border-[#42e8d4]/20 rounded-lg text-[#9bffef] flex items-center justify-center hover:bg-[#42e8d4]/10 transition-colors"
            title="Zoom in"
          >
            <span className="material-symbols-outlined text-[22px]">add</span>
          </button>
          <button 
            onClick={() => handleZoom(0.85)}
            className="glass-panel w-9 h-9 border border-[#42e8d4]/20 rounded-lg text-[#9bffef] flex items-center justify-center hover:bg-[#42e8d4]/10 transition-colors"
            title="Zoom out"
          >
            <span className="material-symbols-outlined text-[22px]">remove</span>
          </button>
          <button 
            onClick={resetView}
            className="glass-panel w-9 h-9 border border-[#42e8d4]/20 rounded-lg text-[#9bffef] flex items-center justify-center hover:bg-[#42e8d4]/10 transition-colors"
            title="Reset map view"
          >
            <span className="material-symbols-outlined text-[19px]">center_focus_strong</span>
          </button>
        </div>

        {/* Legend */}
        <div className="glass-panel absolute bottom-4 left-4 p-4 rounded-xl border border-[#42e8d4]/20 pointer-events-none select-none">
          <div className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">FLOAT STATUS</div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#e0e3e5]">
              <span className="w-2 h-2 rounded-full bg-[#42e8d4] shadow-[0_0_6px_#42e8d4]"></span> Active
            </div>
            <div className="flex items-center gap-2 text-xs text-[#e0e3e5]">
              <span className="w-2 h-2 rounded-full bg-[#b8c7e5]"></span> Inactive
            </div>
            <div className="flex items-center gap-2 text-xs text-[#e0e3e5]">
              <span className="w-2 h-2 rounded-full bg-[#ffb4ab] shadow-[0_0_6px_#ffb4ab]"></span> Alert
            </div>
          </div>
        </div>

        {/* Float Popup */}
        {selectedFloat && (
          <FloatDetailPopup
            float={selectedFloat}
            onClose={() => setSelectedFloat(null)}
            onAskAI={() => onSelectFloat(selectedFloat)}
            onViewProfile={() => onSelectFloat(selectedFloat)}
          />
        )}

        {/* Float stats */}
        <div className="glass-panel absolute top-4 right-4 p-3.5 rounded-xl border border-[#42e8d4]/20 min-w-[160px]">
          <div className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-1">VISIBLE FLOATS</div>
          <div className="text-2xl font-bold text-[#9bffef]">{filteredFloats.length}</div>
          <div className="font-code-sm text-[10px] text-[#42e8d4]/70 mt-0.5">Active Telemetry</div>
        </div>
      </div>

      {/* Sidebar Filters */}
      <div className="glass-panel w-72 shrink-0 border-l border-[#42e8d4]/18 p-5 flex flex-col gap-5 overflow-y-auto z-10">
        <h2 className="text-base font-bold text-[#9bffef] border-b border-[#42e8d4]/15 pb-3">Map Filters</h2>
        
        <div>
          <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-widest mb-2">Ocean Basin</label>
          <select 
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full bg-[#06172d] border border-[#42e8d4]/30 text-[#e0e3e5] rounded-lg p-2.5 text-sm focus:border-[#42e8d4] focus:ring-0 outline-none"
          >
            <option value="global">Global Ocean</option>
            <option value="pacific">North Pacific</option>
            <option value="south-pacific">South Pacific</option>
            <option value="atlantic">North Atlantic</option>
            <option value="indian">Indian Ocean</option>
          </select>
        </div>

        <div>
          <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-widest mb-2">Date Range</label>
          <div className="space-y-2">
            <input 
              type="date" 
              value={dateStart}
              onChange={(e) => setDateStart(e.target.value)}
              className="w-full bg-[#06172d] border border-[#42e8d4]/30 text-[#e0e3e5] rounded-lg p-2.5 text-xs outline-none"
            />
            <input 
              type="date" 
              value={dateEnd}
              onChange={(e) => setDateEnd(e.target.value)}
              className="w-full bg-[#06172d] border border-[#42e8d4]/30 text-[#e0e3e5] rounded-lg p-2.5 text-xs outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-widest mb-2">Depth Range (m)</label>
          <div className="flex items-center gap-3">
            <span className="font-code-sm text-[10px] text-[#bacac6]">0</span>
            <input 
              type="range" 
              min={0}
              max={2000}
              value={maxDepth}
              onChange={(e) => setMaxDepth(parseInt(e.target.value))}
              className="flex-1 accent-[#42e8d4]"
            />
            <span className="font-code-sm text-[10px] text-[#9bffef] font-semibold">{maxDepth}m</span>
          </div>
        </div>

        <div>
          <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-widest mb-2.5">Float Status</label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[#e0e3e5] select-none">
              <input 
                type="checkbox" 
                checked={showActive}
                onChange={() => setShowActive(!showActive)}
                className="rounded border-[#42e8d4]/30 bg-[#06172d] text-[#42e8d4] focus:ring-0"
              />
              Active <span className="font-code-sm text-xs text-[#bacac6]">(3,842)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[#e0e3e5] select-none">
              <input 
                type="checkbox" 
                checked={showInactive}
                onChange={() => setShowInactive(!showInactive)}
                className="rounded border-[#42e8d4]/30 bg-[#06172d] text-[#42e8d4] focus:ring-0"
              />
              Inactive <span className="font-code-sm text-xs text-[#bacac6]">(4,211)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[#e0e3e5] select-none">
              <input 
                type="checkbox" 
                checked={showAlert}
                onChange={() => setShowAlert(!showAlert)}
                className="rounded border-[#42e8d4]/30 bg-[#06172d] text-[#42e8d4] focus:ring-0"
              />
              Needs Attention <span className="font-code-sm text-xs text-[#bacac6]">(142)</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block font-code-sm text-[10px] text-[#bacac6] uppercase tracking-widest mb-2">Overlay Layer</label>
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setActiveLayer('temperature')}
              className={`chip justify-start w-full ${activeLayer === 'temperature' ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined text-xs">thermostat</span>Temperature
            </button>
            <button 
              onClick={() => setActiveLayer('salinity')}
              className={`chip justify-start w-full ${activeLayer === 'salinity' ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined text-xs">water_drop</span>Salinity
            </button>
            <button 
              onClick={() => setActiveLayer('oxygen')}
              className={`chip justify-start w-full ${activeLayer === 'oxygen' ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined text-xs">air</span>Dissolved O₂
            </button>
            <button 
              onClick={() => setActiveLayer('chlorophyll')}
              className={`chip justify-start w-full ${activeLayer === 'chlorophyll' ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined text-xs">eco</span>Chlorophyll
            </button>
          </div>
        </div>

        <button 
          onClick={resetView}
          className="mt-auto w-full border border-[#42e8d4]/40 bg-[#42e8d4]/8 hover:bg-[#42e8d4]/16 py-2.5 rounded-xl text-[#9bffef] font-semibold text-sm transition-all"
        >
          Reset View Map
        </button>
      </div>
    </div>
  );
}
