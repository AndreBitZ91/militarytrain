import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Users, ClipboardList, Dumbbell, Shield, UserCircle } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { name: 'DASHBOARD', path: '/', icon: Activity },
    { name: 'OPERATORS', path: '/clients', icon: Users },
    { name: 'EVALUATIONS', path: '/evaluations', icon: ClipboardList },
    { name: 'ARMORY', path: '/exercises', icon: Dumbbell },
    { name: 'MISSION PLANNER', path: '/workouts', icon: Shield },
  ];

  return (
    <div className="flex h-screen bg-[#13140F] text-[#E0E0E0] overflow-hidden font-inter">
      {/* Sidebar */}
      <div className="w-64 bg-[#1E1E1E] border-r border-[#3D3D3D] flex flex-col">
        <div className="p-6 border-b border-[#3D3D3D]">
          <h1 className="text-xl font-bold font-archivo tracking-wider text-military-green flex items-center gap-2">
            <Shield className="text-tactical-orange" />
            HQ COMMAND
          </h1>
          <p className="text-xs font-mono text-gray-500 mt-2">SYS.VER. 1.0.0 // ONLINE</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path ||
                              (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-6 py-3 text-sm font-archivo tracking-wider transition-colors border-l-4 ${
                      isActive
                        ? 'border-tactical-orange bg-[#2C2C2C] text-tactical-orange'
                        : 'border-transparent text-gray-400 hover:bg-[#2C2C2C] hover:text-[#E0E0E0]'
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-[#3D3D3D] flex items-center gap-3 bg-[#1E1E1E]">
          <UserCircle size={32} className="text-military-green" />
          <div>
            <div className="text-xs font-mono text-gray-400">ACTIVE LOG</div>
            <div className="text-sm font-bold">OPERATOR #7412</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar can go here if needed, keeping simple for now */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#13140F] p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
