
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  Zap, 
  Calendar, 
  Bot, 
  FileText,
  Plug,
  LogOut
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Onboarding', path: '/onboarding', icon: Plug },
    { name: 'Comparison', path: '/comparison', icon: Layers },
    { name: 'Patterns', path: '/patterns', icon: Zap },
    { name: 'Planning', path: '/planning', icon: Calendar },
    { name: 'Assistant', path: '/assistant', icon: Bot },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass border-r border-white/5 flex flex-col z-50">
      <div className="p-8">
        <h1 className="text-2xl font-display font-bold text-cyan-400 tracking-tight">OMNISOCIAL</h1>
        <p className="text-[9px] text-gray-500 tracking-[0.2em] mt-1 uppercase font-semibold">Content Engineering</p>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/10' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'group-hover:text-cyan-400'}`} />
              <span className="text-sm font-medium tracking-tight">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link 
          to="/"
          className="flex items-center space-x-3 px-4 py-3 text-gray-500 hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Exit Suite</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
