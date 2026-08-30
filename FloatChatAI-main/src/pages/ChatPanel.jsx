import React, { useState, useRef, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

// Suggested questions/prompts
const suggestions = [
  { text: 'Show me ocean temperature trends in the Pacific', icon: 'thermostat', label: 'Temperature trends' },
  { text: 'What ARGO floats are near the equator?', icon: 'my_location', label: 'Equatorial floats' },
  { text: 'Explain salinity anomalies in 2023', icon: 'water_drop', label: 'Salinity anomalies' },
  { text: 'Compare North Atlantic vs South Pacific oxygen levels', icon: 'compare', label: 'Compare regions' }
];

export default function ChatPanel({ navigateView, prefilledQuery, setPrefilledQuery }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! I'm **FloatChat AI**, your intelligent research assistant for the global ARGO ocean observation network.

I can help you explore ocean temperature, salinity, pressure, dissolved oxygen, chlorophyll, and pH data from over **3,842** active floats worldwide. Try asking me anything.`,
      suggestions: true
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle prefilled query from other views (e.g. "Ask AI About This Float")
  useEffect(() => {
    if (prefilledQuery) {
      setInputText(prefilledQuery);
      setPrefilledQuery(''); // Clear it
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    }
  }, [prefilledQuery]);

  const handleSend = async (text = inputText) => {
    const cleanText = text.trim();
    if (!cleanText) return;

    // Add user message
    const userMsg = { id: Date.now().toString(), sender: 'user', text: cleanText };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    // Set typing state
    setIsTyping(true);

    try {
      const response = await aiService.getResponse(cleanText);
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response.text,
        hasChart: response.hasChart,
        chartType: response.chartType
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const adjustTextareaHeight = (e) => {
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
    setInputText(el.value);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* Scrollable Message Box */}
      <div className="flex-1 overflow-y-auto px-8 py-6 pb-32 space-y-6">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} fade-up`}>
            {msg.sender === 'user' ? (
              <div className="max-w-[70%] glass-panel rounded-2xl rounded-tr-sm p-4 glow-shadow border border-[#42e8d4]/25">
                <p className="text-sm font-medium leading-relaxed text-[#e0e3e5]">{msg.text}</p>
              </div>
            ) : (
              <div className="flex gap-4 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-[#42e8d4]/15 border border-[#42e8d4]/40 flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-[#42e8d4] text-[15px] fill-current">smart_toy</span>
                </div>
                <div className="flex flex-col gap-3 flex-1">
                  <div className="glass-panel bg-gradient-to-t from-[#42e8d4]/5 to-transparent rounded-2xl rounded-tl-sm p-5 glow-shadow border border-[#42e8d4]/18">
                    <div 
                      className="text-[14px] leading-relaxed text-[#e0e3e5] markdown-body"
                      dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }}
                    />
                    
                    {msg.suggestions && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {suggestions.map((s, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(s.text)}
                            className="chip"
                          >
                            <span className="material-symbols-outlined text-xs">{s.icon}</span>
                            {s.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.hasChart && (
                    <div className="glass-panel rounded-xl p-5 border-l-2 border-l-[#42e8d4] glow-shadow max-w-xl">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-code-sm text-[11px] text-[#bacac6] uppercase tracking-wider flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm">show_chart</span>
                          {getChartTitle(msg.chartType)}
                        </h4>
                        <span className="font-code-sm text-[10px] text-[#42e8d4]/70">N=126</span>
                      </div>
                      <div className="h-[160px] relative">
                        <ChatInlineChart type={msg.chartType} />
                      </div>
                    </div>
                  )}

                  {/* Actions under bubble */}
                  {msg.id !== 'welcome' && (
                    <div className="flex gap-3 mt-1">
                      <button 
                        onClick={() => navigateView('map')}
                        className="px-3.5 py-1.5 bg-[#42e8d4]/12 border border-[#42e8d4]/30 rounded-lg text-[#9bffef] font-semibold text-xs transition-all flex items-center gap-1.5 hover:bg-[#42e8d4]/22"
                      >
                        <span className="material-symbols-outlined text-sm">map</span> Explore on Map
                      </button>
                      <button 
                        onClick={() => navigateView('export')}
                        className="px-3.5 py-1.5 border border-[#bacac6]/30 rounded-lg text-[#bacac6] text-xs transition-all flex items-center gap-1.5 hover:bg-white/5"
                      >
                        <span className="material-symbols-outlined text-sm">download</span> Export Data
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start fade-up">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-[#42e8d4]/15 border border-[#42e8d4]/40 flex items-center justify-center shrink-0 mt-1">
                <span className="material-symbols-outlined text-[#42e8d4] text-[15px] fill-current">smart_toy</span>
              </div>
              <div className="glass-panel rounded-2xl rounded-tl-sm p-4 glow-shadow border border-[#42e8d4]/18 flex items-center gap-1.5 h-11">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input controls panel */}
      <div className="absolute bottom-0 w-full px-8 pb-6 pt-4 bg-gradient-to-t from-[#06172d] via-[#06172d]/95 to-transparent z-10 shrink-0">
        <div className="max-w-4xl mx-auto flex flex-col gap-3">
          {/* Quick suggestions */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setInputText(s.text)}
                className="shrink-0 chip"
              >
                <span className="material-symbols-outlined text-xs">{s.icon}</span>
                {s.label}
              </button>
            ))}
          </div>

          {/* Text Input area */}
          <div className="relative glass-panel rounded-2xl p-1.5 flex items-end focus-within:shadow-[0_0_20px_rgba(66,232,212,0.2)] focus-within:border-[#42e8d4]/50 transition-all border border-[#42e8d4]/20">
            <button className="p-3 text-[#bacac6] hover:text-[#9bffef] transition-colors">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputText}
              placeholder="Ask anything about ARGO ocean data..."
              onKeyDown={handleKeyDown}
              onChange={adjustTextareaHeight}
              className="flex-1 bg-transparent border-none text-[#e0e3e5] text-sm focus:ring-0 resize-none py-3 placeholder:text-[#bacac6]/40 min-h-[44px] max-h-[120px] outline-none"
            />
            
            <div className="p-1">
              <button 
                onClick={() => handleSend()}
                className="w-10 h-10 bg-[#42e8d4] text-[#003731] rounded-xl flex items-center justify-center hover:bg-[#9bffef] transition-all shadow-[0_0_15px_rgba(66,232,212,0.4)]"
              >
                <span className="material-symbols-outlined fill-current">send</span>
              </button>
            </div>
          </div>

          <div className="text-center">
            <span className="font-code-sm text-[11px] text-[#bacac6]/40">FloatChat AI can make mistakes. Verify critical ARGO data points.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline chart component inside chat bubbles
function ChatInlineChart({ type }) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } } },
      y: { grid: { color: 'rgba(186,202,198,0.05)' }, ticks: { color: '#bacac6', font: { family: 'JetBrains Mono', size: 9 } } }
    }
  };

  if (type === 'oxygen') {
    const data = {
      labels: ['N. Atlantic', 'S. Pacific', 'Indian', 'Southern'],
      datasets: [{
        data: [245, 198, 175, 290],
        backgroundColor: ['rgba(66,232,212,0.7)', 'rgba(66,232,212,0.5)', 'rgba(66,232,212,0.3)', 'rgba(66,232,212,0.9)'],
        borderWidth: 0,
        borderRadius: 4
      }]
    };
    return <Bar data={data} options={options} />;
  }

  const chartData = {
    temperature: [26.1, 26.4, 28.4, 27.8, 27.2, 26.9, 27.5, 28.1, 28.6, 27.9, 27.1, 26.5],
    salinity: [34.9, 35.0, 35.1, 35.2, 35.1, 34.9, 34.8, 34.7, 34.8, 34.9, 35.0, 35.0],
    equatorial: [27.9, 28.1, 28.4, 28.2, 27.8],
    chlorophyll: [0.35, 0.45, 0.8, 1.8, 1.2, 0.65, 0.45, 0.38, 0.42, 0.55, 0.48, 0.38]
  };

  const labels = type === 'equatorial' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May'] : months;

  const data = {
    labels,
    datasets: [{
      data: chartData[type] || chartData.temperature,
      borderColor: '#42e8d4',
      backgroundColor: 'rgba(66,232,212,0.06)',
      fill: true,
      tension: 0.4,
      borderWidth: 1.5,
      pointRadius: 2,
      pointBackgroundColor: '#42e8d4'
    }]
  };

  return <Line data={data} options={options} />;
}

function getChartTitle(type) {
  if (type === 'temperature') return 'Pacific Ocean SST Profile (12m)';
  if (type === 'salinity') return 'Atlantic Salinity Profile (12m)';
  if (type === 'equatorial') return 'Equatorial Temperature Progression (2023)';
  if (type === 'oxygen') return 'Dissolved Oxygen Comparison (Basins)';
  if (type === 'chlorophyll') return 'BGC Chlorophyll Bloom Activity';
  return 'Ocean Data Profile';
}

// Simple markdown formatter helper
function renderMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#9bffef]">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code class="font-code-sm text-xs bg-[#42e8d4]/10 px-1 py-0.5 rounded text-[#9bffef]">$1</code>')
    .replace(/\n\|(.+)\|\n\|[-|]+\|\n((?:\|.+\|\n)*)/g, (m, h, rows) => {
      const headers = h.split('|').filter(c => c.trim()).map(c => `<th class="px-3 py-2 text-left font-code-sm text-xs text-[#bacac6] border-b border-[#42e8d4]/18 uppercase tracking-wider">${c.trim()}</th>`).join('');
      const bodyRows = rows.trim().split('\n').map(r => {
        const cells = r.split('|').filter(c => c.trim()).map(c => `<td class="px-3 py-2 font-code-sm text-xs text-[#e0e3e5] border-b border-[#42e8d4]/6">${c.trim()}</td>`).join('');
        return `<tr>${cells}</tr>`;
      }).join('');
      return `<div class="overflow-x-auto my-2"><table class="w-full border-collapse"><thead><tr>${headers}</tr></thead><tbody>${bodyRows}</tbody></table></div>`;
    })
    .replace(/^• (.+)$/gm, '<div class="flex gap-2 my-1"><span class="text-[#42e8d4]">•</span><span>$1</span></div>')
    .replace(/^🔴 (.+)$/gm, '<div class="flex gap-2 my-1"><span>🔴</span><span>$1</span></div>')
    .replace(/^🔵 (.+)$/gm, '<div class="flex gap-2 my-1"><span>🔵</span><span>$1</span></div>')
    .replace(/^🟡 (.+)$/gm, '<div class="flex gap-2 my-1"><span>🟡</span><span>$1</span></div>')
    .replace(/\n\n/g, '<br/><br/>');
}
