
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import { FileText, Download, Mail, Bell, Check, Clock, Info } from 'lucide-react';

const Reports: React.FC = () => {
  const [emailTrigger, setEmailTrigger] = useState(true);

  return (
    <div className="flex min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-orbitron font-bold text-white mb-2">Reporting Studio</h1>
            <p className="text-gray-400">Synthesize data engineering into executive intelligence.</p>
          </div>
          <button className="px-6 py-3 bg-cyan-500 text-black font-bold rounded-xl flex items-center space-x-2">
             <Download className="w-5 h-5" />
             <span>Download PDF</span>
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PDF Preview */}
          <div className="lg:col-span-2">
             <div className="bg-white rounded-t-xl p-16 shadow-2xl min-h-[800px] text-black">
                <div className="flex justify-between items-start border-b-2 border-black pb-8 mb-12">
                   <div>
                      <h2 className="text-4xl font-orbitron font-bold">OMNISOCIAL</h2>
                      <p className="text-sm text-gray-500 tracking-widest mt-1">ENGINEERING REPORT // 09-2024</p>
                   </div>
                   <div className="text-right">
                      <p className="text-xs font-bold">CONFIDENTIAL</p>
                      <p className="text-xs">BATCH_ID: 8829-AX</p>
                   </div>
                </div>

                <div className="mb-12">
                   <h3 className="text-xl font-bold mb-4 uppercase tracking-wider bg-black text-white px-2 py-1 inline-block">Executive Summary</h3>
                   <p className="text-gray-700 leading-relaxed italic">
                      "The current reporting cycle indicates a structural shift in engagement paradigms. While aggregate reach has expanded by 12.5%, conversion latency suggests a disconnect between format discovery and the final retention vector. Strategic adjustment is required for Q4 deployment."
                   </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-12">
                   <div className="p-4 border border-black/10 rounded-lg">
                      <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">Primary Format Win</p>
                      <p className="text-2xl font-bold">Carousel Series</p>
                      <p className="text-sm text-green-600 font-bold">+28% YoY Growth</p>
                   </div>
                   <div className="p-4 border border-black/10 rounded-lg">
                      <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">Efficiency Index</p>
                      <p className="text-2xl font-bold">0.82 / 1.0</p>
                      <p className="text-sm text-gray-600 font-bold">Stable Platform Load</p>
                   </div>
                </div>

                <div className="mb-12">
                   <h3 className="text-xl font-bold mb-4 uppercase tracking-wider border-b border-black pb-2">Next Month's Plan</h3>
                   <ul className="space-y-4">
                      {[
                        'Deploy unified vector normalization across TikTok & Reels.',
                        'Initialize neural pattern recognition for audio trends.',
                        'Scale carousel production by 1.5x on LinkedIn.',
                      ].map((item, i) => (
                         <li key={i} className="flex items-start">
                            <span className="font-bold mr-4">{i + 1}.</span>
                            <span className="text-gray-700">{item}</span>
                         </li>
                      ))}
                   </ul>
                </div>
                
                <div className="mt-20 pt-8 border-t border-gray-200 flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>GENERATED_BY_OMNI_AI</span>
                    <span>TIMESTAMP: 2024-09-21:14:22:01</span>
                </div>
             </div>
          </div>

          {/* Automation Controls */}
          <div className="space-y-6">
             <GlassCard>
                <h3 className="text-xl font-orbitron mb-6 flex items-center">
                   <Bell className="w-5 h-5 mr-3 text-cyan-400" />
                   Automation Layer
                </h3>
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div>
                         <p className="text-sm font-bold">Weekly Email Trigger</p>
                         <p className="text-xs text-gray-500">Auto-send to stakeholders every Monday at 08:00 UTC.</p>
                      </div>
                      <button 
                        onClick={() => setEmailTrigger(!emailTrigger)}
                        className={`w-12 h-6 rounded-full transition-colors relative ${emailTrigger ? 'bg-cyan-500' : 'bg-white/10'}`}
                      >
                         <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${emailTrigger ? 'right-1' : 'left-1'}`}></div>
                      </button>
                   </div>
                   <div className="flex items-center justify-between opacity-50">
                      <div>
                         <p className="text-sm font-bold">Slack Notification</p>
                         <p className="text-xs text-gray-500">Post summary to #growth-engineering.</p>
                      </div>
                      <div className="w-12 h-6 rounded-full bg-white/10 relative">
                        <div className="absolute top-1 left-1 w-4 h-4 bg-white/50 rounded-full"></div>
                      </div>
                   </div>
                </div>
             </GlassCard>

             <GlassCard>
                <h3 className="text-xl font-orbitron mb-6 flex items-center">
                   <Clock className="w-5 h-5 mr-3 text-purple-400" />
                   Report History
                </h3>
                <div className="space-y-4">
                   {[
                     { date: 'Sep 14, 2024', id: 'REP_8828', status: 'delivered' },
                     { date: 'Sep 07, 2024', id: 'REP_8827', status: 'delivered' },
                     { date: 'Aug 31, 2024', id: 'REP_8826', status: 'failed' },
                   ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                         <div>
                            <p className="text-xs font-bold">{item.id}</p>
                            <p className="text-[10px] text-gray-500">{item.date}</p>
                         </div>
                         {item.status === 'delivered' ? (
                            <div className="p-1 rounded bg-green-500/20">
                               <Check className="w-3 h-3 text-green-500" />
                            </div>
                         ) : (
                            <div className="p-1 rounded bg-red-500/20">
                               <Info className="w-3 h-3 text-red-500" />
                            </div>
                         )}
                      </div>
                   ))}
                </div>
             </GlassCard>

             <div className="p-6 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl">
                <div className="flex items-center space-x-3 mb-4">
                    <Mail className="w-6 h-6 text-cyan-400" />
                    <h4 className="font-orbitron text-sm">Stakeholder Sync</h4>
                </div>
                <p className="text-xs text-gray-400 mb-6">4 recipients are currently configured for automated metadata delivery.</p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 hover:underline">Manage Contacts</button>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;
