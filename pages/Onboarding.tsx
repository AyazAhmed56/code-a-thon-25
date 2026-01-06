
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { PLATFORMS, PLATFORM_ICONS } from '../constants';
import { Loader2, CheckCircle2, ChevronDown, ChevronUp, Globe, Tag } from 'lucide-react';
import { LinkedPlatform } from '../types';

interface OnboardingProps {
  linkedPlatforms: LinkedPlatform[];
  onAddPlatform: (p: LinkedPlatform) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ linkedPlatforms, onAddPlatform }) => {
  const [scanning, setScanning] = useState<Record<string, boolean>>({});
  const [activeForm, setActiveForm] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, { username: string; region: string; category: string }>>({});

  const isAlreadyLinked = (platformId: string) => linkedPlatforms.some(p => p.platformId === platformId);

  const handleInputChange = (platformId: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [platformId]: {
        ...(prev[platformId] || { username: '', region: 'Global', category: 'General' }),
        [field]: value
      }
    }));
  };

  const toggleScan = (platformId: string) => {
    const data = formData[platformId];
    if (!data?.username) {
        alert("Please enter a username/handle first.");
        return;
    }

    setScanning(prev => ({ ...prev, [platformId]: true }));
    
    // Simulate metadata scan
    setTimeout(() => {
      setScanning(prev => ({ ...prev, [platformId]: false }));
      onAddPlatform({
        id: Math.random().toString(36).substr(2, 9),
        platformId,
        username: data.username,
        region: data.region,
        category: data.category,
        linkedAt: new Date()
      });
      setActiveForm(null);
    }, 2500);
  };

  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="mb-12">
          <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">Source Integration</h1>
          <p className="text-gray-400 text-sm font-medium">Map your digital footprint to the Centralized Metadata Layer.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PLATFORMS.map((platform) => {
            const isScanning = scanning[platform.id];
            const isDone = isAlreadyLinked(platform.id);
            const isOpen = activeForm === platform.id;
            const currentData = formData[platform.id] || { username: '', region: 'Global', category: 'General' };

            return (
              <GlassCard 
                key={platform.id} 
                className={`relative group transition-all duration-500 border-t-4 ${isDone ? 'opacity-60 border-green-500/50' : 'hover:scale-[1.02] border-t-white/10'}`}
                style={{ borderTopColor: isDone ? '#22c55e' : platform.color }}
              >
                <div 
                    className="flex flex-col items-center text-center cursor-pointer"
                    onClick={() => !isDone && !isScanning && setActiveForm(isOpen ? null : platform.id)}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 border border-white/5"
                    style={{ backgroundColor: `${platform.color}10`, color: platform.color }}
                  >
                    {PLATFORM_ICONS[platform.icon]}
                  </div>
                  <h3 className="text-lg font-display font-bold text-white mb-1 tracking-tight">{platform.name}</h3>
                  <div className="flex items-center space-x-2 text-[10px] text-gray-500 mb-6 uppercase tracking-[0.15em] font-bold">
                     <span>{isDone ? 'Synced' : 'Available'}</span>
                     {!isDone && (isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                  </div>
                </div>

                {/* Dropdown Form */}
                {isOpen && !isDone && (
                    <div className="mt-2 space-y-4 pb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="space-y-1.5">
                            <label className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Handle / Username</label>
                            <input 
                                type="text"
                                value={currentData.username}
                                onChange={(e) => handleInputChange(platform.id, 'username', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-cyan-400 focus:outline-none focus:border-cyan-500/50 font-mono"
                                placeholder="@handle"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1.5">
                                <label className="text-[9px] text-gray-500 font-bold uppercase tracking-widest flex items-center"><Globe className="w-2.5 h-2.5 mr-1" /> Region</label>
                                <select 
                                    value={currentData.region}
                                    onChange={(e) => handleInputChange(platform.id, 'region', e.target.value)}
                                    className="w-full bg-[#111] border border-white/10 rounded-lg px-2 py-2 text-[9px] text-white focus:outline-none font-bold"
                                >
                                    <option>Global</option>
                                    <option>North America</option>
                                    <option>Europe</option>
                                    <option>Asia Pacific</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[9px] text-gray-500 font-bold uppercase tracking-widest flex items-center"><Tag className="w-2.5 h-2.5 mr-1" /> Category</label>
                                <select 
                                    value={currentData.category}
                                    onChange={(e) => handleInputChange(platform.id, 'category', e.target.value)}
                                    className="w-full bg-[#111] border border-white/10 rounded-lg px-2 py-2 text-[9px] text-white focus:outline-none font-bold"
                                >
                                    <option>Tech</option>
                                    <option>Lifestyle</option>
                                    <option>Business</option>
                                    <option>Gaming</option>
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={() => toggleScan(platform.id)}
                            disabled={isScanning}
                            className={`w-full py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                                isScanning 
                                ? 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 cursor-wait'
                                : 'bg-cyan-500 text-black hover:bg-cyan-400'
                            }`}
                        >
                            {isScanning ? (
                            <div className="flex items-center justify-center space-x-2">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                <span>Initializing...</span>
                            </div>
                            ) : (
                            'Initialize Link'
                            )}
                        </button>
                    </div>
                )}

                {isDone && (
                    <div className="mt-4 p-3 bg-green-500/5 border border-green-500/10 rounded-xl flex items-center justify-center space-x-2 text-green-500 font-bold text-[10px] uppercase tracking-widest">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Integrated</span>
                    </div>
                )}

                {isScanning && (
                   <div className="absolute inset-x-0 bottom-0 px-6 pb-2">
                      <div className="h-0.5 bg-cyan-500/10 w-full overflow-hidden">
                        <div className="h-full bg-cyan-500 animate-[loading_2.5s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
                      </div>
                      <p className="text-[7px] text-cyan-500 mt-2 font-mono uppercase tracking-widest font-bold">STREAMING_API_METADATA...</p>
                   </div>
                )}
              </GlassCard>
            );
          })}
        </div>
        
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
          }
        `}</style>
      </main>
    </div>
  );
};

export default Onboarding;
