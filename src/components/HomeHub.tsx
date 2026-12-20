import React, { useState } from 'react';
import {
  MessageSquareText,
  BookOpen,
  Calculator,
  Scale,
  ArrowLeft,
  Palmtree,
  Coins,
  Split,
  Moon,
  Clock,
  PiggyBank,
  Send,
  Briefcase
} from 'lucide-react';
import { UserZone } from '../data/laborRightsData';
import { CalculatorTab } from './Calculators';

interface HomeHubProps {
  zone: UserZone;
  onAskQuestion: (query: string) => void;
  onNavigateTab: (tab: 'home' | 'chat' | 'categories' | 'calculators' | 'laws') => void;
  onOpenCalculator: (calcTab: CalculatorTab) => void;
  onOpenRightsGroup: (group: 'eilat' | 'nationwide' | 'general') => void;
}

export const HomeHub: React.FC<HomeHubProps> = ({
  zone,
  onAskQuestion,
  onNavigateTab,
  onOpenCalculator,
  onOpenRightsGroup
}) => {
  const [quickQuestion, setQuickQuestion] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuestion.trim();
    if (!trimmed) {
      onNavigateTab('chat');
      return;
    }
    onAskQuestion(trimmed);
  };

  const quickExamples =
    zone === 'employee'
      ? [
          'מה מגיע לעובד יומי מירדן במלון באילת?',
          'כמה זה תוספת אילת והאם חייבים כתובת בת"ז?',
          'איך מחשבים פיצול משמרות במלון (7=8)?'
        ]
      : [
          'מה החובות בהעסקת עובדים יומיים מירדן באילת?',
          'איך מחושבות שעות נוספות בשבת לפי הלכת כהן?',
          'מה תקרות הניכוי המותרות למגורים וארוחות?'
        ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10" dir="rtl">
      {/* Focused Primary Entry: Ask a Free-Text Question Immediately */}
      <section
        className={`relative overflow-hidden rounded-3xl p-6 sm:p-10 shadow-lg border text-white transition-colors ${
          zone === 'employee'
            ? 'bg-gradient-to-l from-slate-900 via-slate-900 to-sky-950 border-amber-500/40'
            : 'bg-gradient-to-l from-slate-950 via-brand-900 to-brand-950 border-brand-700/50'
        }`}
      >
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold">
            {zone === 'employee' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black">
                <Palmtree className="w-3.5 h-3.5" />
                <span>אזור עובדים — מלונות אילת וישראל</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white font-bold">
                <Briefcase className="w-3.5 h-3.5" />
                <span>אזור משאבי אנוש וחשבות שכר — הסכם 2023-2026</span>
              </span>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight text-white">
              {zone === 'employee'
                ? 'מה חשוב לך לבדוק היום?'
                : 'מרכז דיני העבודה וחשבות השכר בענף המלונאות'}
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
              {zone === 'employee'
                ? 'כתוב שאלה חופשית במילים שלך וקבל תשובה ברורה, או בחר באחת מארבע האפשרויות למטה.'
                : 'הזן שאלה משפטית או חשבותית במלל חופשי, או עבור ישירות למאגר ההסכמים, למחשבונים ולחקיקה.'}
            </p>
          </div>

          {/* Direct Free-Text Question Box */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-lg border border-white/20"
          >
            <input
              type="text"
              maxLength={500}
              value={quickQuestion}
              onChange={(e) => setQuickQuestion(e.target.value)}
              placeholder={
                zone === 'employee'
                  ? 'לדוגמה: מה מגיע לעובד ירדני? כמה זה תוספת אילת? איך משלמים על שבת?'
                  : 'לדוגמה: נוהל עובדים יומיים מירדן, פיצול משמרות סעיף 20, תקרות ניכוי דיור...'
              }
              aria-label="שאל שאלה חופשית"
              className="flex-1 px-3.5 py-2.5 text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none"
            />
            <button
              type="submit"
              className={`px-5 py-2.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition cursor-pointer shrink-0 ${
                zone === 'employee'
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-brand-600 hover:bg-brand-700 text-white'
              }`}
            >
              <span>שאל עכשיו</span>
              <Send className="w-4 h-4 transform rotate-180" />
            </button>
          </form>

          {/* 3 Clean Example Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-300 font-semibold">שאלות לדוגמה:</span>
            {quickExamples.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onAskQuestion(q)}
                className="text-xs px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-100 border border-white/20 transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main 4-Destination Action Menu (Simple, Spacious, Unmistakable) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            בחר לאן להמשיך
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            4 מסכים מסודרים וברורים
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: Ask Free-Text Question */}
          <button
            type="button"
            onClick={() => onNavigateTab('chat')}
            className="text-right p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-5 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 flex items-center justify-center border border-indigo-100 dark:border-indigo-900">
                <MessageSquareText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition">
                  שאל שאלה חופשית
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  ספר במילים שלך מה קרה במשמרת או בתלוש — וקבל תשובה מפורטת עם הצעדים שכדאי לעשות.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-indigo-700 dark:text-indigo-300">
              <span>לפתיחת היועץ</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </button>

          {/* Card 2: Rights Guide by Topic */}
          <button
            type="button"
            onClick={() => onOpenRightsGroup(zone === 'employee' ? 'eilat' : 'general')}
            className="text-right p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-400 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-5 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 flex items-center justify-center border border-amber-200 dark:border-amber-900">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-amber-800 dark:group-hover:text-amber-300 transition">
                  {zone === 'employee' ? 'מדריך הזכויות לפי נושא' : 'מאגר הזכויות וההסכמים'}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  מחולק ל-3 מדורים פשוטים: אילת ועובדים מירדן, הסכם המלונאות הארצי, ודיני עבודה כלליים — כולל חיפוש מהיר.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-amber-800 dark:text-amber-300">
              <span>לעיון במדריך הזכויות</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </button>

          {/* Card 3: Salary & Rights Calculators */}
          <button
            type="button"
            onClick={() => onNavigateTab('calculators')}
            className="text-right p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-400 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-5 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center border border-emerald-200 dark:border-emerald-900">
                <Calculator className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition">
                  מחשבוני שכר וזכויות
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  9 מחשבונים פשוטים לבדיקה עצמית: פיצול משמרות, שבת וחג, תוספת ומס אילת, מגורים, הבראה 2026, חופשה ושכר מינימום.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-300">
              <span>לבחירת מחשבון</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </button>

          {/* Card 4: Laws, Collective Agreement & Courts */}
          <button
            type="button"
            onClick={() => onNavigateTab('laws')}
            className="text-right p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-400 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-5 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950/70 text-brand-700 dark:text-brand-300 flex items-center justify-center border border-brand-200 dark:border-brand-900">
                <Scale className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-300 transition">
                  חוקים, הסכם קיבוצי ובתי דין
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  נוסח ההסכם הקיבוצי בענף המלונאות, חוזר עדכון אילת, חוקי העבודה המלאים, מועדי התיישנות ובית הדין בבאר שבע.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-brand-700 dark:text-brand-300">
              <span>למאגר החוקים וההסכמים</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </button>
        </div>
      </section>

      {/* Compact Quick Numbers Strip (Clickable shortcuts straight into relevant calculators) */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400">
          {zone === 'employee'
            ? '4 מספרים שהכי חשוב להכיר ב-2026 (לחץ לחישוב):'
            : 'מדדי שכר והסכם ענפי 2026 (לחץ לחישוב):'}
        </h3>

        {zone === 'employee' ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onOpenCalculator('eilat_tax')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-amber-50 dark:bg-amber-950/60 rounded-xl text-amber-700 dark:text-amber-300 shrink-0">
                <Palmtree className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">תוספת אילת</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">₪383.09 / חודש</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator('eilat_tax')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-sky-50 dark:bg-sky-950/60 rounded-xl text-sky-700 dark:text-sky-300 shrink-0">
                <Coins className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">זיכוי מס אילת</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">עד 10% (₪2,235)</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator('split')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-700 dark:text-indigo-300 shrink-0">
                <Split className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">פיצול משמרת</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">7 שעות = 8 שכר</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator('weekend')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-purple-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-purple-50 dark:bg-purple-950/60 rounded-xl text-purple-700 dark:text-purple-300 shrink-0">
                <Moon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">שבת וחג במלון</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">150% עד 200%</span>
              </div>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onOpenCalculator('minwage')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl text-emerald-700 dark:text-emerald-300 shrink-0">
                <Coins className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">שכר מינימום 2026</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">₪6,443.85</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator('eilat_tax')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-brand-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-brand-50 dark:bg-brand-950/60 rounded-xl text-brand-700 dark:text-brand-300 shrink-0">
                <Palmtree className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">תוספת אילת (08/25)</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">₪383.09</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator('split')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-700 dark:text-indigo-300 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">בסיס משרה ענפי</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">176 שעות</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator('hotel_pension')}
              className="text-right bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center gap-3 cursor-pointer"
            >
              <div className="p-2.5 bg-amber-50 dark:bg-amber-950/60 rounded-xl text-amber-700 dark:text-amber-300 shrink-0">
                <PiggyBank className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold block truncate">הפרשות סוציאליות</span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white font-mono">6.5%+8.33%+7.5%</span>
              </div>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
