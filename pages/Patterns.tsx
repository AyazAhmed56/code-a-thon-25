
import React from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { Network, Activity, Clock, MousePointer2, ScanText, Zap } from 'lucide-react';

const Patterns: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="mb-12">
          <h1 className="text-4xl font-orbitron font-bold text-white mb-2">Analysis Lab</h1>
          <p className="text-gray-400">Deconstructing content into actionable data vectors.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <GlassCard className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
                <Network className="w-12 h-12 text-cyan-400/20 group-hover:text-cyan-400/40 transition-colors" />
            </div>
            <h3 className="text-xl font-orbitron mb-4">Feature Extraction Layer</h3>
            <p className="text-sm text-gray-400 mb-6">Quantifying multi-modal data points into normalized vectors for cross-platform comparison.</p>
            <div className="space-y-4">
               {[
                 { label: 'Semantic Weight', value: '0.842', trend: '+0.05' },
                 { label: 'Visual Contrast', value: '1.24', trend: '-0.12' },
                 { label: 'Audio Sync Index', value: '0.98', trend: '+0.11' },
               ].map((v, i) => (
                 <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-xs text-gray-500 font-bold uppercase">{v.label}</span>
                    <div className="flex items-center space-x-2">
                        <span className="font-mono text-cyan-400">{v.value}</span>
                        <span className={`text-[10px] ${v.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{v.trend}</span>
                    </div>
                 </div>
               ))}
            </div>
          </GlassCard>

          <GlassCard className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
                <Zap className="w-12 h-12 text-purple-400/20 group-hover:text-purple-400/40 transition-colors" />
            </div>
            <h3 className="text-xl font-orbitron mb-4">Format Benchmarking</h3>
            <p className="text-sm text-gray-400 mb-6">Head-to-head format wins based on current viral thresholds and algorithmic bias.</p>
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: 'Short Video', win: 82 },
                 { label: 'Long Form', win: 45 },
                 { label: 'Single Static', win: 22 },
                 { label: 'Thread', win: 68 },
               ].map((b, i) => (
                 <div key={i} className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
                    <div className="text-2xl font-orbitron font-bold text-purple-400 mb-1">{b.win}%</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">{b.label} Win</div>
                 </div>
               ))}
            </div>
          </GlassCard>

          <GlassCard className="relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4">
                <Clock className="w-12 h-12 text-green-400/20 group-hover:text-green-400/40 transition-colors" />
            </div>
            <h3 className="text-xl font-orbitron mb-4">Temporal Analyzer</h3>
            <p className="text-sm text-gray-400 mb-6">Peak posting windows adjusted for global audience presence and notification frequency.</p>
            <div className="space-y-3">
               {[
                 { time: '14:00 - 16:00 UTC', label: 'Primary Window', color: 'bg-green-500' },
                 { time: '21:30 - 23:00 UTC', label: 'Secondary Flush', color: 'bg-green-500/50' },
                 { time: '04:00 - 05:30 UTC', label: 'Dormant Catchup', color: 'bg-gray-500' },
               ].map((t, i) => (
                 <div key={i} className="flex items-center space-x-3 p-2">
                    <div className={`w-2 h-2 rounded-full ${t.color}`}></div>
                    <div>
                        <div className="text-sm font-bold text-white">{t.time}</div>
                        <div className="text-[10px] text-gray-500 uppercase">{t.label}</div>
                    </div>
                 </div>
               ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-12">
            <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="max-w-xl mb-8 md:mb-0">
                    <h2 className="text-3xl font-orbitron mb-4">Neural Pattern Recognition</h2>
                    <p className="text-gray-400">Our engine just identified a new "Micro-Trend" in your niche. Visual styles utilizing high-contrast neon borders with Orbitron typography are seeing a <span className="text-cyan-400 font-bold">4.2x engagement multiplier</span>.</p>
                </div>
                <div className="flex space-x-4">
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-full border-4 border-cyan-500/30 border-t-cyan-500 animate-spin flex items-center justify-center p-2">
                            <span className="text-xl font-orbitron text-cyan-400">74%</span>
                        </div>
                        <span className="mt-4 text-[10px] text-gray-500 uppercase tracking-widest">Confidence</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center border-4 border-white/10">
                            <ScanText className="w-8 h-8 text-gray-400" />
                        </div>
                        <span className="mt-4 text-[10px] text-gray-500 uppercase tracking-widest">Type: Visual</span>
                    </div>
                </div>
            </div>
        </GlassCard>
      </main>
    </div>
  );
};

export default Patterns;
