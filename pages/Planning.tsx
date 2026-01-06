
import React from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { Calendar as CalendarIcon, TrendingUp, Sparkles, Clock, DollarSign } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Planning: React.FC = () => {
  const forecastData = [
    { name: 'Week 1', revenue: 4000, engagement: 2400 },
    { name: 'Week 2', revenue: 3000, engagement: 1398 },
    { name: 'Week 3', revenue: 9000, engagement: 5800 },
    { name: 'Week 4', revenue: 15000, engagement: 12000 },
  ];

  const calendarDays = Array.from({ length: 35 }, (_, i) => i + 1);

  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="mb-12">
          <h1 className="text-4xl font-orbitron font-bold text-white mb-2">Future Blueprint</h1>
          <p className="text-gray-400">Architecting the next 30 days of market dominance.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Strategy Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'The Retention Pivot', desc: 'Focus on static carousel deep-dives to increase average watch time.', boost: '+22%', icon: Sparkles, color: 'text-cyan-400' },
                { title: 'Viral Velocity', desc: 'Accelerate short-form production to capitalize on the current audio trend.', boost: '+45%', icon: TrendingUp, color: 'text-purple-400' },
              ].map((strategy, i) => (
                <GlassCard key={i} className="border-l-4 border-cyan-500/50">
                  <div className="flex items-start justify-between mb-4">
                    <strategy.icon className={`w-8 h-8 ${strategy.color}`} />
                    <span className="text-xs bg-white/5 px-2 py-1 rounded font-bold text-green-400">{strategy.boost} Potential</span>
                  </div>
                  <h3 className="text-xl font-orbitron mb-2">{strategy.title}</h3>
                  <p className="text-sm text-gray-400 mb-6">{strategy.desc}</p>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 hover:underline">Apply Configuration</button>
                </GlassCard>
              ))}
            </div>

            {/* Content Calendar */}
            <GlassCard>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-orbitron flex items-center">
                  <CalendarIcon className="w-6 h-6 mr-3 text-cyan-400" />
                  Execution Roadmap
                </h3>
                <div className="flex space-x-2">
                   <div className="flex items-center text-[10px] text-gray-500 uppercase font-bold"><div className="w-2 h-2 rounded-full bg-cyan-500 mr-2"></div> High Traffic</div>
                   <div className="flex items-center text-[10px] text-gray-500 uppercase font-bold ml-4"><div className="w-2 h-2 rounded-full bg-white/10 mr-2"></div> Standard</div>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="text-center text-[10px] text-gray-600 font-bold uppercase py-2">{day}</div>
                ))}
                {calendarDays.map(day => {
                   const isHigh = [12, 14, 18, 22, 28].includes(day);
                   return (
                      <div key={day} className={`h-20 rounded-xl border border-white/5 p-2 transition-all hover:border-cyan-500/30 ${isHigh ? 'bg-cyan-500/5' : 'bg-white/2'}`}>
                        <span className="text-xs text-gray-600">{day}</span>
                        {isHigh && (
                            <div className="mt-2 flex flex-col space-y-1">
                                <div className="h-1 w-full bg-cyan-400 rounded-full"></div>
                                <div className="text-[8px] text-cyan-400 font-bold uppercase">Peak Slot</div>
                            </div>
                        )}
                      </div>
                   )
                })}
              </div>
            </GlassCard>
          </div>

          <div className="space-y-8">
            {/* ROI Forecaster */}
            <GlassCard className="h-full flex flex-col">
              <h3 className="text-xl font-orbitron mb-8 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-green-400" />
                30-Day Forecast
              </h3>
              <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', border: 'none' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#22d3ee" fillOpacity={1} fill="url(#colorRev)" />
                    <Area type="monotone" dataKey="engagement" stroke="#8b5cf6" fillOpacity={0} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Est. Revenue</span>
                    <span className="text-xl font-orbitron text-white">$24,850.00</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Growth Accel.</span>
                    <span className="text-xl font-orbitron text-green-400">+18.5%</span>
                </div>
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">Export Blueprint</button>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Planning;
