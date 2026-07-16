import React, { useState } from 'react';

export default function VisegradBanner() {
  const [imageError, setImageError] = useState(false);

  return (
    <div id="visegrad-banner" className="bg-slate-900 text-white rounded-3xl p-5 md:p-6 border border-slate-800 shadow-lg relative overflow-hidden">
      {/* Geometric accent pattern behind banner */}
      <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-blue-600/10 blur-2xl rounded-full"></div>
      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          {/* Elegant Visegrad Logo from file */}
          <div className="flex items-center justify-center flex-shrink-0" style={{ width: '225px', height: '96px' }}>
            {imageError ? (
              <div className="flex flex-col items-center justify-center h-full text-center bg-white/5 p-2 rounded-2xl border border-white/10 w-full">
                <span className="font-sans font-black text-lg tracking-wider text-white">Visegrad Fund</span>
              </div>
            ) : (
              <img 
                src="./VF_logo.png" 
                alt="Visegrad Fund Logo" 
                className="max-w-full max-h-full object-contain hover:opacity-90 transition-opacity" 
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
              />
            )}
          </div>
          <div className="space-y-2 flex-1">
            <span className="font-black text-amber-300 text-[10px] sm:text-xs uppercase tracking-widest block text-center">
              ЗА ПІДТРИМКИ INTERNATIONAL VISEGRAD FUND
            </span>
            <p className="text-slate-300 text-[11.5px] sm:text-xs font-medium leading-relaxed text-left bg-slate-950/20 p-2.5 rounded-xl border border-slate-800/50">
              Міжнародний проєкт &ldquo;The Positive Charge of Physics Transfer by Non-Formal V4–Ukraine Learning&rdquo; реалізується на кафедрі ТЕІБ у межах програми Visegrad+ Grants (ID 22510354)
            </p>
          </div>
        </div>
        <a 
          href="https://www.uzhnu.edu.ua/en/cat/projects-phys_trans" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-md hover:shadow-brand-600/30 whitespace-nowrap cursor-pointer"
        >
          Детальніше
        </a>
      </div>
    </div>
  );
}
