import React, { useState } from 'react';
import { 
  Calendar, User, Share2, Facebook, Twitter, Linkedin, Copy,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { GALLERY_PHOTOS } from '../data';

interface NewsViewProps {
  article: {
    title: string;
    date: string;
    author: string;
    intro: string;
    youtubeUrl?: string;
    youtubeText?: string;
    sections: {
      id: string;
      title: string;
      content: string;
      photoIndex?: number;
    }[];
    photos: {
      src: string;
      fallback?: string;
      title: string;
      description: string;
    }[];
  };
  onOpenPhoto: (src: string, title: string, desc: string, index: number) => void;
  triggerToast: (msg: string) => void;
}

export default function NewsView({ article, onOpenPhoto, triggerToast }: NewsViewProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(article.title);
    let shareUrl = '';
    if (platform === 'Facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    } else if (platform === 'Twitter (X)') {
      shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
    } else if (platform === 'LinkedIn') {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    }
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=450');
      triggerToast(`Поширення новини у ${platform}`);
    } else {
      triggerToast(`Поширення новини у ${platform}`);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    triggerToast('Посилання на статтю скопійовано у буфер!');
  };

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
  };

  return (
    <div className="space-y-8 text-left">
      
      {/* Article Header & Metadata */}
      <article className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 md:p-10 shadow-xs space-y-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5 bg-blue-50 text-[#1e3a8a] px-3 py-1 rounded-full uppercase text-[10px] tracking-wider font-black">
              Міжнародний Проєкт
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{article.date}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-slate-400" />
              <span>{article.author}</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tight">
            {article.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-650 font-semibold leading-relaxed border-l-4 border-[#1e3a8a] pl-4 italic">
            {article.intro}
          </p>
        </div>

        {/* Dynamic news body sections matching the 5 pages of the PDF */}
        <div className="space-y-8 pt-4">
          {article.sections.map((sec, idx) => {
            const photo = (sec.photoIndex !== undefined && sec.photoIndex >= 0) ? article.photos[sec.photoIndex] : null;
            return (
              <div key={sec.id} className="space-y-4 border-t border-slate-100 pt-6">
                
                {/* News 1 Layout: Image above Text */}
                {!article.youtubeUrl && photo && (
                  <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 shadow-sm relative group">
                    <img 
                      src={photo.src} 
                      alt={sec.title} 
                      className={`w-full h-auto max-h-[450px] object-cover ${sec.photoIndex === 1 ? 'object-bottom' : ''}`} 
                      onError={(e) => {
                        const fallbacks = [
                          'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
                        ];
                        const targetImg = e.target as HTMLImageElement;
                        targetImg.src = photo.fallback || fallbacks[sec.photoIndex || 0];
                      }}
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white text-left">
                      <span className="text-[9px] sm:text-xs font-black uppercase tracking-widest text-amber-300">{sec.title}</span>
                    </div>
                  </div>
                )}
                
                {/* Section Content */}
                <div className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {sec.content}
                </div>

                {/* News 2 Layout: Image below Text */}
                {article.youtubeUrl && photo && (
                  <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 shadow-sm relative group">
                    <img 
                      src={photo.src} 
                      alt={sec.title} 
                      className="w-full h-auto max-h-[450px] object-cover" 
                      onError={(e) => {
                        const fallbacks = [
                          'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
                          'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
                        ];
                        const targetImg = e.target as HTMLImageElement;
                        targetImg.src = photo.fallback || fallbacks[sec.photoIndex || 0];
                      }}
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white text-left">
                      <span className="text-[9px] sm:text-xs font-black uppercase tracking-widest text-amber-300">{sec.title}</span>
                    </div>
                  </div>
                )}

                {/* Embed video/Shorts under the last page/section of text for News 2 */}
                {idx === article.sections.length - 1 && article.youtubeUrl && (
                  <div className="py-4 border-t border-slate-100 text-center">
                    <p className="italic text-slate-600 font-bold text-xs sm:text-sm mb-4 leading-relaxed">
                      {article.youtubeText}
                    </p>
                    <div className="w-full max-w-[320px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                      <iframe 
                        className="w-full h-full" 
                        src={article.youtubeUrl} 
                        title="YouTube Shorts Player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}

                {/* Embed slider carousel under the last page/section of text for News 1 */}
                {idx === article.sections.length - 1 && !article.youtubeUrl && (
                  <div className="pt-6 border-t border-slate-100 space-y-4">
                    <p className="text-xs sm:text-sm text-slate-600 italic font-bold">
                      Більше фото тут:
                    </p>

                    {/* EMBEDDED PHOTO SCROLLER SLIDER (Large Photo in the Center) */}
                    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 sm:p-6 space-y-5 shadow-3xs">
                      {/* Main large center photo */}
                      <div className="relative aspect-[16/9] w-full max-w-3xl mx-auto bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/85 group shadow-md">
                        <img 
                          src={GALLERY_PHOTOS[activePhotoIndex]?.src} 
                          alt={GALLERY_PHOTOS[activePhotoIndex]?.title} 
                          className="w-full h-full object-cover transition-all duration-300"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const fallbacks = [
                              'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800',
                              'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
                              'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
                              'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
                              'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
                            ];
                            const targetImg = e.target as HTMLImageElement;
                            targetImg.src = fallbacks[activePhotoIndex % fallbacks.length];
                          }}
                        />
                        
                        {/* Navigation Controls */}
                        <button 
                          onClick={handlePrevPhoto}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-all cursor-pointer shadow-md hover:scale-105"
                          title="Назад"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={handleNextPhoto}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-all cursor-pointer shadow-md hover:scale-105"
                          title="Вперед"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Slider Thumbnails Row (Single row, scrollable under photo) */}
                      <div className="flex items-center justify-start md:justify-center gap-2 pt-1 overflow-x-auto flex-nowrap scrollbar-none max-w-3xl mx-auto py-1 custom-scrollbar">
                        {GALLERY_PHOTOS.map((photo, thumbIdx) => (
                          <button 
                            key={thumbIdx}
                            onClick={() => setActivePhotoIndex(thumbIdx)}
                            className={`w-16 h-12 rounded-xl border-2 overflow-hidden transition-all duration-200 cursor-pointer hover:opacity-100 shrink-0 ${
                              activePhotoIndex === thumbIdx
                                ? 'border-[#1e3a8a] scale-105 opacity-100'
                                : 'border-slate-200 opacity-60'
                            }`}
                          >
                            <img 
                              src={photo.src} 
                              alt="Thumbnail" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                const fallbacks = [
                                  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=150',
                                  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=150',
                                  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=150',
                                  'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=150',
                                  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=150'
                                ];
                                const targetImg = e.target as HTMLImageElement;
                                targetImg.src = fallbacks[thumbIdx % fallbacks.length];
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* SOCIAL SHARE BLOCK */}
        <div className="pt-6 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-xs uppercase tracking-widest">
            <Share2 className="w-4 h-4 text-blue-600" />
            <span>Поділитися публікацією:</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleShare('Facebook')}
              className="p-2.5 bg-[#1877f2] hover:bg-[#1565cd] text-white rounded-xl shadow-md shadow-blue-500/10 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Поділитись у Facebook"
            >
              <Facebook className="w-4.5 h-4.5" />
            </button>
            <button 
              onClick={() => handleShare('Twitter (X)')}
              className="p-2.5 bg-slate-900 hover:bg-black text-white rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Поділитись у Twitter"
            >
              <Twitter className="w-4.5 h-4.5" />
            </button>
            <button 
              onClick={() => handleShare('LinkedIn')}
              className="p-2.5 bg-[#0077b5] hover:bg-[#00598a] text-white rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Поділитись у LinkedIn"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </button>
            <button 
              onClick={handleCopyLink}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-250 rounded-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Копіювати посилання"
            >
              <Copy className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </article>

    </div>
  );
}
