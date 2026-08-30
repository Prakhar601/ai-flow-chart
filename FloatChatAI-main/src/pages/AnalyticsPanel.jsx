import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

export default function AnalyticsPanel({ onAskAI }) {
  const [basin, setBasin] = useState('global');
  const [activityPeriod, setActivityPeriod] = useState('12m');
  const [showAnomaly, setShowAnomaly] = useState(false);
  const [lastUpdateTime, setLastUpdateTime] = useState('Just now');

  // Sparkline chart option defaults
  const sparklineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
    animation: { duration: 600 }
  };

  const sstValues = {
    global: { floats: '3,842', temp: '18.4°C', anomaly: '+0.3°C' },
    pacific: { floats: '1,620', temp: '22.1°C', anomaly: '+0.8°C' },
    atlantic: { floats: '1,105', temp: '16.8°C', anomaly: '+0.2°C' },
    indian: { floats: '840', temp: '24.6°C', anomaly: '+0.5°C' }
  };

  // Update ping simulator
  useEffect(() => {
    const updateInterval = setInterval(() => {
      const times = ['Just now', '30s ago', '1m ago', '2m ago'];
      setLastUpdateTime(times[Math.floor(Math.random() * times.length)]);
    }, 12000);
    return () => clearInterval(updateInterval);
  }, []);

  // Temperature depth profile data
  const tempChartData = {
    labels: ['0m', '100m', '200m', '300m', '500m', '750m', '1000m', '1500m', '2000m'],
    datasets: [
      {
        label: 'Mean Temp (°C)',
        data: [28.4, 24.1, 18.6, 12.3, 8.1, 5.4, 3.8, 2.6, 2.1],
        borderColor: '#42e8d4',
        backgroundColor: 'rgba(66, 232, 212, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#42e8d4'
      },
      {
        label: 'Anomaly Profile',
        data: [29.8, 25.4, 20.1, 13.8, 8.9, 5.8, 4.0, 2.7, 2.2],
        borderColor: '#ffb4ab',
        fill: false,
        tension: 0.4,
        borderWidth: 1.5,
        borderDash: [5, 4],
        pointRadius: 2,
        hidden: !showAnomaly
      }
    ]
  };

  // Salinity profile data
  const salinityChartData = {
    labels: ['0m', '50m', '100m', '200m', '300m', '500m', '750m', '1000m'],
    datasets: [{
      label: 'Salinity (PSU)',
      data: [35.2, 35.4, 35.6, 35.8, 35.5, 35.1, 34.9, 34.8],
      borderColor: '#42e8d4',
      backgroundColor: 'rgba(66, 232, 212, 0.05)',
      fill: true,
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 3,
      pointBackgroundColor: '#42e8d4'
    }]
  };

  // Activity progression datasets
  const getActivityData = () => {
    if (activityPeriod === '5y') {
      return {
        labels: ['2019', '2020', '2021', '2022', '2023'],
        data: [890, 1020, 1380, 1700, 1842]
      };
    }
    if (activityPeriod === 'all') {
      return {
        labels: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
        data: [45, 120, 280, 490, 760, 1020, 1340, 1680, 2100, 2470, 3010, 3842]
      };
    }
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [120, 145, 133, 160, 148, 200, 190, 168, 210, 195, 225, 215]
    };
  };

  const activityData = getActivityData();
  const activityChartData = {
    labels: activityData.labels,
    datasets: [{
      label: 'Deployments',
      data: activityData.data,
      backgroundColor: activityData.labels.map((_, i) => i === activityData.labels.length - 1 ? 'rgba(66, 232, 212, 0.85)' : 'rgba(66, 232, 212, 0.25)'),
      borderColor: 'rgba(66, 232, 212, 0.6)',
      borderWidth: 1,
      borderRadius: 4
    }]
  };

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 pb-20 select-none">
      {/* Header title */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#9bffef] text-glow mb-1 tracking-tight">Ocean Analytics</h1>
          <p className="text-sm text-[#bacac6]">Real-time telemetry and biogeochemical insights from the global ARGO array.</p>
        </div>
        <div className="flex items-center gap-1 bg-[#0b1f3a]/60 p-1 rounded-lg border border-[#42e8d4]/20 backdrop-blur-md">
          {['global', 'pacific', 'atlantic', 'indian'].map(b => (
            <button
              key={b}
              onClick={() => setBasin(b)}
              className={`chip uppercase tracking-wider text-[11px] ${basin === b ? 'active' : ''}`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* KPI dashboard counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="glass-panel rounded-xl p-5 glow-shadow relative overflow-hidden group">
          <span className="material-symbols-outlined absolute top-4 right-4 text-5xl text-[#42e8d4]/8">sensors</span>
          <div className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">Active Floats</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{sstValues[basin].floats}</span>
            <span className="font-code-sm text-xs text-[#42e8d4]">+12 this week</span>
          </div>
          <div className="mt-3.5 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-[#42e8d4] shadow-[0_0_8px_rgba(66,232,212,0.8)]" style={{ width: '76%' }}></div>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 glow-shadow relative overflow-hidden">
          <span className="material-symbols-outlined absolute top-4 right-4 text-5xl text-[#42e8d4]/8">data_usage</span>
          <div className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">Total Observations</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">2.47M</span>
            <span className="font-code-sm text-xs text-[#42e8d4]">Cycles</span>
          </div>
          <div className="mt-3 h-9 relative">
            <Line 
              data={{
                labels: Array(10).fill(''),
                datasets: [{
                  data: [12, 16, 14, 19, 17, 21, 23, 20, 25, 24],
                  borderColor: '#42e8d4',
                  backgroundColor: 'rgba(66, 232, 212, 0.08)',
                  fill: true,
                  tension: 0.4,
                  borderWidth: 1.5,
                  pointRadius: 0
                }]
              }}
              options={sparklineOptions}
            />
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 glow-shadow relative overflow-hidden">
          <span className="material-symbols-outlined absolute top-4 right-4 text-5xl text-[#42e8d4]/8">thermostat</span>
          <div className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider mb-2">Mean SST</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{sstValues[basin].temp}</span>
            <span className="font-code-sm text-xs text-[#ffb4ab]">{sstValues[basin].anomaly} anomaly</span>
          </div>
          <div className="mt-3.5 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#42e8d4] to-[#ffb4ab]" style={{ width: '58%' }}></div>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 glow-shadow">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="w-1.5 h-1.5 bg-[#42e8d4] rounded-full animate-pulse shadow-[0_0_6px_#42e8d4]"></span>
            <span className="font-code-sm text-[10px] text-[#bacac6] uppercase tracking-wider">Latest Update</span>
          </div>
          <div className="text-xl font-bold text-white mb-0.5">{lastUpdateTime}</div>
          <div className="font-code-sm text-xs text-[#bacac6]">Float WMO 6902951</div>
          <div className="flex items-center gap-1.5 mt-2.5 text-[#9bffef] font-code-sm text-[11px]">
            <span className="material-symbols-outlined text-sm">my_location</span>
            14°12'S 102°45'W
          </div>
        </div>
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Temp vs Depth profile */}
        <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow lg:col-span-2 flex flex-col h-[350px]">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#42e8d4]">thermostat</span>
                Temperature vs Depth
              </h3>
              <p className="font-code-sm text-[10px] text-[#bacac6] mt-0.5">Aggregate profile measurements</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAnomaly(false)}
                className={`chip text-[11px] ${!showAnomaly ? 'active' : ''}`}
              >
                Mean
              </button>
              <button 
                onClick={() => setShowAnomaly(true)}
                className={`chip text-[11px] ${showAnomaly ? 'active' : ''}`}
              >
                Anomalies
              </button>
            </div>
          </div>
          <div className="flex-1 relative">
            <Line 
              data={tempChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y', // Depth profiles are traditionally displayed with Depth on vertical axis
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } } },
                  y: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } }, reverse: true } // 0m at top
                }
              }}
            />
          </div>
        </div>

        {/* Biogeochemical Sparklines */}
        <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-white">Biogeochemical Trends</h3>
          
          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-code-sm text-[11px] text-[#bacac6] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#42e8d4]"></span> Dissolved O₂
                </span>
                <span className="font-code-sm font-semibold text-white">210 µmol/kg</span>
              </div>
              <div className="h-10">
                <Line 
                  data={{
                    labels: Array(10).fill(''),
                    datasets: [{
                      data: [210, 205, 218, 202, 215, 208, 211, 198, 210, 210],
                      borderColor: '#42e8d4',
                      backgroundColor: 'rgba(66, 232, 212, 0.05)',
                      fill: true,
                      tension: 0.4,
                      borderWidth: 1.5,
                      pointRadius: 0
                    }]
                  }}
                  options={sparklineOptions}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-code-sm text-[11px] text-[#bacac6] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b8c7e5]"></span> Chlorophyll-a
                </span>
                <span className="font-code-sm font-semibold text-white">0.45 mg/m³</span>
              </div>
              <div className="h-10">
                <Line 
                  data={{
                    labels: Array(10).fill(''),
                    datasets: [{
                      data: [0.35, 0.4, 0.55, 0.45, 0.42, 0.38, 0.45, 0.48, 0.44, 0.45],
                      borderColor: '#b8c7e5',
                      backgroundColor: 'rgba(184, 199, 229, 0.05)',
                      fill: true,
                      tension: 0.4,
                      borderWidth: 1.5,
                      pointRadius: 0
                    }]
                  }}
                  options={sparklineOptions}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-code-sm text-[11px] text-[#bacac6] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#30ddca]"></span> pH Level
                </span>
                <span className="font-code-sm font-semibold text-white">8.05</span>
              </div>
              <div className="h-10">
                <Line 
                  data={{
                    labels: Array(10).fill(''),
                    datasets: [{
                      data: [8.1, 8.08, 8.06, 8.05, 8.03, 8.04, 8.05, 8.06, 8.04, 8.05],
                      borderColor: '#30ddca',
                      backgroundColor: 'rgba(48, 221, 202, 0.05)',
                      fill: true,
                      tension: 0.4,
                      borderWidth: 1.5,
                      pointRadius: 0
                    }]
                  }}
                  options={sparklineOptions}
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => onAskAI('Show me BGC trends analysis')}
            className="w-full border border-[#42e8d4]/40 hover:bg-[#42e8d4]/8 py-2.5 rounded-xl text-xs text-[#9bffef] font-semibold tracking-wider flex items-center justify-center gap-1.5 uppercase transition-all"
          >
            <span className="material-symbols-outlined text-base">smart_toy</span>
            Ask AI to Analyze Trends
          </button>
        </div>
      </div>

      {/* Lower Row Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Salinity Profile */}
        <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#42e8d4]">water_drop</span>
              Salinity Profile
            </h3>
            <span className="font-code-sm text-[10px] text-[#bacac6] bg-[#42e8d4]/12 px-2 py-0.5 rounded">PSU</span>
          </div>
          <div className="flex-1 relative">
            <Line 
              data={salinityChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } }, min: 34.5, max: 36.2 },
                  y: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } }, reverse: true }
                }
              }}
            />
          </div>
        </div>

        {/* Deployments Activity */}
        <div className="glass-panel rounded-xl p-5 border border-[#42e8d4]/14 glow-shadow h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#42e8d4]">show_chart</span>
              Deployment Activity
            </h3>
            <select
              value={activityPeriod}
              onChange={(e) => setActivityPeriod(e.target.value)}
              className="bg-[#0b1f3a] border border-[#42e8d4]/20 text-[#bacac6] text-xs font-code-sm rounded px-2.5 py-1 focus:outline-none"
            >
              <option value="12m">Last 12 Months</option>
              <option value="5y">Last 5 Years</option>
              <option value="all">All Time</option>
            </select>
          </div>
          <div className="flex-1 relative">
            <Bar 
              data={activityChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } } },
                  y: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } } }
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
