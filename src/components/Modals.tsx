import React, { useState, useEffect } from 'react';
import { X, Play, Volume2, ChevronLeft, ChevronRight, Copy, ExternalLink, RefreshCw } from 'lucide-react';
import { Opportunity, TimelineEvent } from '../types';

interface ModalsProps {
  activeModal: 'video' | 'gallery' | 'timeline' | 'code' | null;
  onClose: () => void;
  videoData: { title: string; speaker: string; youtubeId: string } | null;
  galleryData: { src: string; title: string; description: string; index: number; total: number } | null;
  onGalleryIndexChange: (offset: number) => void;
  timelineData: TimelineEvent | Opportunity | null;
  rawHTMLCode: string;
  triggerToast: (msg: string) => void;
}

export default function Modals({
  activeModal,
  onClose,
  videoData,
  galleryData,
  onGalleryIndexChange,
  timelineData,
  rawHTMLCode,
  triggerToast
}: ModalsProps) {
  const [isPlayingSimulated, setIsPlayingSimulated] = useState(true);
  const [simulatedProgress, setSimulatedProgress] = useState(25);
  const [timerString, setTimerString] = useState('11:15 / 45:00');

  // Simulated progress timer for simulated video player
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeModal === 'video' && !videoData?.youtubeId && isPlayingSimulated) {
      interval = setInterval(() => {
        setSimulatedProgress((prev) => {
          const next = prev + 1;
          if (next > 100) return 0;
          
          const totalSeconds = 2700; // 45 minutes
          const currentSeconds = Math.floor((next / 100) * totalSeconds);
          const min = Math.floor(currentSeconds / 60).toString().padStart(2, '0');
          const sec = (currentSeconds % 60).toString().padStart(2, '0');
          setTimerString(`${min}:${sec} / 45:00`);
          
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeModal, videoData, isPlayingSimulated]);

  if (!activeModal) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(rawHTMLCode);
    triggerToast('Повний HTML вихідний код успішно скопійовано! Ви можете вставити його на сайт.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Containers */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        
        {/* 1. Video Player Modal */}
        {activeModal === 'video' && videoData && (
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative border border-slate-200 animate-zoom-in text-left">
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center border border-white/20 hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
              title="Закрити"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="aspect-video bg-black relative">
              {videoData.youtubeId ? (
                <iframe 
                  src={`https://www.youtube.com/embed/${videoData.youtubeId}?autoplay=1`}
                  className="w-full h-full absolute inset-0"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="YouTube video player"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between p-4 bg-slate-950 text-white font-mono text-[10px]">
                  <div className="flex justify-between items-center bg-black/40 p-2 rounded-lg">
                    <span className="text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span> Онлайн вебінар
                    </span>
                    <span className="text-slate-400">{timerString}</span>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center space-y-4 py-8">
                    <button 
                      onClick={() => setIsPlayingSimulated(!isPlayingSimulated)}
                      className="w-16 h-16 bg-[#2563eb] hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play fill="white" className="w-6 h-6 text-white" />
                    </button>
                    <p className="text-xs font-black text-center text-slate-300 max-w-md">{videoData.title}</p>
                    <p className="text-[9px] text-[#2563eb] font-bold">{videoData.speaker}</p>
                  </div>

                  <div className="space-y-2 bg-black/40 p-2.5 rounded-lg font-sans">
                    <div className="w-full bg-slate-800 h-1 rounded-full relative overflow-hidden">
                      <div className="absolute left-0 top-0 h-full bg-[#2563eb]" style={{ width: `${simulatedProgress}%` }} />
                    </div>
                    <div className="flex justify-between items-center text-slate-400 text-[9px] font-bold">
                      <span>Натисніть паузу або запустіть празький посібник</span>
                      <div className="flex items-center gap-3">
                        <span className="text-amber-300">Якість 1080p HD</span>
                        <span className="text-slate-600">|</span>
                        <div className="flex items-center gap-1.5" title="Регулятор гучності">
                          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            defaultValue="80" 
                            className="w-14 h-1 bg-slate-700 accent-rose-500 rounded-lg appearance-none cursor-pointer"
                            onInput={(e) => triggerToast(`Гучність змінено: ${(e.target as HTMLInputElement).value}%`)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-5 bg-slate-50 border-t border-slate-200/60 flex items-center justify-between">
              <div>
                <h6 className="font-extrabold text-[#1e3a8a] text-sm">{videoData.title}</h6>
                <p className="text-[11px] text-slate-400 mt-0.5">{videoData.speaker}</p>
              </div>
              <button 
                onClick={onClose} 
                className="bg-[#1e3a8a] hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <X className="w-4 h-4" />
                <span>Закрити</span>
              </button>
            </div>
          </div>
        )}

        {/* 2. Gallery Lightbox Modal */}
        {activeModal === 'gallery' && galleryData && (
          <div className="w-full max-w-3xl relative text-left">
            <button 
              onClick={onClose} 
              className="absolute -top-12 right-0 text-white hover:text-slate-300 flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            >
              <X className="w-5 h-5" /> <span>Закрити</span>
            </button>
            
            <div className="aspect-[16/10] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border border-white/10">
              <img 
                src={galleryData.src} 
                alt={galleryData.title} 
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const fallbacks = [
                    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
                  ];
                  (e.target as HTMLImageElement).src = fallbacks[galleryData.index];
                }}
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 text-white">
                <p className="text-[10px] text-amber-300 uppercase font-black tracking-widest">
                  Фото {galleryData.index + 1} з {galleryData.total}
                </p>
                <h4 className="font-bold text-sm tracking-tight mt-1">{galleryData.title}</h4>
                <p className="text-xs text-slate-300 mt-1 font-medium leading-relaxed">{galleryData.description}</p>
              </div>
            </div>
            
            {/* Gallery Navigation Controls */}
            <button 
              onClick={() => onGalleryIndexChange(-1)} 
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => onGalleryIndexChange(1)} 
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* 3. Timeline Event / Opportunity Detail Modal */}
        {activeModal === 'timeline' && timelineData && (
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl relative border border-slate-200 animate-zoom-in text-left">
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-[#1e3a8a] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
                  {timelineData.date}
                </span>
                
                <div className="flex gap-1.5 flex-wrap">
                  {'audience' in timelineData ? (
                    <span className="text-[9px] font-black uppercase text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full">
                      {timelineData.audience}
                    </span>
                  ) : (
                    timelineData.audiences.map((aud) => (
                      <span 
                        key={aud} 
                        className="text-[9px] font-black uppercase text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full"
                      >
                        {aud}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <h4 className="text-xl font-black text-slate-900 tracking-tight">{timelineData.title}</h4>
              
              <div className="p-4 bg-slate-50 border border-slate-200/50 rounded-2xl">
                <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                  {timelineData.fullDesc}
                </p>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button 
                  onClick={onClose} 
                  className="px-4 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-600 transition-colors cursor-pointer bg-white"
                >
                  Закрити
                </button>
                {'btnUrl' in timelineData && timelineData.btnUrl ? (
                  <a 
                    href={timelineData.btnUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-brand-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>{timelineData.btnText || 'Реєстрація'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button 
                    onClick={() => {
                      triggerToast('Повну статтю розміщено на медіа-ресурсах кафедри');
                      onClose();
                    }}
                    className="px-4 py-2 bg-[#1e3a8a] hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Читати повний реліз
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 4. Interactive Code Exporter Modal */}
        {activeModal === 'code' && (
          <div className="bg-white rounded-3xl w-full max-w-4xl h-[90vh] flex flex-col shadow-2xl relative border border-slate-200 animate-zoom-in text-left">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-[#1e3a8a] text-base flex items-center gap-1.5">
                  <X className="hidden" />
                  <span>Інструмент експорту чистого коду (V4 Integration)</span>
                </h3>
                <p className="text-[11px] text-slate-405 mt-0.5">Клацніть кнопку копіювання, щоб забрати готовий код для заливки у вашу CMS WordPress або окремий файл.</p>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-850 transition-all font-bold cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 bg-slate-900 overflow-hidden relative flex flex-col">
              <pre className="flex-1 overflow-auto p-6 font-mono text-[11px] text-emerald-400 tracking-tight leading-relaxed bg-[#0f172a] select-all">
                <code>{rawHTMLCode || 'Завантаження коду...'}</code>
              </pre>
            </div>

            <div className="p-5 border-t border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>ПОВНІСТЮ СТАТИЧНИЙ HTML / CSS ТА JS В ОДНОМУ ФАЙЛІ</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={onClose} 
                  className="px-5 py-2.5 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-600 bg-white transition-colors cursor-pointer"
                >
                  Скасувати
                </button>
                <button 
                  onClick={handleCopyCode}
                  className="px-5 py-2.5 bg-[#1e3a8a] hover:bg-blue-800 text-white rounded-xl text-xs font-extrabold transition-all shadow-md shadow-blue-900/10 flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>Копіювати весь HTML у буфер</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
