import React, { useState } from 'react';
import Header from './components/Header';
import VisegradBanner from './components/VisegradBanner';
import Sidebar from './components/Sidebar';
import HubView from './components/HubView';
import NewsView from './components/NewsView';
import Modals from './components/Modals';
import { Opportunity, TimelineEvent } from './types';
import { NEWS_ARTICLE, NEWS_ARTICLE_2, LECTURES, OPPORTUNITIES, SHORTS, SIDEBAR_NEWS, TIMELINE_EVENTS } from './data';

// Helper to produce pristine single-file HTML for the user
const generateStaticHTML = () => {
  return `<!DOCTYPE html>
<html lang="uk" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Позитивний заряд фізики: вивчаємо досвід країн V4 у неформальній освіті</title>
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Lucide Icons Library -->
    <script src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js"></script>

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    },
                    colors: {
                        brand: {
                            50: '#eff6ff',
                            100: '#dbeafe',
                            200: '#bfdbfe',
                            300: '#93c5fd',
                            400: '#60a5fa',
                            500: '#3b82f6',
                            600: '#2563eb',
                            700: '#1d4ed8',
                            800: '#1e40af',
                            900: '#1e3a8a',
                        }
                    }
                }
            }
        }
    </script>

    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 5px;
            height: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
        .scrollbar-none::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-none {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900 leading-normal">

    <!-- Toast Notifications -->
    <div id="toast-container" class="fixed top-5 left-1/2 -translate-x-1/2 z-[100] space-y-2 pointer-events-none"></div>

    <!-- Sticky Header -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs px-4 md:px-8 py-3.5">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="flex items-center gap-3">
                <img src="./teib_logo.svg" alt="ТЕІБ ЛОГО" class="w-10 h-10 object-contain">
                <div>
                    <h1 class="font-extrabold text-[#1e3a8a] text-sm leading-tight uppercase tracking-tight">Кафедра ТЕІБ</h1>
                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ужгородський національний університет</p>
                </div>
            </div>
            
            <div class="text-xs font-black uppercase text-[#1e3a8a] bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-xl">
                Новинна публікація проєкту V4
            </div>
        </div>
    </header>

    <!-- Main Container -->
    <div class="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-6">

        <!-- Visegrad Banner -->
        <div class="bg-slate-900 text-white rounded-3xl p-5 md:p-6 border border-slate-800 shadow-lg relative overflow-hidden">
            <div class="absolute -right-10 -bottom-10 w-44 h-44 bg-blue-600/10 blur-2xl rounded-full"></div>
            <div class="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-center sm:text-left">
                <div class="flex flex-col sm:flex-row items-center gap-4">
                    <!-- Elegant Visegrad Logo from file -->
                    <div class="flex items-center justify-center flex-shrink-0" style="width: 225px; height: 96px;">
                        <img src="VF_logo.png" alt="Visegrad Fund Logo" class="max-w-full max-h-full object-contain hover:opacity-90 transition-opacity" referrerpolicy="no-referrer">
                    </div>
                    <div class="space-y-2 flex-1">
                        <span class="font-black text-amber-300 text-[10px] sm:text-xs uppercase tracking-widest block text-center">
                            ЗА ПІДТРИМКИ INTERNATIONAL VISEGRAD FUND
                        </span>
                        <p class="text-slate-300 text-[11.5px] sm:text-xs font-medium leading-relaxed text-left bg-slate-950/20 p-2.5 rounded-xl border border-slate-800/50">
                            Міжнародний проєкт “The Positive Charge of Physics Transfer by Non-Formal V4–Ukraine Learning” реалізується на кафедрі ТЕІБ у межах програми Visegrad+ Grants (ID 22510354)
                        </p>
                    </div>
                </div>
                <a href="https://www.uzhnu.edu.ua/en/cat/projects-phys_trans" target="_blank" rel="noopener noreferrer" class="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-md hover:shadow-brand-600/30 whitespace-nowrap cursor-pointer">
                    Детальніше
                </a>
            </div>
        </div>

        <!-- 2 Column Layout Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <!-- LEFT COLUMN: News Content (75%) -->
            <main class="lg:col-span-9 space-y-8">
                
                <article class="bg-white rounded-3xl border border-slate-200/60 p-6 sm:p-8 md:p-10 shadow-xs space-y-6">
                    <div class="space-y-4">
                        <div class="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500">
                            <span class="flex items-center gap-1.5 bg-blue-50 text-[#1e3a8a] px-3 py-1 rounded-full uppercase text-[10px] tracking-wider font-black">
                                Міжнародний Проєкт
                            </span>
                            <span class="flex items-center gap-1.5">
                                <i data-lucide="calendar" class="w-4 h-4 text-slate-400"></i>
                                <span>31 Серпня 2025</span>
                            </span>
                            <span class="flex items-center gap-1.5">
                                <i data-lucide="user" class="w-4 h-4 text-slate-400"></i>
                                <span>Кафедра ТЕІБ УжНУ</span>
                            </span>
                        </div>

                        <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tight text-left">
                            Позитивний заряд фізики: вивчаємо досвід країн V4 у неформальній освіті
                        </h2>

                        <p class="text-sm sm:text-base text-slate-650 font-semibold leading-relaxed border-l-4 border-[#1e3a8a] pl-4 italic text-left">
                            У серпні 2025 року робоча група міжнародного проєкту «The Positive Charge of Physics Transfer by Non-Formal V4–Ukraine Learning», що реалізується Ужгородським національним університетом за підтримки Міжнародного Вишеградського фонду, успішно завершила перший етап проєкту, а саме Capacity-Building Program for the Project Team.
                        </p>
                    </div>

                    <!-- News body sections -->
                    <div class="space-y-8 pt-4">
                        
                        <!-- Page 1 -->
                        <div class="space-y-4 border-t border-slate-100 pt-6 text-left">
                            <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <span class="w-2.5 h-2.5 bg-[#1e3a8a] rounded-sm shrink-0"></span>
                                <span>Координаційна зустріч партнерів проєкту в Братиславі</span>
                            </h3>
                            <div class="flex flex-col lg:flex-row gap-6 items-start">
                                <div class="flex-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                                    Робочу групу очолює завідувач кафедри твердотільної електроніки та інформаційної безпеки УжНУ Василь РІЗАК — доктор фізико-математичних наук, професор, Заслужений діяч науки і техніки України, член Американського фізичного товариства, голова Закарпатського відділення Українського фізичного товариства, академік та керівник Закарпатського осередку Академії технологічних наук України. До складу команди також увійшли викладачі, аспіранти та студенти кафедри ТЕІБ, які працюють над впровадженням в Україні кращих практик неформальної фізичної освіти та організацією міжнародних учнівських турнірів з фізики. Програма підготовки передбачала серію навчальних візитів та онлайн-зустрічей із партнерськими організаціями, вивчення досвіду країн Вишеградської четвірки у сфері неформальної освіти, фізичних змагань та STEM-ініціатив, а також координацію подальших спільних заходів із партнерами зі Словаччини, Чехії та Польщі.
                                </div>
                                <div class="w-full lg:w-[280px] shrink-0 space-y-2">
                                    <div class="aspect-4/3 bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden relative shadow-3xs">
                                        <img src="./Photo_news/Photo1.jpg" alt="Photo 1" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=400'">
                                    </div>
                                    <p class="text-[10px] text-slate-400 font-bold leading-snug italic text-center">Координаційна зустріч партнерів проєкту в Братиславі</p>
                                </div>
                            </div>
                        </div>

                        <!-- Page 2 -->
                        <div class="space-y-4 border-t border-slate-100 pt-6 text-left">
                            <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <span class="w-2.5 h-2.5 bg-[#1e3a8a] rounded-sm shrink-0"></span>
                                <span>Презентація проєкту в Університеті Коменського</span>
                            </h3>
                            <div class="flex flex-col lg:flex-row gap-6 items-start">
                                <div class="flex-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                                    Під час візиту до Університету Коменського в Братиславі команда проєкту проаналізувала правила та формат міжнародного турніру Náboj Physics, обговорила можливості адаптації конкурсу до українських умов, зокрема з урахуванням вимог безпеки під час воєнного стану, а також вивчила технічні аспекти організації змагань і роботи онлайн-платформи турніру. Окрему увагу було приділено підготовці промоційних матеріалів для першого проведення Náboj Physics в Ужгороді, участі в розробці та тестуванні турнірних задач, а також ознайомленню з діяльністю Fyzikálny Korešpondenčný Seminár, Physics Camps та Akadémia Trojstenu як успішними прикладами неформальної освіти для молоді. Під час зустрічі доцент кафедри ТЕІБ Олександр ЧОБАЛЬ представив команду УжНУ та основні завдання проєкту, calendar реалізації заходів та перспективи розвитку Learning Hub «Charge of Physics» як осередку неформальної фізичної освіти в Україні.
                                </div>
                                <div class="w-full lg:w-[280px] shrink-0 space-y-2">
                                    <div class="aspect-4/3 bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                                        <img src="./Photo_news/Photo2.jpg" alt="Photo 2" class="w-full h-full object-cover object-bottom" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400'">
                                    </div>
                                    <p class="text-[10px] text-slate-400 font-bold leading-snug italic text-center">Презентація проєкту в Університеті Коменського</p>
                                </div>
                            </div>
                        </div>

                        <!-- Page 3 -->
                        <div class="space-y-4 border-t border-slate-100 pt-6 text-left">
                            <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <span class="w-2.5 h-2.5 bg-[#1e3a8a] rounded-sm shrink-0"></span>
                                <span>Обговорення спільних наукових досліджень в Університеті Шафарика</span>
                            </h3>
                            <div class="flex flex-col lg:flex-row gap-6 items-start">
                                <div class="flex-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                                    Наступним етапом стала науково-освітня програма на факультеті природничих наук Університету Шафарика в Кошице, де українська команда зустрілася із заступником декана doc. RNDr. Marián Kireš, PhD. Під час візиту особливу увагу було приділено використанню концепції Future Classroom Lab (FCL), впровадженню blended learning у неформальну фізичну освіту, методиці підготовки учнів до фізичних турнірів, залученню студентів і аспірантів до організації шкільних наукових змагань, а також модернізації освітніх програм з дидактики фізики.
                                </div>
                                <div class="w-full lg:w-[280px] shrink-0 space-y-2">
                                    <div class="aspect-4/3 bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                                        <img src="./Photo_news/Photo3.jpg" alt="Photo 3" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=400'">
                                    </div>
                                    <p class="text-[10px] text-slate-400 font-bold leading-snug italic text-center">Обговорення спільних наукових досліджень в Університеті Шафарика</p>
                                </div>
                            </div>
                        </div>

                        <!-- Page 4 -->
                        <div class="space-y-4 border-t border-slate-100 pt-6 text-left">
                            <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <span class="w-2.5 h-2.5 bg-[#1e3a8a] rounded-sm shrink-0"></span>
                                <span>Онлайн-навчання партнерів проєкту з України, Польщі та Словаччини</span>
                            </h3>
                            <div class="flex flex-col lg:flex-row gap-6 items-start">
                                <div class="flex-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                                    У межах реалізації Output 1 відбулася також онлайн-зустріч робочої групи проєкту та студентського активу кафедри ТЕІБ із авторами турнірних задач, що належать до студентської організації Trojsten та представниками Гданської політехніки, першого польського організатора турніру Náboj Physics. Під час зустрічі партнери поділилися досвідом адаптації турнірних задач для польських школярів, а також обговорили організаційні питання проведення першого Náboj Physics в Ужгороді. Окрему увагу приділили перспективам спільних наукових досліджень, залучення молоді до неформальної освіти та можливості подальшої співпраці між студентськими спільнотами України, Польщі та Словаччини, участі у міжнародних конференціях, підготовці наукових публікацій та навчальних матеріалів.
                                </div>
                                <div class="w-full lg:w-[280px] shrink-0 space-y-2">
                                    <div class="aspect-4/3 bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                                        <img src="./Photo_news/Photo4.jpg" alt="Photo 4" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400'">
                                    </div>
                                    <p class="text-[10px] text-slate-400 font-bold leading-snug italic text-center">Онлайн-навчання партнерів проєкту з України, Польщі та Словаччини</p>
                                </div>
                            </div>
                        </div>

                        <!-- Page 5 -->
                        <div class="space-y-4 border-t border-slate-100 pt-6 text-left">
                            <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <span class="w-2.5 h-2.5 bg-[#1e3a8a] rounded-sm shrink-0"></span>
                                <span>Робоча зустріч із продеканом PF UPJŠ v Košiciach, doc. RNDr. Marián Kireš, PhD</span>
                            </h3>
                            <div class="flex flex-col lg:flex-row gap-6 items-start">
                                <div class="flex-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                                    Реалізація Output 1 стала важливим кроком у перенесенні найкращих практик країн Вишеградської четвірки до українського освітнього середовища та формуванні нової спільноти організаторів фізичних турнірів в Україні. Отриманий досвід стане основою для проведення міжнародного командного турніру з фізики Náboj Physics в Ужгороді, створення навчальних матеріалів для організаторів фізичних змагань в Україні та розвитку Learning Hub «Charge of Physics» як відкритої платформи неформальної фізичної освіти для учнів, студентів і вчителів.
                                </div>
                                <div class="w-full lg:w-[280px] shrink-0 space-y-2">
                                    <div class="aspect-4/3 bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                                        <img src="./Photo_news/Photo5.jpg" alt="Photo 5" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=400'">
                                    </div>
                                    <p class="text-[10px] text-slate-400 font-bold leading-snug italic text-center">Робоча зустріч із продеканом PF UPJŠ v Košiciach, doc. RNDr. Marián Kireš, PhD</p>
                                </div>
                            </div>

                            <!-- Embedded slider carousel under the last page/section of text -->
                            <div class="pt-4 space-y-4">
                                <p class="text-xs sm:text-sm text-slate-650 italic font-bold">
                                    Більше фото тут:
                                </p>

                                <!-- EMBEDDED PHOTO SCROLLER SLIDER -->
                                <div class="bg-slate-50 border border-slate-200 rounded-3xl p-4 sm:p-6 space-y-5 shadow-3xs">
                                    <!-- Main large center photo -->
                                    <div class="relative aspect-[16/9] w-full max-w-3xl mx-auto bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/85 group shadow-md">
                                        <img id="gallery-scroller-img" src="./Add_photo/1.jpg" alt="Active photo" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800'">
                                        
                                        <!-- Navigation -->
                                        <button onclick="changeSliderSlide(-1)" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>
                                        <button onclick="changeSliderSlide(1)" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>
                                    </div>

                                    <!-- Slider Thumbnails Row (Single row, scrollable under photo) -->
                                    <div class="flex items-center justify-start md:justify-center gap-2 pt-1 overflow-x-auto flex-nowrap scrollbar-none max-w-3xl mx-auto py-1 custom-scrollbar">
                                        <button onclick="selectSliderPhoto(0)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-[#1e3a8a] scale-105 opacity-100 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/1.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(1)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/2.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(2)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/3.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(3)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/4.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(4)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/5.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(5)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/6.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(6)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/7.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(7)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/8.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(8)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/9.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(9)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/10.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                        <button onclick="selectSliderPhoto(10)" class="gallery-thumb-btn w-16 h-12 rounded-xl border-2 border-slate-200 opacity-60 overflow-hidden transition-all duration-200 cursor-pointer shrink-0">
                                            <img src="./Add_photo/11.jpg" alt="Thumbnail" class="w-full h-full object-cover">
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <!-- Social share block -->
                    <div class="pt-6 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div class="flex items-center gap-2 text-slate-900 font-extrabold text-xs uppercase tracking-widest">
                            <i data-lucide="share-2" class="w-4 h-4 text-blue-600"></i>
                            <span>Поділитися публікацією:</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <button onclick="window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href), '_blank', 'width=600,height=450')" class="p-2.5 bg-[#1877f2] hover:bg-[#1565cd] text-white rounded-xl shadow-md cursor-pointer"><i data-lucide="facebook" class="w-4.5 h-4.5"></i></button>
                            <button onclick="window.open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(window.location.href), '_blank', 'width=600,height=450')" class="p-2.5 bg-slate-900 hover:bg-black text-white rounded-xl shadow-md cursor-pointer"><i data-lucide="twitter" class="w-4.5 h-4.5"></i></button>
                            <button onclick="window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(window.location.href), '_blank', 'width=600,height=450')" class="p-2.5 bg-[#0077b5] hover:bg-[#00598a] text-white rounded-xl shadow-md cursor-pointer"><i data-lucide="linkedin" class="w-4.5 h-4.5"></i></button>
                            <button onclick="navigator.clipboard.writeText(window.location.href); alert('Посилання скопійовано у буфер!')" class="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-250 rounded-xl cursor-pointer"><i data-lucide="copy" class="w-4.5 h-4.5"></i></button>
                        </div>
                    </div>
                </article>

            </main>

            <!-- RIGHT COLUMN: Sidebar (25%) -->
            <aside class="lg:col-span-3 space-y-6 text-left">
                <div class="bg-white border border-slate-200/70 rounded-3xl p-5 sm:p-6 space-y-5 shadow-3xs">
                    
                    <div class="space-y-2 pb-4 border-b border-slate-150">
                        <h4 class="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                            <i data-lucide="search" class="w-4 h-4 text-[#1e3a8a]"></i> Рубрикатор публікацій
                        </h4>
                        <input type="text" placeholder="Пошук новин..." class="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 outline-none font-medium">
                    </div>

                    <div class="space-y-3">
                        <h4 class="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                            <i data-lucide="newspaper" class="w-4 h-4 text-[#1e3a8a]"></i> Останні новини кафедри
                        </h4>
                        
                        <div class="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                            <div class="flex gap-3 p-1 rounded-xl hover:bg-slate-50 cursor-pointer">
                                <div class="w-9 h-9 bg-blue-50 text-[#1e3a8a] rounded-lg flex items-center justify-center shrink-0"><i data-lucide="trophy" class="w-4 h-4"></i></div>
                                <div>
                                    <h5 class="font-bold text-xs text-[#1e3a8a] truncate">Поїздка до Праги Fyziklání</h5>
                                    <p class="text-[10px] text-slate-500 line-clamp-1">Здобуто призові європейські місця за координації партнерів України.</p>
                                </div>
                            </div>
                            <div class="flex gap-3 p-1 rounded-xl hover:bg-slate-50 cursor-pointer">
                                <div class="w-9 h-9 bg-emerald-50 text-emerald-800 rounded-lg flex items-center justify-center shrink-0"><i data-lucide="sparkles" class="w-4 h-4"></i></div>
                                <div>
                                    <h5 class="font-bold text-xs text-[#1e3a8a] truncate">Впровадження неформальних методик</h5>
                                    <p class="text-[10px] text-slate-500 line-clamp-1">Понад 20 ліцеїв країни приєдналися для оновлення експериментів у класах.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-2.5 pt-3 border-t border-slate-100">
                        <h4 class="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                            <i data-lucide="facebook" class="w-4 h-4 text-blue-600"></i> Facebook Стрічка Хабу
                        </h4>
                        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                            <p class="text-[10px] text-slate-500 italic text-left">Залишайтеся на зв'язку! Отримуйте анонси турнірів Náboj, дати відвідин лабораторій УжНУ.</p>
                        </div>
                    </div>
                </div>
            </aside>

        </div>
    </div>

    <!-- Footer -->
    <footer class="bg-slate-900 text-white border-t border-slate-800 py-12 px-4 md:px-8 mt-16 text-xs text-slate-400">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-blue-800 rounded flex items-center justify-center text-white font-bold">⚡</div>
                <div>
                    <p class="font-bold text-slate-200">Освітній Хаб ТЕІБ УжНУ</p>
                    <p class="text-[10px]">© 2026. Проєкт виконується за підтримки International Visegrad Fund</p>
                </div>
            </div>
        </div>
    </footer>

    <!-- JS Slider Logic -->
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        const photos = [
            { src: './Add_photo/1.jpg', fallback: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800', title: 'STEM-експерименти у партнерських ліцеях', desc: 'Учні ліцею досліджують закони оптичного заломлення та світловодів під керівництвом викладачів.' },
            { src: './Add_photo/2.jpg', fallback: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800', title: 'Робочий візит до Братислави', desc: 'Обговорення з розробниками Trojsten нових завдань для майбутнього турніру Náboj Physics в Україні.' },
            { src: './Add_photo/3.jpg', fallback: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800', title: 'Практичний STEM-семінар для вчителів', desc: 'Педагоги Закарпаття опановують сучасні цифрові лабораторії та методики змішаного навчання.' },
            { src: './Add_photo/4.jpg', fallback: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800', title: 'Онлайн-трансляція наукового вебінару', desc: 'Міжнародна координаційна зустріч щодо адаптації європейських змагальних форматів.' },
            { src: './Add_photo/5.jpg', fallback: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800', title: 'Спільна прес-конференція партнерів V4', desc: 'Презентація перших результатів проєкту та підписання меморандумів про партнерство з громадами.' },
            { src: './Add_photo/6.jpg', fallback: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800', title: 'Презентація посібника «Позитивний заряд фізики»', desc: 'Методичний посібник для вчителів передано представникам опорних шкіл області.' },
            { src: './Add_photo/7.jpg', fallback: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800', title: 'Інтерактивні досліди у музеї науки', desc: 'Учні опорних шкіл вивчають механіку та акустику через безпосередню взаємодію з експонатами.' },
            { src: './Add_photo/8.jpg', fallback: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', title: 'Лабораторний STEM-практикум на ТЕІБ', desc: 'Студенти та аспіранти кафедри демонструють мікроконтролерні системи автоматизації фізичного експерименту.' },
            { src: './Add_photo/9.jpg', fallback: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800', title: 'Круглий стіл з розвитку неформальної освіти', desc: 'Вчителі та науковці обговорюють інтеграцію неформальних STEM-активностей у шкільну програму.' },
            { src: './Add_photo/10.jpg', fallback: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800', title: 'Учасники та координатори проєкту', desc: 'Спільне фото робочої групи проєкту кафедри ТЕІБ, студентів та запрошених лекторів.' },
            { src: './Add_photo/11.jpg', fallback: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800', title: 'Робоча зустріч партнерів проєкту в Кошице', desc: 'Спільна робота над матеріалами та навчальними програмами хабу неформальної освіти.' }
        ];

        let currentIndex = 0;

        window.selectSliderPhoto = function(idx) {
            currentIndex = idx;
            const img = document.getElementById('gallery-scroller-img');
            const item = photos[currentIndex];
            img.src = item.src;
            img.onerror = () => { img.src = item.fallback; };
            
            // Update active state of thumbnails
            const buttons = document.querySelectorAll('.gallery-thumb-btn');
            buttons.forEach((btn, i) => {
                if (i === currentIndex) {
                    btn.classList.remove('border-slate-200', 'opacity-60');
                    btn.classList.add('border-[#1e3a8a]', 'scale-105', 'opacity-100');
                } else {
                    btn.classList.remove('border-[#1e3a8a]', 'scale-105', 'opacity-100');
                    btn.classList.add('border-slate-200', 'opacity-60');
                }
            });
        }

        window.changeSliderSlide = function(offset) {
            currentIndex = (currentIndex + offset + photos.length) % photos.length;
            selectSliderPhoto(currentIndex);
        }
    </script>
</body>
</html>
`;
};

export default function App() {
  const [currentView, setCurrentView] = useState<'hub' | 'news' | 'news2'>('news2'); // Start directly with the new Náboj Physics news page!
  const [activeModal, setActiveModal] = useState<'video' | 'gallery' | 'timeline' | 'code' | null>(null);
  
  const [videoData, setVideoData] = useState<{ title: string; speaker: string; youtubeId: string } | null>(null);
  const [galleryData, setGalleryData] = useState<{ src: string; title: string; description: string; index: number; total: number } | null>(null);
  const [timelineData, setTimelineData] = useState<TimelineEvent | Opportunity | null>(null);
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([]);

  const triggerToast = (message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const handleOpenVideo = (title: string, speaker: string, youtubeId: string) => {
    setVideoData({ title, speaker, youtubeId });
    setActiveModal('video');
    triggerToast(`Відкриття програвача: ${title}`);
  };

  const handleOpenPhoto = (src: string, title: string, description: string, index: number) => {
    const activePhotos = currentView === 'news2' ? NEWS_ARTICLE_2.photos : NEWS_ARTICLE.photos;
    setGalleryData({ src, title, description, index, total: activePhotos.length });
    setActiveModal('gallery');
    triggerToast(`Галерея: ${title}`);
  };

  const handleGalleryIndexChange = (offset: number) => {
    if (!galleryData) return;
    const activePhotos = currentView === 'news2' ? NEWS_ARTICLE_2.photos : NEWS_ARTICLE.photos;
    const newIdx = (galleryData.index + offset + activePhotos.length) % activePhotos.length;
    const photo = activePhotos[newIdx];
    setGalleryData({
      src: photo.src,
      title: photo.title,
      description: photo.description,
      index: newIdx,
      total: activePhotos.length
    });
  };

  const handleOpenOpportunity = (opp: Opportunity) => {
    setTimelineData(opp);
    setActiveModal('timeline');
  };

  const handleOpenTimelineEvent = (evt: TimelineEvent) => {
    // Adapter so TimelineEvent aligns with Opportunity structure for Modal display
    const adapted: Opportunity = {
      id: evt.id,
      title: evt.title,
      date: evt.date,
      shortDesc: evt.shortDesc,
      fullDesc: evt.fullDesc,
      audiences: [evt.audience],
      btnText: '',
      btnUrl: ''
    };
    setTimelineData(adapted);
    setActiveModal('timeline');
  };

  const handleSidebarNewsClick = (title: string) => {
    if (title.toLowerCase().includes('праги') || title.toLowerCase().includes('v4')) {
      setCurrentView('news');
      triggerToast('Перехід на повну статтю про досвід країн V4');
    } else if (title.toLowerCase().includes('турнір') || title.toLowerCase().includes('náboj') || title.toLowerCase().includes('набой')) {
      setCurrentView('news2');
      triggerToast('Перехід на статтю про міжнародний турнір Náboj Physics');
    } else {
      triggerToast(`Стаття: "${title}"`);
    }
  };

  const rawHTML = generateStaticHTML();

  return (
    <div className="text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900 leading-normal min-h-screen flex flex-col">
      
      {/* Dynamic Toast Portal */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] space-y-2 pointer-events-none">
        {toasts.map((t) => (
          <div 
            key={t.id}
            className="bg-slate-900 text-white border border-slate-800 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 pointer-events-auto transition-all duration-300 opacity-100 translate-y-0 max-w-sm text-xs font-extrabold border border-slate-750 font-sans"
          >
            <div className="w-4 h-4 rounded-full bg-blue-700 flex items-center justify-center text-[10px]">⚡</div>
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Global Header */}
      <Header 
        currentView={currentView}
        onViewChange={(view) => {
          setCurrentView(view);
          triggerToast(`Відображення: ${view === 'hub' ? 'Головна сторінка' : 'Звіт про досвід країн V4'}`);
        }}
        onOpenCode={() => setActiveModal('code')}
      />

      {/* Main content stage */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex-grow w-full space-y-6">
        
        {/* Integration Alert */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white border border-blue-900 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 bg-white/10 rounded-xl text-amber-300 shrink-0">
              <span className="text-lg">✨</span>
            </div>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider text-amber-300">Адаптовано під сторінку теїб (page_id=1146)</h2>
              <p className="text-[12px] text-slate-200 max-w-3xl mt-0.5 font-medium leading-relaxed">
                Макет організовано за структурою оригінального сайту: <strong>Ліва частина (75% ширини)</strong> — повністю ваш Освітній Хаб або стаття про досвід країн V4, <strong>Права частина (25% ширини)</strong> — постійна колонка новин кафедр і соціальних панелей.
              </p>
            </div>
          </div>
          <button 
            onClick={() => handleCopyLink('https://teib.info/?page_id=1146')}
            className="text-[11px] font-bold text-white hover:text-[#1e3a8a] bg-white/10 hover:bg-white px-3.5 py-2 rounded-lg border border-white/20 transition-all whitespace-nowrap self-start sm:self-center cursor-pointer"
          >
            Копіювати URL сайту
          </button>
        </div>

        {/* Two-Column Grid Setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Main Stream Component (75% width) */}
          <main className="lg:col-span-9 space-y-8">
            {/* Visegrad support banner (75% width, under integration alert) */}
            <VisegradBanner />

            {currentView === 'hub' ? (
              <HubView 
                onPlayVideo={handleOpenVideo}
                onOpenOpportunity={handleOpenOpportunity}
                onOpenTimelineEvent={handleOpenTimelineEvent}
                triggerToast={triggerToast}
              />
            ) : (
              <NewsView 
                article={currentView === 'news' ? NEWS_ARTICLE : NEWS_ARTICLE_2}
                onOpenPhoto={handleOpenPhoto}
                triggerToast={triggerToast}
              />
            )}
          </main>

          {/* Right Sidebar Component (25% width) */}
          <Sidebar 
            onNewsClick={handleSidebarNewsClick}
            triggerToast={triggerToast}
          />

        </div>

      </div>

      {/* Global footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 py-12 px-4 md:px-8 mt-16 text-xs text-slate-400 text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-800 rounded flex items-center justify-center text-white font-bold">
              ⚡
            </div>
            <div>
              <p className="font-bold text-slate-200">Освітній Хаб ТЕІБ УжНУ</p>
              <p className="text-[10px]">© 2026. Проєкт виконується за підтримки International Visegrad Fund</p>
            </div>
          </div>
          <p className="text-center md:text-right max-w-sm text-[10px] leading-relaxed">
            Зміст публікацій відображає позицію авторів та не обов'язково представляє офіційне бачення Міжнародного Вишеградського Фонду.
          </p>
        </div>
      </footer>

      {/* Modals Manager */}
      <Modals 
        activeModal={activeModal}
        onClose={() => { setActiveModal(null); setVideoData(null); setGalleryData(null); setTimelineData(null); }}
        videoData={videoData}
        galleryData={galleryData}
        onGalleryIndexChange={handleGalleryIndexChange}
        timelineData={timelineData}
        rawHTMLCode={rawHTML}
        triggerToast={triggerToast}
      />

    </div>
  );

  function handleCopyLink(url: string) {
    navigator.clipboard.writeText(url);
    triggerToast('Посилання на сайт скопійовано у буфер!');
  }
}
