
import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { Send, Mic, MicOff, BarChart3, Info, Bot } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';
import { Message } from '../types';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: "Hello Engineer. I've processed your latest batch. What specific metric would you like me to deconstruct?", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const miniChartData = [
    { name: 'R', val: 40 },
    { name: 'E', val: 70 },
    { name: 'C', val: 20 },
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulated AI response
    setTimeout(() => {
      const aiMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: "Based on the normalization vectors, your current 'Short-Form Video' strategy is yielding a high virality score (0.88), but the conversion offset is lagging at 0.12. I recommend a pivot toward informational carousels.", 
        timestamp: new Date(),
        hasChart: true
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10 flex flex-col h-screen">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-orbitron font-bold text-white mb-2">Omni-AI Concierge</h1>
            <p className="text-gray-400">Natural Language Querying for Content Engineers.</p>
          </div>
          <div className="flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-full">
            <Bot className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Model: Omni-2.5-Vibe</span>
          </div>
        </header>

        <div className="flex-1 flex space-x-8 overflow-hidden">
          {/* Chat Section */}
          <div className="flex-1 flex flex-col glass rounded-3xl overflow-hidden border border-white/10">
            <div ref={scrollRef} className="flex-1 p-6 space-y-6 overflow-y-auto">
               {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl ${
                      m.role === 'user' 
                        ? 'bg-cyan-500 text-black font-medium rounded-tr-none' 
                        : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                    }`}>
                      <p className="text-sm">{m.content}</p>
                      {m.hasChart && (
                        <div className="mt-4 h-24 w-full bg-black/40 rounded-xl p-2">
                           <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={miniChartData}>
                                <XAxis dataKey="name" hide />
                                <Bar dataKey="val" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                              </BarChart>
                           </ResponsiveContainer>
                        </div>
                      )}
                      <p className="text-[8px] mt-2 opacity-50 uppercase tracking-tighter">
                        {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
               ))}
            </div>
            
            <div className="p-6 bg-white/5 border-t border-white/10">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about reach normalization..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-cyan-500 rounded-xl hover:bg-cyan-400 transition-colors"
                >
                  <Send className="w-5 h-5 text-black" />
                </button>
              </div>
            </div>
          </div>

          {/* Voice Agent Visualizer */}
          <div className="w-96 flex flex-col space-y-6">
            <GlassCard className="flex-1 flex flex-col items-center justify-center relative overflow-hidden">
              <div className={`w-48 h-48 rounded-full bg-cyan-500/20 flex items-center justify-center relative ${isVoiceActive ? 'animate-pulse' : ''}`}>
                 {/* Glowing Neon Orb */}
                 <div className={`absolute inset-0 rounded-full border-[10px] border-cyan-500/10 blur-xl ${isVoiceActive ? 'animate-ping' : ''}`}></div>
                 <div className={`w-32 h-32 rounded-full bg-cyan-500 shadow-[0_0_50px_rgba(0,255,255,0.6)] flex items-center justify-center transition-all duration-500 ${isVoiceActive ? 'scale-110' : 'scale-90 opacity-60'}`}>
                    {isVoiceActive ? <Mic className="w-12 h-12 text-black" /> : <MicOff className="w-12 h-12 text-black/40" />}
                 </div>
              </div>

              <div className="mt-12 text-center">
                 <h3 className="text-xl font-orbitron mb-2">Voice Interface</h3>
                 <p className="text-xs text-gray-500 uppercase tracking-widest mb-6">{isVoiceActive ? 'LISTENING_ACTIVE' : 'IDLE_MODE'}</p>
                 <button 
                   onClick={() => setIsVoiceActive(!isVoiceActive)}
                   className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                     isVoiceActive ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                   }`}
                 >
                    {isVoiceActive ? 'End Session' : 'Start Conversation'}
                 </button>
              </div>

              {isVoiceActive && (
                <div className="absolute bottom-0 inset-x-0 grid grid-cols-2 h-32 bg-black/60 backdrop-blur-md border-t border-white/10">
                   <div className="p-3 border-r border-white/10 overflow-hidden">
                      <p className="text-[8px] text-gray-500 font-bold uppercase mb-1">STT_TRANSCRIPT</p>
                      <p className="text-[10px] text-cyan-400/70 font-mono animate-pulse">Analyzing vector offsets for YouTube Shorts...</p>
                   </div>
                   <div className="p-3 overflow-hidden">
                      <p className="text-[8px] text-gray-500 font-bold uppercase mb-1">TTS_RESPONSE</p>
                      <p className="text-[10px] text-white/70 font-mono italic">"Generating audio response: Recommendation 0x1A..."</p>
                   </div>
                </div>
              )}
            </GlassCard>

            <GlassCard>
                <div className="flex items-center space-x-3 mb-4">
                    <Info className="w-5 h-5 text-cyan-400" />
                    <span className="font-orbitron text-sm">Quick Commands</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                    {['/normalize reach', '/extract patterns', '/forecast rev'].map(cmd => (
                        <div key={cmd} className="text-[10px] font-mono bg-white/5 border border-white/10 p-2 rounded cursor-pointer hover:bg-white/10 text-gray-400">
                            {cmd}
                        </div>
                    ))}
                </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Assistant;
