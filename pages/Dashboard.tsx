
import React from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { KPI_STATS, DASHBOARD_CHART_DATA, PLATFORMS, PLATFORM_ICONS } from '../constants';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { TrendingUp, TrendingDown, ArrowUpRight, HardDrive, Database, Share2, Activity } from 'lucide-react';
import { LinkedPlatform } from '../types';

interface DashboardProps {
  linkedPlatforms: LinkedPlatform[];
}

const Dashboard: React.FC<DashboardProps> = ({ linkedPlatforms }) => {
  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">Executive Dashboard</h1>
            <p className="text-gray-400 text-sm font-medium">Command Center for Real-time Strategy Execution.</p>
          </div>
          <div className="flex space-x-4">
             <div className="text-right">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Health Score</p>
                <p className="text-2xl text-green-400 font-display font-bold">98.2%</p>
             </div>
             <div className="w-px h-10 bg-white/5 mx-4"></div>
             <div className="text-right">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Node Status</p>
                <div className="flex items-center space-x-2 justify-end">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <p className="text-xs font-bold text-white tracking-tight">OPTIMAL</p>
                </div>
             </div>
          </div>
        </header>

        {/* Active Source Streams */}
        {linkedPlatforms.length > 0 && (
          <div className="mb-10">
            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 flex items-center">
              <Activity className="w-3 h-3 mr-2 text-cyan-400" />
              Active Source Streams
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {linkedPlatforms.map((lp) => {
                const originalPlatform = PLATFORMS.find(p => p.id === lp.platformId);
                return (
                  <GlassCard key={lp.id} className="!p-4 border-l-2" style={{ borderLeftColor: originalPlatform?.color }}>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-white/5" style={{ color: originalPlatform?.color }}>
                        {originalPlatform && PLATFORM_ICONS[originalPlatform.icon]}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[9px] font-bold text-gray-500 truncate uppercase tracking-tighter">{originalPlatform?.name}</p>
                        <p className="text-xs font-mono text-white truncate font-medium">{lp.username}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                       <span className="text-[8px] bg-green-500/10 text-green-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">Live Sync</span>
                       <span className="text-[8px] text-gray-600 font-mono uppercase font-bold">{lp.category}</span>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        )}

        {/* KPI Scorecards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {KPI_STATS.map((stat, i) => (
            <GlassCard key={i} className="flex items-center justify-between group">
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <h2 className="text-4xl font-display font-bold text-white tracking-tight">{stat.value}</h2>
                <div className={`flex items-center mt-2 ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  <span className="text-xs font-bold tracking-tight">{stat.change}</span>
                  <span className="text-[10px] text-gray-500 ml-2 font-medium">vs last cycle</span>
                </div>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-cyan-500/10 transition-colors border border-white/5">
                <ArrowUpRight className="w-6 h-6 text-gray-500 group-hover:text-cyan-400" />
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Main Chart Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <GlassCard className="lg:col-span-2 min-h-[450px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-display font-bold tracking-tight">Multi-Vector Growth</h3>
              <div className="flex space-x-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-cyan-400 mr-2"></div> Reach</span>
                <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div> Engagement</span>
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DASHBOARD_CHART_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="name" stroke="#333" fontSize={10} tickLine={false} axisLine={false} fontWeight={600} />
                  <YAxis stroke="#333" fontSize={10} tickLine={false} axisLine={false} fontWeight={600} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px', fontFamily: 'Plus Jakarta Sans' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="reach" stroke="#22d3ee" strokeWidth={3} dot={{ r: 3, fill: '#22d3ee', strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="engagement" stroke="#a855f7" strokeWidth={3} dot={{ r: 3, fill: '#a855f7', strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col">
            <h3 className="text-xl font-display font-bold mb-8 tracking-tight">Storage Depth</h3>
            <div className="space-y-8 flex-1">
              {[
                { name: 'File Buckets', size: '2.4 TB', color: 'bg-cyan-500', icon: HardDrive, percent: 82 },
                { name: 'Analysis Buckets', size: '15.8 GB', color: 'bg-purple-500', icon: Database, percent: 45 },
                { name: 'Vector Buckets', size: '124 MB', color: 'bg-green-500', icon: Share2, percent: 68 },
              ].map((bucket, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${bucket.color}/10 text-${bucket.color.split('-')[1]}-400 border border-white/5`}>
                        <bucket.icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-gray-300 uppercase tracking-tight">{bucket.name}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-mono font-bold">{bucket.size}</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${bucket.color}`} style={{ width: `${bucket.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <button className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest hover:text-cyan-300 transition-colors">Manage Storage Pipeline</button>
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
