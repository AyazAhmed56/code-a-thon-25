
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Comparison from './pages/Comparison';
import Patterns from './pages/Patterns';
import Planning from './pages/Planning';
import Assistant from './pages/Assistant';
import Reports from './pages/Reports';
import { LinkedPlatform } from './types';

const App: React.FC = () => {
  const [linkedPlatforms, setLinkedPlatforms] = useState<LinkedPlatform[]>([]);

  const handleAddPlatform = (platform: LinkedPlatform) => {
    setLinkedPlatforms(prev => [...prev, platform]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#0D0D0D] text-white">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route 
            path="/onboarding" 
            element={<Onboarding linkedPlatforms={linkedPlatforms} onAddPlatform={handleAddPlatform} />} 
          />
          <Route 
            path="/dashboard" 
            element={<Dashboard linkedPlatforms={linkedPlatforms} />} 
          />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/patterns" element={<Patterns />} />
          <Route path="/planning" element={<Planning />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
