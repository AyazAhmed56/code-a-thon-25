
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, ShieldCheck, Server, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Auth: React.FC = () => {
  const [isStoring, setIsStoring] = useState(false);
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsStoring(true);
  };

  useEffect(() => {
    if (isStoring) {
      const timer = setInterval(() => {
        setStep((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => navigate('/dashboard'), 1000);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isStoring, navigate]);

  if (isStoring) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D] p-6">
        <div className="max-w-md w-full text-center">
          <div className="mb-12 relative">
            <div className="w-20 h-20 bg-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto animate-pulse border border-cyan-500/20">
                <Database className="w-8 h-8 text-cyan-400" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-cyan-500/10 rounded-full animate-ping"></div>
          </div>
          
          <h2 className="text-3xl font-display font-bold mb-4 tracking-tight">Initializing Layers</h2>
          <p className="text-gray-500 mb-8 text-sm font-medium">Synchronizing session data with Centralized Cluster...</p>
          
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-4">
            <div className="h-full bg-cyan-500 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.5)]" style={{ width: `${step}%` }}></div>
          </div>
          
          <div className="flex justify-between text-[9px] text-gray-500 font-mono font-bold uppercase tracking-widest">
            <span>Updating_Vectors...</span>
            <span>{step}%</span>
            <span>Write_Op_00{Math.floor(step/10)}</span>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-6">
            <div className="flex flex-col items-center">
                <Server className="w-4 h-4 text-gray-700 mb-2" />
                <span className="text-[8px] text-gray-700 uppercase font-bold tracking-[0.2em]">Main Node</span>
            </div>
            <div className="w-8 h-px bg-white/5"></div>
            <div className="flex flex-col items-center">
                <Database className="w-4 h-4 text-cyan-400/50 mb-2" />
                <span className="text-[8px] text-cyan-400/50 uppercase font-bold tracking-[0.2em]">Postgres</span>
            </div>
            <div className="w-8 h-px bg-white/5"></div>
            <div className="flex flex-col items-center">
                <ShieldCheck className="w-4 h-4 text-gray-700 mb-2" />
                <span className="text-[8px] text-gray-700 uppercase font-bold tracking-[0.2em]">AES-256</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D] p-6">
      <GlassCard className="max-w-md w-full p-10 border border-white/5">
        <div className="text-center mb-10">
            <h1 className="text-3xl font-display font-bold text-white mb-2 tracking-tight uppercase">Omnisocial</h1>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">Secure Portal Access</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Handle / Email</label>
            <input 
              type="text" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-700"
              placeholder="engineering_lead"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Access Key</label>
            <input 
              type="password" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-700"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/10"
          >
            <span className="text-xs uppercase tracking-widest">Enter Suite</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">New engineer? <span className="text-cyan-500 cursor-pointer hover:underline">Request Credentials</span></p>
        </div>
      </GlassCard>
    </div>
  );
};

export default Auth;
