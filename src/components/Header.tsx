import React from 'react';
import { ExternalLink, Code, Home, FileText } from 'lucide-react';

interface HeaderProps {
  currentView: 'hub' | 'news' | 'news2';
  onViewChange: (view: 'hub' | 'news' | 'news2') => void;
  onOpenCode: () => void;
}

export default function Header({ currentView, onViewChange, onOpenCode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs px-4 md:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => onViewChange('hub')}
        >
          <img src="./teib_logo.svg" alt="ТЕІБ ЛОГО" className="w-10 h-10 object-contain" />
          <div>
            <h1 className="font-extrabold text-[#1e3a8a] text-sm leading-tight uppercase tracking-tight">Кафедра ТЕІБ</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ужгородський національний університет</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold gap-1 border border-slate-200/50">
          <button
            onClick={() => onViewChange('hub')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              currentView === 'hub'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Головна (Хаб)</span>
          </button>
          <button
            onClick={() => onViewChange('news')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              currentView === 'news'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Новина: Досвід V4</span>
          </button>
          <button
            onClick={() => onViewChange('news2')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              currentView === 'news2'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Новина: Турнір Náboj</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <a 
            href="https://teib.info/?page_id=1146" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs font-bold text-slate-600 hover:text-[#1e3a8a] bg-slate-100/80 hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 transition-all flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Оригінальний URL</span>
          </a>
          <button 
            onClick={onOpenCode}
            className="text-xs font-black text-white bg-[#1e3a8a] hover:bg-blue-800 px-4 py-2 rounded-xl shadow-lg shadow-blue-900/10 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Code className="w-3.5 h-3.5" />
            <span>Отримати чистий HTML</span>
          </button>
        </div>
      </div>
    </header>
  );
}
