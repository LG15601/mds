import React from 'react';
import type { Role } from '../types';

// FIX: Define HeaderProps interface
interface HeaderProps {
  activeRole: Role;
}

const Header: React.FC<HeaderProps> = ({ activeRole }) => {
  return (
    <header className="sticky top-0 z-20 flex-shrink-0 flex items-center justify-between h-20 px-6 lg:px-8 bg-blanc-casse/80 backdrop-blur-lg border-b border-bleu-gris-clair">
      <div className="flex items-center">
        {/* Placeholder for Search Bar */}
        <div className="relative hidden md:block">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-bleu-nuit/40" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" placeholder="Rechercher une intervention, un client..." className="w-80 bg-bleu-gris-clair/70 border-transparent rounded-lg py-2 pl-10 pr-4 text-sm text-bleu-nuit focus:ring-2 focus:ring-accent-bleu focus:outline-none placeholder:text-bleu-nuit/50" />
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <button className="p-2 rounded-full text-bleu-nuit/60 hover:bg-bleu-gris-clair hover:text-bleu-nuit transition-colors focus:outline-none focus:ring-2 focus:ring-accent-bleu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        </button>
        <button className="p-2 rounded-full text-bleu-nuit/60 hover:bg-bleu-gris-clair hover:text-bleu-nuit transition-colors focus:outline-none focus:ring-2 focus:ring-accent-bleu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>
        <div className="w-px h-6 bg-bleu-gris-clair mx-2"></div>
        <div className="flex items-center">
            <img className="h-9 w-9 rounded-full object-cover" src={activeRole.avatar} alt={activeRole.name} />
            <div className="hidden md:block ml-3 text-right">
                <p className="text-sm font-medium text-bleu-nuit">{activeRole.name}</p>
                <p className="text-xs text-bleu-nuit/60">{activeRole.title}</p>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;