
import React from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from 'recharts';
import { RADAR_DATA } from '../constants';
import { Trophy, X, Check } from 'lucide-react';

const Comparison: React.FC = () => {
  const comparisonMatrix = [
    { feature: 'Algorithm Favorability', reels: true, carousels: true, static: false },
    { feature: 'Search SEO Ranking', reels: true, carousels: false, static: true },
    { feature: 'Ad CPM Efficiency', reels: false, carousels: true, static: true },
    { feature: 'Evergreen Lifecycle', reels: false, carousels: false, static: true },
    { feature: 'Shareability Index', reels: true, carousels: true, static: false },
  ];

  const normalizationScores = [
    { goal: 'Mass Reach', reels: 98, carousels: 72, static: 45 },
    { goal: 'Engagement', reels: 85, carousels: 95, static: 65 },
    { goal: 'Retention', reels: 60, carousels: 82, static: 90 },
  ];

  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="mb-12">
          <h1 className="text-4xl font-orbitron font-bold text-white mb-2">Content Format Duel</h1>
          <p className="text-gray-400">Normalizing engagement vectors across disparate platform modalities.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <GlassCard>
            <h3 className="text-xl font-orbitron mb-8">Normalization Engine</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 px-2 text-[10px] text-gray-500 uppercase tracking-widest">Goal Vector</th>
                    <th className="py-4 px-2 text-[10px] text-gray-500 uppercase tracking-widest">Reels</th>
                    <th className="py-4 px-2 text-[10px] text-gray-500 uppercase tracking-widest">Carousels</th>
                    <th className="py-4 px-2 text-[10px] text-gray-500 uppercase tracking-widest">Static</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {normalizationScores.map((row, i) => (
                    <tr key={i} className="group hover:bg-white/5 transition-colors">
                      <td className="py-5 px-2 font-medium text-gray-300">{row.goal}</td>
                      <td className="py-5 px-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-cyan-400 font-bold">{row.reels}%</span>
                          <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden max-w-[40px]">
                            <div className="h-full bg-cyan-400" style={{ width: `${row.reels}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 px-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-purple-400 font-bold">{row.carousels}%</span>
                          <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden max-w-[40px]">
                            <div className="h-full bg-purple-400" style={{ width: `${row.carousels}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 px-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-green-400 font-bold">{row.static}%</span>
                          <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden max-w-[40px]">
                            <div className="h-full bg-green-400" style={{ width: `${row.static}%` }}></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col">
            <h3 className="text-xl font-orbitron mb-8">Format "Personality" Map</h3>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar name="Video" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.5} />
                  <Radar name="Image" dataKey="B" stroke="#a855f7" fill="#a855f7" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* 91mobiles Style Table */}
        <GlassCard>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-orbitron">Feature Matrix Analysis</h3>
            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full font-bold">LIVE BENCHMARK</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-4 font-orbitron text-gray-400">CORE FEATURE</th>
                  <th className="p-4 font-orbitron text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-cyan-400">REELS</span>
                      <div className="mt-1 flex items-center text-[10px] text-green-400 font-sans font-bold">
                        <Trophy className="w-3 h-3 mr-1" /> WINNER
                      </div>
                    </div>
                  </th>
                  <th className="p-4 font-orbitron text-center text-purple-400">CAROUSELS</th>
                  <th className="p-4 font-orbitron text-center text-gray-500">STATIC POSTS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisonMatrix.map((item, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 font-medium text-gray-300 border-r border-white/5">{item.feature}</td>
                    <td className="p-6 text-center border-r border-white/5">
                      {item.reels ? <Check className="w-6 h-6 text-green-500 mx-auto" /> : <X className="w-6 h-6 text-red-500/30 mx-auto" />}
                    </td>
                    <td className="p-6 text-center border-r border-white/5">
                      {item.carousels ? <Check className="w-6 h-6 text-green-500 mx-auto" /> : <X className="w-6 h-6 text-red-500/30 mx-auto" />}
                    </td>
                    <td className="p-6 text-center">
                      {item.static ? <Check className="w-6 h-6 text-green-500 mx-auto" /> : <X className="w-6 h-6 text-red-500/30 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </main>
    </div>
  );
};

export default Comparison;
