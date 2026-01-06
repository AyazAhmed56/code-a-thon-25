
import React from 'react';
import { Link } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { ArrowRight, Activity, Zap, Cpu, Globe } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { RADAR_DATA } from '../constants';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full -z-10"></div>
        
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
            <Activity className="w-3 h-3 text-cyan-400" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase">Engine v4.0 Active</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 tracking-tight leading-[0.95]">
            Content <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500">Engineering</span>
            <br />Not Just Analytics.
          </h1>
          
          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 font-medium leading-relaxed">
            Automate platform normalization, extract multi-modal patterns, and predict virality with the first truly unified content operating system.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link to="/auth" className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all duration-300 flex items-center space-x-2 group">
              <span className="text-sm font-bold uppercase tracking-wider">Start Engineering</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-8 py-4 glass hover:bg-white/5 text-white font-bold rounded-xl transition-all duration-300 border border-white/10">
              <span className="text-sm font-bold uppercase tracking-wider">Watch Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="container mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="md:col-span-2 h-[400px] flex flex-col justify-between overflow-hidden relative">
            <div>
              <h3 className="text-2xl font-display font-bold mb-2 tracking-tight">Multi-Format Duel</h3>
              <p className="text-gray-400 text-sm">Head-to-head performance analysis between disparate content formats.</p>
            </div>
            <div className="w-full h-64 -mb-10 opacity-70">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                  <PolarGrid stroke="rgba(255,255,255,0.05)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 10, fontWeight: 600 }} />
                  <Radar name="Format A" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.4} />
                  <Radar name="Format B" dataKey="B" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute top-0 right-0 p-8">
                <Zap className="w-8 h-8 text-cyan-400/20" />
            </div>
          </GlassCard>

          <GlassCard className="h-[400px] flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-6 border border-cyan-500/20">
              <Cpu className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2 tracking-tight">Neural Engine</h3>
            <p className="text-gray-400 text-sm max-w-[200px] mx-auto">Proprietary AI that scans 14M+ data points for every content batch.</p>
          </GlassCard>

          <GlassCard className="h-[300px] flex flex-col justify-end">
             <div className="mb-auto">
                <Globe className="w-6 h-6 text-blue-400 mb-4" />
                <h3 className="text-xl font-display font-bold tracking-tight">Omni-Sync</h3>
                <p className="text-gray-400 text-xs">Unified data pipeline across 10+ major social ecosystems.</p>
             </div>
             <div className="flex -space-x-2 mt-4">
                {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0D0D0D] bg-gray-800 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i+40}/100`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-[#0D0D0D] bg-cyan-500/10 flex items-center justify-center text-[8px] font-bold text-cyan-400 uppercase tracking-tighter">+2k</div>
             </div>
          </GlassCard>

          <GlassCard className="md:col-span-2 h-[300px] flex items-center justify-between">
            <div className="max-w-xs">
              <h3 className="text-2xl font-display font-bold mb-2 tracking-tight">Predictive Pulse</h3>
              <p className="text-gray-400 text-sm">Real-time alerts for content that is about to break the threshold.</p>
            </div>
            <div className="flex-1 flex justify-center space-x-2 items-end h-32 pl-8">
              {[30, 60, 45, 90, 65, 80, 50, 70, 40].map((h, i) => (
                <div 
                  key={i} 
                  className="w-3 bg-cyan-500/20 rounded-t-sm" 
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Landing;
