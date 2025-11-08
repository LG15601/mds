import React from 'react';
import type { Role } from '../types';

interface SidebarProps {
  roles: Role[];
  activeRole: Role;
  setActiveRole: (role: Role) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ roles, activeRole, setActiveRole }) => {
  return (
    <div className="w-20 lg:w-64 bg-bleu-nuit border-r border-white/10 text-white flex flex-col flex-shrink-0 transition-all duration-300">
      <div className="flex items-center justify-center lg:justify-start lg:pl-6 h-20 border-b border-white/10">
        <div className="flex items-center">
            <div className="w-8 h-8 rounded-lg bg-accent-bleu flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m12.728 12.728l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            </div>
            <span className="hidden lg:block ml-3 font-semibold text-xl text-blanc-casse font-display">MDS IA</span>
        </div>
      </div>
      <nav className="flex-1 px-3 lg:px-4 py-6 space-y-2">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => setActiveRole(role)}
            className={`w-full flex items-center justify-center lg:justify-start p-3 rounded-lg transition-all duration-200 group relative ${
              activeRole.id === role.id
                ? 'bg-accent-bleu text-white font-semibold'
                : 'text-blue-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="relative z-10">{role.icon}</span>
            <span className="hidden lg:block ml-4 text-sm font-display uppercase tracking-wider relative z-10">{role.title}</span>
          </button>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center">
            <div className="relative">
                <img className="h-10 w-10 rounded-full object-cover" src={activeRole.avatar} alt={activeRole.name} />
                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-bleu-nuit"></span>
            </div>
            <div className="hidden lg:block ml-3">
                <p className="text-sm font-semibold text-white">{activeRole.name}</p>
                <p className="text-xs text-blue-200">{activeRole.title}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;