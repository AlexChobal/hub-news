import React, { useState } from 'react';
import { Search, Newspaper, Facebook, ChevronRight, RefreshCw, Trophy, Sparkles, Video, FileText } from 'lucide-react';
import { SIDEBAR_NEWS } from '../data';

interface SidebarProps {
  onNewsClick: (title: string) => void;
  triggerToast: (message: string) => void;
}

export default function Sidebar({ onNewsClick, triggerToast }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = SIDEBAR_NEWS.filter(item => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag);
    triggerToast(`Відфільтровано стрічку новин за тегом: ${tag}`);
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'trophy': return <Trophy className="w-4.5 h-4.5" />;
      case 'sparkles': return <Sparkles className="w-4.5 h-4.5" />;
      case 'video': return <Video className="w-4.5 h-4.5" />;
      case 'file-text': return <FileText className="w-4.5 h-4.5" />;
      default: return <Newspaper className="w-4.5 h-4.5" />;
    }
  };

  return (
    <aside className="lg:col-span-3 space-y-6">
      <div className="bg-white border border-slate-200/70 rounded-3xl p-5 sm:p-6 space-y-5 lg:sticky lg:top-24 shadow-3xs text-left">
        
        {/* Search Rubrics */}
        <div className="space-y-2 pb-4 border-b border-slate-150">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
            <Search className="w-4 h-4 text-[#1e3a8a]" />
            <span>Рубрикатор публікацій</span>
          </h4>
          <div className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Введіть ключове слово..." 
              className="w-full text-xs bg-slate-50 border border-slate-200 focus:border-[#1e3a8a] focus:bg-white rounded-xl py-2.5 pl-3.5 pr-10 outline-none transition-all placeholder:text-slate-400 font-medium"
            />
            <div className="absolute right-3.5 top-2.5 text-slate-400">
              <Search className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Sidebar News Feed */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
              <Newspaper className="w-4 h-4 text-[#1e3a8a]" />
              <span>Останні новини кафедри</span>
            </h4>
            {searchQuery && (
              <button 
                onClick={() => { setSearchQuery(''); triggerToast('Пошуковий фільтр скинуто!'); }}
                className="text-[9px] font-bold text-rose-600 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-2.5 h-2.5" />
                <span>Скинути</span>
              </button>
            )}
          </div>

          <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1 custom-scrollbar">
            {filteredNews.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400 font-bold">
                Публікацій за запитом не знайдено.
              </div>
            ) : (
              filteredNews.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onNewsClick(item.title)}
                  className="group flex gap-3 text-left p-1 rounded-xl transition-all hover:bg-slate-50 cursor-pointer"
                >
                  <div className={`w-9 h-9 ${item.bgColor} ${item.textColor} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#1e3a8a] group-hover:text-white transition-all`}>
                    {getIconComponent(item.icon)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[9px] text-slate-400 font-bold">
                      <span>{item.date}</span>
                      <span className={`${item.textColor} ${item.bgColor} px-1 rounded`}>{item.category}</span>
                    </div>
                    <h5 className="font-bold text-xs text-[#1e3a8a] group-hover:text-amber-500 leading-snug transition-colors truncate mt-0.5">
                      {item.title}
                    </h5>
                    <p className="text-[10px] text-slate-500 line-clamp-2 leading-snug mt-0.5">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Categories tags selectors */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Рубрики публікацій</h4>
          <div className="flex flex-wrap gap-1">
            <button 
              onClick={() => handleTagClick('Звіти')}
              className="text-[9px] font-bold bg-slate-100 hover:bg-blue-50 hover:text-[#1e3a8a] transition-colors px-2 py-1.5 rounded-lg text-slate-600 cursor-pointer"
            >
              Звіти
            </button>
            <button 
              onClick={() => handleTagClick('Освіта')}
              className="text-[9px] font-bold bg-slate-100 hover:bg-blue-50 hover:text-[#1e3a8a] transition-colors px-2 py-1.5 rounded-lg text-slate-600 cursor-pointer"
            >
              Освіта
            </button>
            <button 
              onClick={() => handleTagClick('Вебінари')}
              className="text-[9px] font-bold bg-slate-100 hover:bg-blue-50 hover:text-[#1e3a8a] transition-colors px-2 py-1.5 rounded-lg text-slate-600 cursor-pointer"
            >
              Вебінари
            </button>
            <button 
              onClick={() => handleTagClick('Посібники')}
              className="text-[9px] font-bold bg-slate-100 hover:bg-blue-50 hover:text-[#1e3a8a] transition-colors px-2 py-1.5 rounded-lg text-slate-600 cursor-pointer"
            >
              Посібники
            </button>
          </div>
        </div>

        {/* Facebook Social Embed simulation */}
        <div className="space-y-2.5 pt-3 border-t border-slate-100">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
            <Facebook className="w-4 h-4 text-blue-600" />
            <span>Facebook Стрічка Хабу</span>
          </h4>
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center space-y-3">
            <div className="flex items-center gap-2.5 text-left">
              <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-inner select-none">
                Fb
              </div>
              <div className="min-w-0">
                <h6 className="text-[11px] font-extrabold text-slate-900 leading-tight truncate">Хаб ТЕІБ — Фізичний куточок</h6>
                <p className="text-[9px] text-blue-600 font-bold">Вподобано: 1,420 • <span className="text-slate-400 font-normal">Кафедра</span></p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 italic text-left leading-relaxed">
              Залишайтеся на зв'язку! Отримуйте анонси турнірів Náboj, дати відвідин лабораторій УжНУ та звіти поїздок у реальному часі.
            </p>
            <button 
              onClick={() => triggerToast('Дякуємо! Ви підписалися на Facebook-сторінку кафедри ТЕІБ!')}
              className="w-full block bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-xs font-extrabold transition-all shadow-md shadow-blue-600/10 text-center cursor-pointer"
            >
              Вподобати сторінку
            </button>
          </div>
        </div>

        {/* Permanent links */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Корисні посилання</h4>
          <ul className="space-y-1 text-xs font-semibold text-slate-600">
            <li>
              <a href="https://teib.info" target="_blank" rel="noopener noreferrer" className="hover:text-[#1e3a8a] flex items-center justify-between py-1 group">
                <span>Сайт кафедри ТЕІБ УжНУ</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#1e3a8a]" />
              </a>
            </li>
            <li>
              <a href="https://physics.uzhnu.edu.ua" target="_blank" rel="noopener noreferrer" className="hover:text-[#1e3a8a] flex items-center justify-between py-1 group">
                <span>Фізичний факультет УжНУ</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#1e3a8a]" />
              </a>
            </li>
          </ul>
        </div>

      </div>
    </aside>
  );
}
