import React, { useState, useRef } from 'react';
import { 
  Users, Sparkles, Award, GraduationCap, BookOpen, ArrowRight, Video, Play, 
  ChevronLeft, ChevronRight, Zap, Compass, Volume2, Eye, Activity, Cpu, 
  Plane, ArrowUpRight, Trophy, Monitor, Calendar, History, Library, 
  BookOpenCheck, FileVideo, Network, ChevronDown, Download, CheckCircle
} from 'lucide-react';
import { LECTURES, SHORTS, OPPORTUNITIES, TIMELINE_EVENTS } from '../data';
import { Lecture, ShortVideo, Opportunity, TimelineEvent } from '../types';

interface HubViewProps {
  onPlayVideo: (title: string, speaker: string, youtubeId: string) => void;
  onOpenOpportunity: (opp: Opportunity) => void;
  onOpenTimelineEvent: (event: TimelineEvent) => void;
  triggerToast: (msg: string) => void;
}

type RoleType = 'students' | 'schoolers' | 'teachers';

export default function HubView({ onPlayVideo, onOpenOpportunity, onOpenTimelineEvent, triggerToast }: HubViewProps) {
  const [selectedRole, setSelectedRole] = useState<RoleType>('students');
  const [lectureFilter, setLectureFilter] = useState<'all' | 'students' | 'teachers'>('all');
  const [showSimulations, setShowSimulations] = useState(false);
  const shortsSliderRef = useRef<HTMLDivElement>(null);

  const filteredLectures = LECTURES.filter(lec => {
    if (lectureFilter === 'all') return true;
    return lec.audience === lectureFilter;
  });

  const scrollShorts = (direction: 'left' | 'right') => {
    const slider = shortsSliderRef.current;
    if (slider) {
      const scrollAmount = slider.clientWidth * 0.8;
      slider.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleRoleSelect = (role: RoleType) => {
    setSelectedRole(role);
    triggerToast(`Показано деталі для ролі: ${role === 'students' ? 'Студенти' : role === 'schoolers' ? 'Старшокласники' : 'Вчителі'}`);
  };

  const handleDownload = (fileName: string) => {
    triggerToast(`Хмарне завантаження активовано: ${fileName}`);
  };

  const getShortIcon = (iconName: string) => {
    switch (iconName) {
      case 'zap': return <Zap className="w-5 h-5 text-amber-400 mb-1 opacity-90" />;
      case 'compass': return <Compass className="w-5 h-5 text-teal-400 mb-1 opacity-90" />;
      case 'volume-2': return <Volume2 className="w-5 h-5 text-purple-400 mb-1 opacity-90" />;
      case 'eye': return <Eye className="w-5 h-5 text-pink-400 mb-1 opacity-90" />;
      case 'activity': return <Activity className="w-5 h-5 text-emerald-400 mb-1 opacity-90" />;
      case 'cpu': return <Cpu className="w-5 h-5 text-blue-400 mb-1 opacity-90" />;
      default: return <Zap className="w-5 h-5 text-amber-400 mb-1 opacity-90" />;
    }
  };

  return (
    <div className="space-y-10 text-left">
      
      {/* Hero Block */}
      <section id="hero" className="bg-white rounded-3xl border border-slate-200/60 shadow-xs overflow-hidden relative">
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-50/50 blur-3xl rounded-full"></div>
        
        <div className="p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight tracking-tight">
              Навчальний хаб:<br />
              <span className="text-[#2563eb]">Charge of Physics</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl font-medium">
              Інтерактивний хаб для студентів, учнів та вчителів з доступом до європейських матеріалів неформального навчання, фізичних турнірів та освітніх екскурсій.
            </p>
            
            {/* THREE required buttons targeting anchors */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a 
                href="#for-whom" 
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#1e3a8a] text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-md shadow-blue-900/12 text-xs cursor-pointer"
              >
                <Users className="w-4 h-4" /> <span>Для кого?</span>
              </a>
              <a 
                href="#opportunities" 
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/12 text-xs cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> <span>Можливості</span>
              </a>
              <a 
                href="#results" 
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300/60 px-5 py-3 rounded-xl font-bold transition-all text-xs cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-500" /> <span>Результати</span>
              </a>
            </div>
          </div>
          
          {/* Logo illustration */}
          <div className="w-full md:w-[35%] max-w-xs flex-shrink-0 flex items-center justify-center">
            <div className="flex items-center justify-center select-none group hover:scale-[1.03] transition-transform duration-300 w-[210px] h-[210px] bg-slate-50 border border-slate-100 p-4 rounded-3xl">
              <span className="text-7xl">⚡</span>
            </div>
          </div>
        </div>
      </section>

      {/* "Для кого" Section */}
      <section id="for-whom" className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6 scroll-mt-20">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-[#1e3a8a] mb-1">
            <Users className="w-5 h-5 text-[#1e3a8a]" />
            <span className="text-xs font-black uppercase tracking-wider">Цільова аудиторія</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Для кого створено проєкт?</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Оберіть вашу роль, щоб переглянути можливості участі в проєкті та зареєструватись
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pathway 1: Students */}
          <div 
            onClick={() => handleRoleSelect('students')} 
            className={`cursor-pointer rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group select-none ${
              selectedRole === 'students'
                ? 'bg-[#1e3a8a] text-white shadow-xl shadow-blue-900/10 scale-[1.02] ring-2 ring-blue-500/30'
                : 'bg-white border border-slate-200 hover:border-slate-300 text-slate-850 hover:shadow-lg hover:scale-[1.01]'
            }`}
          >
            <div className="space-y-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-350 ${
                selectedRole === 'students' ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
              } mb-4`}>
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className={`text-lg font-black tracking-tight transition-colors duration-200 ${
                selectedRole === 'students' ? 'text-white' : 'text-slate-900'
              }`}>Студенти</h4>
              <p className={`text-xs leading-relaxed font-semibold transition-colors duration-200 ${
                selectedRole === 'students' ? 'text-white/90' : 'text-slate-500'
              }`}>
                Створюйте STEM-відео, використовуйте неформальну освіту в навчанні, долучайтеся до організації фізичних турнірів, освітніх подорожей та міжнародних ініціатив.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100/20 flex items-center justify-between">
              <span className={`text-xs font-black inline-flex items-center gap-1 transition-colors duration-200 ${
                selectedRole === 'students' ? 'text-white' : 'text-[#1e3a8a]'
              }`}>
                Переглянути <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>

          {/* Pathway 2: Schoolers */}
          <div 
            onClick={() => handleRoleSelect('schoolers')} 
            className={`cursor-pointer rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group select-none ${
              selectedRole === 'schoolers'
                ? 'bg-[#1e3a8a] text-white shadow-xl shadow-blue-900/10 scale-[1.02] ring-2 ring-blue-500/30'
                : 'bg-white border border-slate-200 hover:border-slate-300 text-slate-850 hover:shadow-lg hover:scale-[1.01]'
            }`}
          >
            <div className="space-y-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-350 ${
                selectedRole === 'schoolers' ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
              } mb-4`}>
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className={`text-lg font-black tracking-tight transition-colors duration-200 ${
                selectedRole === 'schoolers' ? 'text-white' : 'text-slate-900'
              }`}>Старшокласники</h4>
              <p className={`text-xs leading-relaxed font-semibold transition-colors duration-200 ${
                selectedRole === 'schoolers' ? 'text-white/90' : 'text-slate-500'
              }`}>
                Беріть участь у STEM-заходах та фізичних турнірах, відвідуйте інтерактивні музеї науки та лабораторії фізичного факультету.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100/20 flex items-center justify-between">
              <span className={`text-xs font-black inline-flex items-center gap-1 transition-colors duration-200 ${
                selectedRole === 'schoolers' ? 'text-white' : 'text-[#1e3a8a]'
              }`}>
                Переглянути <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>

          {/* Pathway 3: Teachers */}
          <div 
            onClick={() => handleRoleSelect('teachers')} 
            className={`cursor-pointer rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group select-none ${
              selectedRole === 'teachers'
                ? 'bg-[#1e3a8a] text-white shadow-xl shadow-blue-900/10 scale-[1.02] ring-2 ring-blue-500/30'
                : 'bg-white border border-slate-200 hover:border-slate-300 text-slate-850 hover:shadow-lg hover:scale-[1.01]'
            }`}
          >
            <div className="space-y-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-350 ${
                selectedRole === 'teachers' ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
              } mb-4`}>
                <Users className="w-5 h-5" />
              </div>
              <h4 className={`text-lg font-black tracking-tight transition-colors duration-200 ${
                selectedRole === 'teachers' ? 'text-white' : 'text-slate-900'
              }`}>Вчителі</h4>
              <p className={`text-xs leading-relaxed font-semibold transition-colors duration-200 ${
                selectedRole === 'teachers' ? 'text-white/90' : 'text-slate-500'
              }`}>
                Підвищуйте кваліфікацію та отримуйте доступ до освітніх ресурсів V4, лекцій, семінарів та методик неформальної фізичної освіти.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100/20 flex items-center justify-between">
              <span className={`text-xs font-black inline-flex items-center gap-1 transition-colors duration-200 ${
                selectedRole === 'teachers' ? 'text-white' : 'text-[#1e3a8a]'
              }`}>
                Переглянути <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Role Content */}
        <div className="mt-6 border border-slate-200/80 bg-slate-50 rounded-2xl overflow-hidden shadow-xs transition-all duration-500">
          
          {selectedRole === 'students' && (
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-100 text-[#1e3a8a] rounded-lg flex items-center justify-center font-bold">
                    <GraduationCap className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">Для студентів</h4>
                </div>
                <span className="text-[9px] font-black uppercase text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">Університетський рівень</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Trophy className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Фізичні турніри</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Організація та проведення регіональних та міжнародних турнірів з фізики для школярів.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-rose-50 text-rose-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Video className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">STEM-відео</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Створення науково-популярних відео для популяризації STEM-освіти.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Sparkles className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Неформальна освіта</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Курси Міжнародної Cisco Networking Academy, що сприяють професійному розвитку.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Compass className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Міжнародні ініціативи</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Досвід співробітництва з студентськими організаціями країн V4.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-end">
                <button 
                  onClick={() => triggerToast('Реєстрація студентів відкрита через форму партнерів кафедри!')} 
                  className="bg-[#1e3a8a] hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" /> Стати учасником проєкту
                </button>
              </div>
            </div>
          )}

          {selectedRole === 'schoolers' && (
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-emerald-100 text-emerald-850 rounded-lg flex items-center justify-center font-bold">
                    <BookOpen className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">Для старшокласників</h4>
                </div>
                <span className="text-[9px] font-black uppercase text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">Середня освіта</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Trophy className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Фізичні турніри</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Участь у регіональних та міжнародних командних турнірах з фізики для старшокласників.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Video className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Навчальні вебінари</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Розв'язування турнірних задач з фізики у межах підготовки до міжнародних конкурсів.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Compass className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Освітні екскурсії</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Супровід в музей науки та демонстрація лабораторного обладнання університету.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-purple-50 text-purple-650 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><GraduationCap className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Стати студентом</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Консультації щодо вибору освітніх програм під час вступу на фізичний факультет.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-end">
                <button 
                  onClick={() => triggerToast('Зв’яжіться з представниками кафедри у формі новин для школярів!')} 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" /> Стати учасником проєкту
                </button>
              </div>
            </div>
          )}

          {selectedRole === 'teachers' && (
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-amber-100 text-amber-800 rounded-lg flex items-center justify-center font-bold">
                    <Users className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">Для вчителів</h4>
                </div>
                <span className="text-[9px] font-black uppercase text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">Фахова майстерність</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><BookOpen className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Лекції з неформальної освіти</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Ознайомлення з сучасними європейськими практиками та досвідом країн V4.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Award className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Підвищення кваліфікації</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Участь у безкоштовних тренінгах з отриманням сертифікатів міжнародного освітнього проєкту.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><Compass className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Освітні екскурсії</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Дієві практики неформальної освіти в університетському STEM-середовищі.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs flex gap-3">
                  <div className="p-2 bg-rose-50 text-rose-600 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center"><FileVideo className="w-4.5 h-4.5" /></div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">Навчальні матеріали</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Методична підтримка учнівських командних змагань з фізики та неформальних занять.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-end">
                <button 
                  onClick={() => triggerToast('Реєстрація у методичній раді відкрита за контактними даними ТЕІБ!')} 
                  className="bg-[#1e3a8a] hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" /> Стати учасником проєкту
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lectures Block */}
      <section id="lectures-anchor" className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6 scroll-mt-20">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-700">
            <Video className="w-5 h-5 text-blue-700" />
            <span className="text-xs font-black uppercase tracking-wider">Цикл онлайн-лекцій Хабу</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Відеоресурси та відкриті лекції</h3>
        </div>
        
        {/* Tab Controls */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-[11px] font-bold gap-1 self-start sm:self-auto border border-slate-200/50 w-fit">
          <button 
            onClick={() => setLectureFilter('all')} 
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${lectureFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Всі
          </button>
          <button 
            onClick={() => setLectureFilter('students')} 
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${lectureFilter === 'students' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Учням
          </button>
          <button 
            onClick={() => setLectureFilter('teachers')} 
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${lectureFilter === 'teachers' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Вчителям
          </button>
        </div>

        {/* Lectures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredLectures.map((lec) => (
            <div 
              key={lec.id} 
              className="bg-slate-50 border border-slate-200/60 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div className="aspect-video relative bg-slate-950 overflow-hidden">
                <img 
                  src={lec.imageUrl} 
                  alt={lec.title} 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button 
                    onClick={() => onPlayVideo(lec.title, lec.speaker, lec.youtubeId)}
                    className="w-11 h-11 bg-blue-600/90 rounded-full flex items-center justify-center text-white hover:bg-blue-850 hover:scale-105 transition-all shadow-md cursor-pointer"
                  >
                    <Play fill="white" className="w-5 h-5 ml-0.5 text-white" />
                  </button>
                </div>
                <span className="absolute bottom-2 right-2 text-[9px] font-bold bg-slate-900/80 text-white px-2 py-0.5 rounded">Відеоурок</span>
              </div>
              <div className="p-4 space-y-2 flex-grow flex flex-col justify-between">
                <div className="space-y-1">
                  <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${lec.audience === 'students' ? 'bg-blue-100 text-blue-900' : 'bg-emerald-100 text-emerald-850'}`}>
                    {lec.audience === 'students' ? 'Для учнів' : 'Для вчителів'}
                  </span>
                  <h6 className="font-extrabold text-slate-900 text-xs leading-snug">{lec.title}</h6>
                </div>
                <div className="flex justify-between items-center pt-2.5 mt-2 border-t border-slate-200/60 text-[10px] text-slate-500 font-semibold">
                  <span>{lec.speaker}</span>
                  <span className="bg-blue-50 text-[#1e3a8a] px-1.5 py-0.5 rounded text-[8px] uppercase font-bold">{lec.institution}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEM za 60 sekund */}
      <section className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-black uppercase tracking-wider text-rose-600">STEM за 60 секунд</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Інтерактивний музей науки</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Короткі STEM-відео створені студентами кафедри ТЕІБ під час відвідування інтерактивного музею науки. Через експонати та експерименти учасники проєкту демонструють як неформальна освіта допомагає зрозуміти фізичні явища та їх застосування у сучасних технологіях.
            </p>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <button 
              onClick={() => scrollShorts('left')} 
              className="p-2 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 rounded-xl border border-slate-200/80 shadow-3xs cursor-pointer hover:scale-105 transition-all"
              title="Назад"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollShorts('right')} 
              className="p-2 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 rounded-xl border border-slate-200/80 shadow-3xs cursor-pointer hover:scale-105 transition-all"
              title="Вперед"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="relative">
          <div 
            ref={shortsSliderRef}
            className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-4 pb-2 scrollbar-none"
          >
            {SHORTS.map((s) => (
              <div 
                key={s.id}
                onClick={() => onPlayVideo(`${s.title} (STEM за 60 секунд)`, s.authors, s.youtubeId)}
                className="cursor-pointer group bg-slate-950 aspect-[9/16] w-[70%] sm:w-[45%] md:w-[23.5%] flex-shrink-0 snap-start rounded-2xl overflow-hidden relative border border-slate-800 shadow-sm hover:scale-[1.03] hover:border-rose-500 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent z-10 flex flex-col justify-end p-3.5 text-left transition-all duration-300">
                  {getShortIcon(s.icon)}
                  <h5 className="text-[11px] sm:text-xs font-black text-white leading-tight uppercase group-hover:text-amber-300">{s.title}</h5>
                  <span className="text-[9px] text-slate-400 font-bold mt-0.5">Відкрити Shorts</span>
                </div>
                <img 
                  src={s.imageUrl} 
                  alt={s.title} 
                  className="w-full h-full object-cover opacity-100 group-hover:opacity-80 transition-all duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Excursions & Reports */}
      <section className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-emerald-600 mb-1">
            <Plane className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-black uppercase tracking-wider">Офіційні матеріали</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Освітні подорожі та звіти</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Реальні поїздки, залучення фінансування, міжнародні практики та реформи очима нашої кафедри.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Card 1 */}
          <a href="https://www.uzhnu.edu.ua/uk/news/navchalnij-hab-Charge-of-Physics-spriyaye-populyarizatsiji-STEM.htm" target="_blank" rel="noopener noreferrer" className="group bg-slate-50 border border-slate-200/70 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between">
            <div className="aspect-video relative bg-slate-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=250" alt="Excursion" className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              <span className="absolute top-2 left-2 text-[8px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950 shadow-xs">Подорож</span>
            </div>
            <div className="p-3.5 space-y-2">
              <h5 className="text-xs font-black text-[#1e3a8a] group-hover:text-amber-500 leading-tight transition-colors">Інтерактивний музей науки</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Подивіться, як наші учні досліджують експериментальну фізику у Празі.</p>
            </div>
            <div className="p-3.5 pt-0 text-[10px] font-black text-blue-700 flex items-center gap-1">
              Читати звіт <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Card 2 */}
          <a href="https://www.uzhnu.edu.ua/uk/news/kolektiv-kafedri-teIb-uzhnu-prodovzhuye-realizuvati-mizhnarodni.htm" target="_blank" rel="noopener noreferrer" className="group bg-slate-50 border border-slate-200/70 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between">
            <div className="aspect-video relative bg-slate-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=250" alt="TEIB Labs" className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              <span className="absolute top-2 left-2 text-[8px] font-black uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 shadow-xs">Лабораторія</span>
            </div>
            <div className="p-3.5 space-y-2">
              <h5 className="text-xs font-black text-[#1e3a8a] group-hover:text-amber-500 leading-tight transition-colors">Лабораторії кафедри ТЕІБ</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Розгортання унікальних вимірювальних стендів та мікропроцесорної автоматизації.</p>
            </div>
            <div className="p-3.5 pt-0 text-[10px] font-black text-blue-700 flex items-center gap-1">
              Читати звіт <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Card 3 */}
          <a href="https://www.uzhnu.edu.ua/en/cat/projects-phys_trans" target="_blank" rel="noopener noreferrer" className="group bg-slate-50 border border-slate-200/70 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between">
            <div className="aspect-video relative bg-slate-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=250" alt="Charles" className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              <span className="absolute top-2 left-2 text-[8px] font-black uppercase px-2 py-0.5 rounded bg-indigo-100 text-[#1e3a8a] shadow-xs">Університет</span>
            </div>
            <div className="p-3.5 space-y-2">
              <h5 className="text-xs font-black text-[#1e3a8a] group-hover:text-amber-500 leading-tight transition-colors">Карлів університет</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Співпраця з провідними чеськими викладачами над програмою неформальної фізики.</p>
            </div>
            <div className="p-3.5 pt-0 text-[10px] font-black text-blue-700 flex items-center gap-1">
              До сайту <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Card 4 */}
          <a href="https://www.visegradfund.org/" target="_blank" rel="noopener noreferrer" className="group bg-slate-50 border border-slate-200/70 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between">
            <div className="aspect-video relative bg-slate-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=250" alt="V4" className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              <span className="absolute top-2 left-2 text-[8px] font-black uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-750 shadow-xs">Грант</span>
            </div>
            <div className="p-3.5 space-y-2">
              <h5 className="text-xs font-black text-[#1e3a8a] group-hover:text-amber-500 leading-tight transition-colors">Досвід країн V4</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Вивчення практичного та змагального досвіду країн Вишеградської четвірки.</p>
            </div>
            <div className="p-3.5 pt-0 text-[10px] font-black text-blue-700 flex items-center gap-1">
              До сайту <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>
        </div>
      </section>

      {/* Physics Tournaments Block */}
      <section className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 mb-1 text-amber-500">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span className="text-xs font-black uppercase tracking-wider text-amber-600">🏆 Фізичні турніри</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Командні змагання для старшокласників</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Міжнародні турніри з фізики від партнерів проєкту з країн V4, що поєднують неформальне навчання, нестандартні задачі та розвиток навичок командної роботи.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Tournament 1 */}
          <div className="bg-[#FFF6EE] border border-transparent rounded-2xl p-5 space-y-4 hover:brightness-[0.98] transition-all flex flex-col justify-between shadow-sm">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black uppercase bg-[#1e3a8a]/10 text-[#1e3a8a] border border-[#1e3a8a]/20 px-2 py-0.5 rounded-md">International</span>
                <span className="text-[10px] text-slate-400 font-extrabold flex items-center gap-1">Ужгород</span>
              </div>
              <div className="flex items-center gap-2 py-1 text-left">
                <div className="h-6 w-6 bg-[#f97316] text-white rounded-md flex items-center justify-center font-bold text-xs select-none">N</div>
                <h4 className="font-extrabold text-slate-950 text-[18px] leading-none">Náboj Physics</h4>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                Турнір, що об'єднує старшокласників багатьох європейських країн навколо цікавих задач з фізики, розроблених студентами Університету Коменського в Братиславі
              </p>
            </div>
            <a href="https://physics.naboj.org/ua/uk/" target="_blank" rel="noopener noreferrer" className="w-full text-center inline-flex items-center justify-center gap-1 py-2.5 bg-slate-950 hover:bg-black text-white text-xs font-black rounded-xl transition-colors cursor-pointer mt-4">
              <span>Дізнатись більше</span> <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Tournament 2 */}
          <div className="bg-[#E6060D] border border-transparent rounded-2xl p-5 space-y-4 hover:brightness-[1.03] transition-all flex flex-col justify-between text-white shadow-sm shadow-[#E6060D]/10">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black uppercase bg-white/20 text-white border border-white/25 px-2 py-0.5 rounded-md">European</span>
                <span className="text-[10px] text-red-100 font-extrabold flex items-center gap-1">Прага</span>
              </div>
              <div className="flex items-center gap-2 py-1 text-left">
                <div className="h-6 w-6 bg-white text-[#E6060D] rounded-md flex items-center justify-center font-bold text-xs select-none">F</div>
                <h4 className="font-extrabold text-white text-[18px] leading-none">Fyziklani</h4>
              </div>
              <p className="text-[11px] text-red-50/95 leading-relaxed font-semibold">
                Тригодинний міжнародний турнір для старшокласників із швидкого розв'язування фізичних задач від студенської організації Карлового університету FYKOS
              </p>
            </div>
            <a href="https://fyziklani.org/" target="_blank" rel="noopener noreferrer" className="w-full text-center inline-flex items-center justify-center gap-1 py-2.5 bg-slate-950 hover:bg-black text-white text-xs font-black rounded-xl transition-colors cursor-pointer mt-4">
              <span>Дізнатись більше</span> <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Tournament 3 */}
          <div className="bg-[#00AE6B] border border-transparent rounded-2xl p-5 space-y-4 hover:brightness-[1.03] transition-all flex flex-col justify-between text-white shadow-sm shadow-[#00AE6B]/10">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black uppercase bg-white/20 text-white border border-white/25 px-2 py-0.5 rounded-md">International</span>
                <span className="text-[10px] text-emerald-100 font-extrabold flex items-center gap-1">Online</span>
              </div>
              <div className="flex items-center gap-2 py-1 text-left">
                <div className="h-6 w-6 bg-white text-[#00AE6B] rounded-md flex items-center justify-center font-bold text-xs select-none">P</div>
                <h4 className="font-extrabold text-white text-[18px] leading-none">Physics Brawl</h4>
              </div>
              <p className="text-[11px] text-emerald-50/95 leading-relaxed font-semibold">
                Щорічний міжнародний фізичний онлайн-марафон від FYKOS, що збирає учнівські команди з понад 70 країн світу навколо складних задач та нестандартних рішень
              </p>
            </div>
            <a href="https://physicsbrawl.org/" target="_blank" rel="noopener noreferrer" className="w-full text-center inline-flex items-center justify-center gap-1 py-2.5 bg-slate-950 hover:bg-black text-white text-xs font-black rounded-xl transition-colors cursor-pointer mt-4">
              <span>Дізнатись більше</span> <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Calendar Opportunities Timeline */}
      <section id="opportunities" className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6 scroll-mt-20">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-emerald-600 mb-1">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-black uppercase tracking-wider">КАЛЕНДАР МАЙБУТНІХ ПОДІЙ</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Відкриті можливості</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Долучайтеся до спільноти Learning Hub «Charge of Physics» через освітні екскурсії, інформаційні дні, фізичні турніри, STEM-заходи та міжнародні ініціативи з неформальної освіти.
          </p>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/60 rounded-2xl p-6">
          <div className="relative border-l-2 border-dashed border-emerald-400 pl-6 ml-3 space-y-8">
            {OPPORTUNITIES.map((opp) => (
              <div key={opp.id} className="relative group">
                <span className="absolute -left-[32px] top-1.5 w-4 h-4 bg-emerald-600 border-4 border-white rounded-full group-hover:scale-125 transition-all shadow-xs"></span>
                <div 
                  onClick={() => onOpenOpportunity(opp)}
                  className="bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs group-hover:border-emerald-400 transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#1e3a8a] bg-blue-50/60 border border-blue-100/60 px-2.5 py-1 rounded-md">{opp.date}</span>
                    <div className="flex gap-1 flex-wrap">
                      {opp.audiences.map((aud) => (
                        <span 
                          key={aud}
                          className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                            aud === 'учні' || aud === 'абітурієнти' || aud === 'старшокласники'
                              ? 'text-emerald-700 bg-emerald-50 border border-emerald-100'
                              : aud === 'вчителі'
                              ? 'text-purple-700 bg-purple-50 border border-purple-100'
                              : 'text-blue-700 bg-blue-50 border border-blue-100'
                          }`}
                        >
                          {aud}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h4 className="text-sm font-black text-slate-900 mt-2 group-hover:text-blue-700 transition-all">{opp.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{opp.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Chronology */}
      <section className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-blue-900 mb-1">
            <History className="w-5 h-5 text-blue-700" />
            <span className="text-xs font-black uppercase tracking-wider">Розвиток проєкту</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Хронологія та результати хабу</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ключові віхи розвитку від заснування хабу та нашої фізичної неформальної ініціативи.
          </p>
        </div>

        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 overflow-x-auto custom-scrollbar">
          <div className="flex gap-4 min-w-[720px] relative py-2">
            <div className="absolute h-0.5 bg-blue-200 left-8 right-8 top-[38px] z-0"></div>
            
            {TIMELINE_EVENTS.map((evt) => (
              <div key={evt.id} className="flex-1 space-y-3 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#1e3a8a] border-4 border-white text-white rounded-full flex items-center justify-center text-[8px] font-bold shadow-xs">
                    {evt.step}
                  </div>
                  <span className="text-[9px] font-mono text-blue-700 font-extrabold uppercase">{evt.date}</span>
                </div>
                <div 
                  onClick={() => onOpenTimelineEvent(evt)}
                  className="bg-white p-3 rounded-xl border border-slate-200 shadow-3xs cursor-pointer text-left hover:border-[#1e3a8a] transition-all"
                >
                  <h5 className="text-xs font-extrabold text-slate-900 truncate">{evt.title}</h5>
                  <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5 leading-normal">{evt.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Library Downloads */}
      <section id="library-anchor" className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-blue-900 mb-1">
            <Library className="w-5 h-5 text-[#1e3a8a]" />
            <span className="text-xs font-black uppercase tracking-wider">Матеріали & Корисності</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Медіатека хабу</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Безкоштовний доступ до перевіреної методичної літератури, розгорнутих PDF посібників та корисних інтерактивних симуляцій.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/50 rounded-2xl hover:border-blue-300 hover:shadow-3xs transition-all text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
                <BookOpenCheck className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900 uppercase">Олімпіадний путівник ТЕІБ</h5>
                <p className="text-[9px] text-slate-400 font-extrabold">Збірка задач високої логічності (PDF)</p>
              </div>
            </div>
            <button 
              onClick={() => handleDownload('Олімпіадний путівник ТЕІБ.pdf')} 
              className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-[#1e3a8a] border border-transparent hover:border-slate-200 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/50 rounded-2xl hover:border-emerald-300 hover:shadow-3xs transition-all text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-750 rounded-xl flex items-center justify-center shrink-0">
                <FileVideo className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900 uppercase">Посібник «Позитивний заряд»</h5>
                <p className="text-[9px] text-slate-400 font-extrabold">Методичні розробки неформальної освіти (PDF)</p>
              </div>
            </div>
            <button 
              onClick={() => handleDownload('Посібник Позитивний заряд.pdf')} 
              className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-emerald-700 border border-transparent hover:border-slate-200 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PHET simulations toggle panel */}
        <div className="pt-2">
          <button 
            onClick={() => setShowSimulations(!showSimulations)} 
            className="w-full text-left p-4 bg-emerald-50/50 border border-emerald-150 rounded-2xl flex items-center justify-between text-emerald-800 hover:bg-emerald-50 transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white border border-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 group-hover:scale-105 transition-transform shadow-3xs">
                <Network className="w-4.5 h-4.5" />
              </div>
              <div>
                <h5 className="text-xs font-black uppercase text-slate-800 leading-none">Корисні інтерактивні посилання</h5>
                <p className="text-[10px] text-slate-500 mt-1.5 leading-none">Клікніть для списку рекомендованих цифрових фізичних кабінетів</p>
              </div>
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showSimulations ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          
          {showSimulations && (
            <div className="p-5 bg-slate-50 border border-slate-200/50 rounded-b-2xl -mt-2.5 border-t-0 space-y-3 shadow-inner">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Перевірені зовнішні посилання:</p>
              <a href="https://phet.colorado.edu/uk/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-xs text-blue-700 hover:underline bg-white p-2.5 rounded-xl border border-slate-100 group shadow-3xs text-left">
                <span className="font-bold">PhET: Віртуальні інтерактивні симуляції з фізики (Колорадо)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-900 transition-colors" />
              </a>
              <a href="https://physics.naboj.org/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-xs text-blue-700 hover:underline bg-white p-2.5 rounded-xl border border-slate-100 group shadow-3xs text-left">
                <span className="font-bold">Офіційний архів змагань Náboj Physics</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-900 transition-colors" />
              </a>
              <a href="https://fykos.org/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-xs text-blue-700 hover:underline bg-white p-2.5 rounded-xl border border-slate-100 group shadow-3xs text-left">
                <span className="font-bold">Співтовариство FYKOS: бази та розв`язання задач</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-900 transition-colors" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Statistics Block */}
      <section id="results" className="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6 scroll-mt-20">
        <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-amber-500 mb-1">
              <Activity className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-black uppercase tracking-wider text-amber-600">Ефективність</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Вплив та статистика хабу</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-normal">
              Кількісні результати практичної роботи за підтримки Вишеградського Фонду.
            </p>
          </div>
          
          <a href="https://www.visegradfund.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-slate-900 text-white hover:bg-slate-800 text-[10px] font-black uppercase px-3 py-1.5 rounded-md transition-all">
            <span>Visegrad Fund</span> <ArrowUpRight className="w-3 h-3 text-amber-300" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl hover:border-blue-200 hover:bg-white transition-all">
            <h4 className="text-3xl font-black text-blue-900">300+</h4>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">залучено учнів</p>
          </div>
          <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl hover:border-emerald-250 hover:bg-white transition-all">
            <h4 className="text-3xl font-black text-emerald-600">100+</h4>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">залучено вчителів</p>
          </div>
          <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl hover:border-amber-250 hover:bg-white transition-all">
            <h4 className="text-3xl font-black text-amber-500">18+</h4>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">команд-учасників Náboj</p>
          </div>
          <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl hover:border-purple-250 hover:bg-white transition-all">
            <h4 className="text-3xl font-black text-rose-600">3 V4 + UA</h4>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Вишеград + Україна</p>
          </div>
        </div>
      </section>

    </div>
  );
}
