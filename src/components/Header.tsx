import React from 'react';
import { 
  Scale, 
  MessageSquareText, 
  Home,
  Calculator, 
  LayoutGrid, 
  BookOpen, 
  ExternalLink,
  ShieldAlert,
  Moon,
  Sun,
  Palmtree,
  Briefcase
} from 'lucide-react';
import { UserZone } from '../data/laborRightsData';

export type MainTab = 'home' | 'chat' | 'categories' | 'calculators' | 'laws';

interface HeaderProps {
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  zone: UserZone;
  setZone: (zone: UserZone) => void;
  onOpenDisclaimer: () => void;
  isDark: boolean;
  toggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  zone,
  setZone,
  onOpenDisclaimer,
  isDark,
  toggleDarkMode
}) => {
  return (
    <header className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 sticky top-0 z-30 transition-colors duration-200 shadow-xs" dir="rtl">
      
      {/* Top Bar: Global UI Toggle for Employee vs HR & Payroll Zone */}
      <div className="bg-slate-100/90 dark:bg-slate-950/80 border-b border-slate-200/60 dark:border-slate-800 py-1.5 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          
          <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 hidden sm:inline">
              מצב משתמש:
            </span>
            <div className="inline-flex items-center bg-slate-200/80 dark:bg-slate-800 p-0.5 sm:p-1 rounded-xl border border-slate-300/70 dark:border-slate-700 shadow-2xs w-full sm:w-auto justify-center">
              <button
                type="button"
                onClick={() => setZone('employee')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black transition-all duration-200 cursor-pointer ${
                  zone === 'employee'
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="מעבר לאזור עובדים: הסברים פשוטים, זכויות יומיומיות, ומיקוד באילת"
              >
                <Palmtree className="w-3.5 h-3.5 flex-shrink-0" />
                <span>אזור עובדים</span>
                <span className="text-[9px] px-1 py-0.2 rounded-full bg-slate-900/10 dark:bg-slate-900/30 font-bold hidden md:inline">
                  פשוט ונגיש
                </span>
              </button>

              <button
                type="button"
                onClick={() => setZone('hr')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black transition-all duration-200 cursor-pointer ${
                  zone === 'hr'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="מעבר לאזור משאבי אנוש וחשבות שכר: עומק משפטי, סעיפי הסכם קיבוצי, וחישובי שכר"
              >
                <Briefcase className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="sm:hidden">HR ושכר</span>
                <span className="hidden sm:inline">אזור משאבי אנוש וחשבות שכר</span>
                <span className="text-[9px] px-1 py-0.2 rounded-full bg-white/20 font-bold hidden md:inline">
                  מאגר מלא ומעמיק
                </span>
              </button>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs flex-shrink-0">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
              zone === 'employee'
                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700/60'
                : 'bg-brand-50 dark:bg-brand-950/60 text-brand-800 dark:text-brand-300 border-brand-300 dark:border-brand-700/60'
            }`}>
              <span className="w-2 h-2 rounded-full animate-ping inline-block" style={{ backgroundColor: zone === 'employee' ? '#f59e0b' : '#0284c7' }} />
              {zone === 'employee' ? 'מהדורת עובדים — דגש אילת' : 'מהדורת HR וחשבות — הסכם 2023-2026'}
            </span>
          </div>

        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 min-h-[3.75rem] sm:min-h-[4.5rem] py-2">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group min-w-0 flex-1 xl:flex-none xl:shrink-0" onClick={() => setActiveTab('home')}>
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-md transition-transform duration-200 group-hover:scale-105 flex-shrink-0 ${
              zone === 'employee' 
                ? 'bg-gradient-to-tr from-amber-800 via-amber-700 to-sky-700 shadow-amber-900/20' 
                : 'bg-gradient-to-tr from-brand-700 via-brand-600 to-sky-500 shadow-brand-500/20'
            }`}>
              {zone === 'employee' ? <Palmtree className="w-4 h-4 sm:w-5 sm:h-5" /> : <Scale className="w-4 h-4 sm:w-5 sm:h-5" />}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h1 className="text-xs sm:text-base xl:text-lg font-black text-slate-900 dark:text-white leading-tight truncate sm:whitespace-nowrap">
                  פורטל זכויות עובדי המלונאות
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 text-[10px] font-black rounded-full border border-amber-300 dark:border-amber-700/60 whitespace-nowrap shrink-0">
                  מהדורת אילת
                </span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block whitespace-nowrap">
                Eilat & Israel Hospitality Labor Rights Portal
              </span>
            </div>
          </div>

          {/* Navigation Links (Wide Desktop xl+) */}
          <nav className="hidden xl:flex items-center gap-0.5 bg-slate-100/80 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shrink-0">
            <button
              onClick={() => setActiveTab('chat')}
              title="שאל כל שאלה במלל חופשי וקבל תשובה מיידית"
              className={`flex items-center gap-1.5 px-2.5 2xl:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <MessageSquareText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>שאל שאלה חופשית</span>
            </button>

            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 px-2.5 2xl:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <Home className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />
              <span>דף הבית</span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`flex items-center gap-1.5 px-2.5 2xl:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
              <span>{zone === 'employee' ? 'מדריך הזכויות' : 'מאגר הזכויות'}</span>
            </button>

            <button
              onClick={() => setActiveTab('calculators')}
              className={`flex items-center gap-1.5 px-2.5 2xl:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                activeTab === 'calculators'
                  ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>מחשבוני שכר</span>
            </button>

            <button
              onClick={() => setActiveTab('laws')}
              className={`flex items-center gap-1.5 px-2.5 2xl:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                activeTab === 'laws'
                  ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>חוקים והסכמים</span>
            </button>
          </nav>

          {/* Left Action buttons (RTL end) */}
          <div className="flex items-center gap-1.5 shrink-0">
            
            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-1.5 cursor-pointer shadow-2xs font-bold text-xs whitespace-nowrap"
              aria-label={isDark ? 'מעבר לתצוגת יום' : 'מעבר לתצוגת לילה'}
              title={isDark ? 'מעבר למצב יום' : 'מעבר למצב לילה'}
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                  <span className="text-amber-300 hidden md:inline xl:hidden 2xl:inline">מצב יום</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-700" />
                  <span className="text-slate-700 hidden md:inline xl:hidden 2xl:inline">מצב לילה</span>
                </>
              )}
            </button>

            {/* Legal Disclaimer Modal Button */}
            <button
              onClick={onOpenDisclaimer}
              className="text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-800/60 px-2.5 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
              title="קרא את ההבהרה המשפטית"
            >
              <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="hidden sm:inline">הבהרה משפטית</span>
            </button>

            {/* Kol Zchut Link */}
            <a
              href="https://www.kolzchut.org.il/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex xl:hidden 2xl:inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-brand-50 dark:hover:bg-slate-700 hover:text-brand-700 px-2.5 py-2 rounded-xl transition border border-slate-200 dark:border-slate-700 whitespace-nowrap"
            >
              <span>כל זכות</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Mobile & Tablet/Laptop (<xl) secondary tab bar */}
        <div className="flex xl:hidden overflow-x-auto py-2 border-t border-slate-100 dark:border-slate-800 gap-1.5 scrollbar-none">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'chat' 
                ? 'bg-brand-600 text-white shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            שאל שאלה חופשית
          </button>
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'home' 
                ? 'bg-brand-600 text-white shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            דף הבית
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'categories' 
                ? 'bg-brand-600 text-white shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {zone === 'employee' ? 'מדריך הזכויות' : 'מאגר הזכויות'}
          </button>
          <button
            onClick={() => setActiveTab('calculators')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'calculators' 
                ? 'bg-brand-600 text-white shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            מחשבוני שכר
          </button>
          <button
            onClick={() => setActiveTab('laws')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'laws' 
                ? 'bg-brand-600 text-white shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            חוקים והסכמים
          </button>
        </div>
      </div>
    </header>
  );
};
