import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  HelpCircle, 
  Check, 
  AlertTriangle, 
  Briefcase, 
  Calendar, 
  Clock, 
  Sun, 
  Coins,
  ArrowRight,
  Sparkles,
  Palmtree,
  Split,
  Moon,
  Home,
  PiggyBank,
  Coffee,
  CheckCircle2,
  Percent
} from 'lucide-react';
import { UserZone } from '../data/laborRightsData';

export type CalculatorTab =
  | 'split'
  | 'weekend'
  | 'eilat_tax'
  | 'housing'
  | 'hotel_pension'
  | 'severance'
  | 'vacation'
  | 'convalescence'
  | 'minwage';

interface CalculatorsProps {
  zone?: UserZone;
  initialTab?: CalculatorTab | null;
  navKey?: number;
  onBackHome?: () => void;
}

export const Calculators: React.FC<CalculatorsProps> = ({
  zone = 'employee',
  initialTab = null,
  navKey = 0,
  onBackHome
}) => {
  const [activeTab, setActiveTab] = useState<CalculatorTab | null>(initialTab);

  useEffect(() => {
    if (navKey > 0) {
      setActiveTab(initialTab ?? null);
    }
  }, [initialTab, navKey]);

  // 1. Split Shift State
  const [splitMorningHours, setSplitMorningHours] = useState<number>(4);
  const [splitEveningHours, setSplitEveningHours] = useState<number>(3.5);
  const [splitBreakHours, setSplitBreakHours] = useState<number>(2.5);
  const [splitHourlyRate, setSplitHourlyRate] = useState<number>(40);
  const [splitRestBetweenDays, setSplitRestBetweenDays] = useState<number>(9);

  // 2. Weekend & Holiday Hotel State
  const [weekendBaseRate, setWeekendBaseRate] = useState<number>(40);
  const [weekendHours, setWeekendHours] = useState<number>(9);
  const [isHoliday, setIsHoliday] = useState<boolean>(false);
  const [isNightShift, setIsNightShift] = useState<boolean>(false);

  // 3. Eilat Tax & Allowance State
  const [eilatGrossSalary, setEilatGrossSalary] = useState<number>(12000);
  const [eilatResidencyMonths, setEilatResidencyMonths] = useState<number>(14);
  const [eilatHotelTenureMonths, setEilatHotelTenureMonths] = useState<number>(38);
  const [isFullPosition, setIsFullPosition] = useState<number>(100);

  // 4. Housing & Meals Deduction State
  const [housingDeduction, setHousingDeduction] = useState<number>(400);
  const [utilitiesDeduction, setUtilitiesDeduction] = useState<number>(130);
  const [mealsDeduction, setMealsDeduction] = useState<number>(150);
  const [roomMatesCount, setRoomMatesCount] = useState<2 | 3 | 4>(2);

  // 5. Hotel Pension & Severance State
  const [hotelPensionSalary, setHotelPensionSalary] = useState<number>(9500);
  const [hotelTenureMonthsForPension, setHotelTenureMonthsForPension] = useState<number>(40);

  // 6. General Statutory State (Severance, Vacation, Convalescence, MinWage)
  const [statSalary, setStatSalary] = useState<number>(15000);
  const [statYears, setStatYears] = useState<number>(3);
  const [statMonths, setStatMonths] = useState<number>(4);
  const [statSection14Rate, setStatSection14Rate] = useState<number>(6.0); // 6% or 8.33%
  const [statFundBalance, setStatFundBalance] = useState<number>(32000);

  const [vacationTenure, setVacationTenure] = useState<number>(3);
  const [workDaysPerWeek, setWorkDaysPerWeek] = useState<5 | 6>(5);

  const [convalescenceTenure, setConvalescenceTenure] = useState<number>(4);
  const [convalescencePosition, setConvalescencePosition] = useState<number>(100);

  const [ageGroup, setAgeGroup] = useState<'adult' | 'youth18' | 'youth17' | 'youth16'>('adult');

  // Helpers
  const formatNIS = (val: number) => {
    return new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS', maximumFractionDigits: 0 }).format(val);
  };

  // --- Calculations ---

  // 1. Split Shifts Calculations
  const splitActualHours = splitMorningHours + splitEveningHours;
  // Rule: 7 actual hours = 8 hours pay. Below 7 actual hours, pay is proportional (actual * 8/7).
  // Beyond 7 actual hours, base 7 hours pay 8 hours + overtime at 125% (first 2h) and 150% (beyond).
  const splitOvertimeHours = Math.max(0, splitActualHours - 7);
  const splitRegularPaidHours = splitActualHours >= 7 ? 8 : Number(((splitActualHours * 8) / 7).toFixed(2));
  const splitOvertime125 = Math.min(splitOvertimeHours, 2);
  const splitOvertime150 = Math.max(0, splitOvertimeHours - 2);
  const splitDailyPay = (splitRegularPaidHours * splitHourlyRate) + 
    (splitOvertime125 * splitHourlyRate * 1.25) + 
    (splitOvertime150 * splitHourlyRate * 1.5);
  const isSplitBreakExceeded = splitBreakHours > 3;
  const isSplitRestViolated = splitRestBetweenDays < 8;

  // 2. Weekend Shift Calculations
  const weekendRegularHours = Math.min(weekendHours, 8);
  const weekendOvertimeHours = Math.max(0, weekendHours - 8);
  const weekendOt175 = Math.min(weekendOvertimeHours, 2);
  const weekendOt200 = Math.max(0, weekendOvertimeHours - 2);
  const weekendTotalPay = 
    (weekendRegularHours * weekendBaseRate * (isHoliday ? 1.5 : 1.5)) +
    (weekendOt175 * weekendBaseRate * 1.75) +
    (weekendOt200 * weekendBaseRate * 2.0) +
    (isNightShift ? weekendBaseRate * 1.0 : 0); // night shift bonus 1 hour if 7h shift

  // 3. Eilat Tax & Allowance Calculations
  const isEilatTaxEligible = eilatResidencyMonths >= 12;
  const eilatTaxCeilingMonthly = 22350; // annual ~268,200 / 12
  const eilatEligibleIncome = Math.min(eilatGrossSalary, eilatTaxCeilingMonthly);
  const eilatTaxCreditMonthly = isEilatTaxEligible ? eilatEligibleIncome * 0.10 : 0;
  const eilatTaxCreditYearly = eilatTaxCreditMonthly * 12;

  const isEilatAllowanceEligible = eilatHotelTenureMonths >= 36;
  const eilatAllowanceAmount = isEilatAllowanceEligible ? (383.09 * (isFullPosition / 100)) : 0;

  // 4. Housing & Meals Deductions Calculations
  const maxHousingAllowed = roomMatesCount === 2 ? 450 : roomMatesCount === 3 ? 350 : 300;
  const maxUtilitiesAllowed = 145;
  const isHousingExceeded = housingDeduction > maxHousingAllowed;
  const isUtilitiesExceeded = utilitiesDeduction > maxUtilitiesAllowed;
  const totalDeductions = housingDeduction + utilitiesDeduction + mealsDeduction;

  // 5. Hotel Pension & Severance Calculations
  const isStudyFundEligible = hotelTenureMonthsForPension >= 36;
  const hotelPensionEmployerMonthly = hotelPensionSalary * 0.065;
  const hotelSeveranceEmployerMonthly = hotelPensionSalary * 0.0833;
  const hotelEmployeeMonthly = hotelPensionSalary * 0.06;
  const hotelStudyFundEmployerMonthly = isStudyFundEligible ? hotelPensionSalary * 0.075 : 0;
  const hotelStudyFundEmployeeMonthly = isStudyFundEligible ? hotelPensionSalary * 0.025 : 0;
  const totalEmployerMonthlySocials = hotelPensionEmployerMonthly + hotelSeveranceEmployerMonthly + hotelStudyFundEmployerMonthly;

  // 6. Core statutory helpers
  const totalStatTenure = statYears + statMonths / 12;
  const statutorySeverance = statSalary * totalStatTenure;
  const statCompletionOwed = statSection14Rate >= 8.33 ? 0 : Math.max(0, statutorySeverance - statFundBalance);

  const getVacationDays = (tenureYears: number, daysPerWeek: 5 | 6) => {
    const table: Record<number, { gross: number; net5: number }> = {
      1: { gross: 16, net5: 12 },
      2: { gross: 16, net5: 12 },
      3: { gross: 16, net5: 12 },
      4: { gross: 16, net5: 12 },
      5: { gross: 16, net5: 12 },
      6: { gross: 18, net5: 14 },
      7: { gross: 21, net5: 15 },
      8: { gross: 22, net5: 16 },
      9: { gross: 23, net5: 17 },
      10: { gross: 24, net5: 18 },
    };
    const row = tenureYears >= 11 ? { gross: 26, net5: 20 } : (table[tenureYears] || { gross: 16, net5: 12 });
    return daysPerWeek === 5 ? row.net5 : row.gross;
  };
  const calculatedVacationDays = getVacationDays(vacationTenure, workDaysPerWeek);

  const getConvalescenceDays = (tenureYears: number) => {
    if (tenureYears < 1) return 0;
    if (tenureYears === 1) return 5;
    if (tenureYears <= 3) return 6;
    if (tenureYears <= 10) return 7;
    return 8;
  };
  const baseConvalescenceDays = getConvalescenceDays(convalescenceTenure);
  const convalescencePay = baseConvalescenceDays * 451.50 * (convalescencePosition / 100);

  const calculatorCards: {
    id: CalculatorTab;
    title: string;
    desc: string;
    group: 'hospitality' | 'general';
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'split',
      title: 'פיצול משמרות (7=8)',
      desc: 'חשב שכר יום מפוצל, שעות נוספות ובדיקת מנוחה של 8 שעות.',
      group: 'hospitality',
      icon: <Split className="w-5 h-5" />,
      accent: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-900'
    },
    {
      id: 'weekend',
      title: 'שבת, חג ולילה (150%-200%)',
      desc: 'חישוב מדויק של משמרת שבת/חג ושעות נוספות לפי הלכת כהן.',
      group: 'hospitality',
      icon: <Moon className="w-5 h-5" />,
      accent: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-900'
    },
    {
      id: 'eilat_tax',
      title: 'תוספת אילת וזיכוי מס 10%',
      desc: 'בדיקת זכאות ל-383.09 ₪ לחודש וחיסכון נטו ממס הכנסה באילת.',
      group: 'hospitality',
      icon: <Palmtree className="w-5 h-5" />,
      accent: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900'
    },
    {
      id: 'housing',
      title: 'תקרות ניכוי מגורים וכלכלה',
      desc: 'בדוק אם המלון מוריד לך יותר מהמותר בחוק על חדר, חשמל ואוכל.',
      group: 'hospitality',
      icon: <Home className="w-5 h-5" />,
      accent: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900'
    },
    {
      id: 'hotel_pension',
      title: 'פנסיה וקרן השתלמות מלונות',
      desc: 'חישוב 6.5% תגמולים, 8.33% פיצויים מלאים ו-7.5% קרן השתלמות.',
      group: 'hospitality',
      icon: <PiggyBank className="w-5 h-5" />,
      accent: 'bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-900'
    },
    {
      id: 'convalescence',
      title: 'דמי הבראה 2026 (451.50 ₪)',
      desc: 'חשב כמה דמי הבראה מגיעים לך לפי ותק והיקף משרה.',
      group: 'general',
      icon: <Coffee className="w-5 h-5" />,
      accent: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900'
    },
    {
      id: 'vacation',
      title: 'חופשה שנתית',
      desc: 'בדיקת מספר ימי החופשה השנתיים והצבירה החודשית לפי ותק.',
      group: 'general',
      icon: <Sun className="w-5 h-5" />,
      accent: 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-900'
    },
    {
      id: 'minwage',
      title: 'שכר מינימום 2026 ונוער',
      desc: 'תעריפי מבוגר (6,443.85 ₪ / 176 שעות במלון) ומדרגות נוער לפי גיל.',
      group: 'general',
      icon: <Coins className="w-5 h-5" />,
      accent: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900'
    },
    {
      id: 'severance',
      title: 'פיצויי פיטורים ופטור ממס',
      desc: 'חישוב חבות פיצויים לפי ותק ותקרת הפטור ממס (13,750 ₪ לשנה).',
      group: 'general',
      icon: <Briefcase className="w-5 h-5" />,
      accent: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6" dir="rtl">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-brand-700 dark:hover:text-brand-300 transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>חזרה לדף הבית</span>
            </button>
          )}
          {activeTab && (
            <>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <button
                type="button"
                onClick={() => setActiveTab(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 dark:text-brand-400 hover:underline transition cursor-pointer"
              >
                <span>לכל 9 המחשבונים</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <Calculator className="w-7 h-7 text-brand-600 dark:text-brand-400 shrink-0" />
          <span>מחשבוני שכר וזכויות</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {activeTab
            ? 'הזן את הנתונים שלך כדי לקבל חישוב מיידי, או החלף למחשבון אחר בלחיצה.'
            : 'בחר את המחשבון שתרצה לבדוק — כל חישוב מתבצע מקומית בדפדפן שלך.'}
        </p>
      </div>

      {/* Step 1: Clean Visual Calculator Picker Menu (when no specific calculator selected) */}
      {!activeTab && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-200">
              מחשבוני מלונאות ואילת (5)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {calculatorCards
                .filter((c) => c.group === 'hospitality')
                .map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveTab(card.id)}
                    className="text-right p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-2.5">
                      <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.accent}`}>
                        {card.icon}
                      </div>
                      <h4 className="font-black text-base text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-400 transition">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-brand-700 dark:text-brand-400">
                      פתח מחשבון ←
                    </span>
                  </button>
                ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-200">
              מחשבוני עבודה כלליים (4)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {calculatorCards
                .filter((c) => c.group === 'general')
                .map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveTab(card.id)}
                    className="text-right p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-2.5">
                      <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.accent}`}>
                        {card.icon}
                      </div>
                      <h4 className="font-black text-sm text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-400 transition">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-brand-700 dark:text-brand-400">
                      פתח מחשבון ←
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Compact Switcher Bar when a specific calculator is open */}
      {activeTab && (
        <div className="flex flex-wrap items-center gap-1.5 p-2 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/60">
          {calculatorCards.map((card) => {
            const isSelected = activeTab === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveTab(card.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isSelected
                    ? card.id === 'eilat_tax'
                      ? 'bg-amber-400 text-slate-950 shadow-xs font-black'
                      : 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700'
                }`}
              >
                <span className="shrink-0">{card.icon}</span>
                <span>{card.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Tab 1: Split Shift Calculator */}
      {activeTab === 'split' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Split className="w-5 h-5 text-indigo-500" />
              <span>מחשבון פיצול משמרות במלונאות (כלל 7=8 שעות)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              לפי ההסכם הקיבוצי בענף המלונאות: יום מפוצל של 7 שעות בפועל מזכה בשכר 8 שעות מלאות! כל שעה מעבר ל-7 שעות בפועל נחשבת שעה נוספת (125%/150%).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שעות עבודה מקטע בוקר (שעות):
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                max="8"
                value={splitMorningHours}
                onChange={(e) => setSplitMorningHours(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שעות עבודה מקטע ערב (שעות):
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                max="8"
                value={splitEveningHours}
                onChange={(e) => setSplitEveningHours(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שכר שעה בסיס (₪ לשעה):
              </label>
              <input
                type="number"
                min="35.40"
                value={splitHourlyRate}
                onChange={(e) => setSplitHourlyRate(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                אורך הפסקת הפיצול בין המקטעים (שעות):
              </label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="8"
                value={splitBreakHours}
                onChange={(e) => setSplitBreakHours(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                מנוחה בין סיום המשמרת למשמרת הבאה (שעות):
              </label>
              <input
                type="number"
                step="0.5"
                min="4"
                max="16"
                value={splitRestBetweenDays}
                onChange={(e) => setSplitRestBetweenDays(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Alerts */}
          {isSplitBreakExceeded && (
            <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-2xl flex items-start gap-2.5 text-red-900 dark:text-red-200 text-xs">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <div>
                <strong className="block font-bold">אזהרה: הפסקת הפיצול עולה על 3 שעות ({splitBreakHours} שעות)!</strong>
                ההסכם הקיבוצי אוסר הפסקה של מעל 3 שעות. שעות ההמתנה החורגות עלולות להיחשב לשעות עבודה בתשלום מלא!
              </div>
            </div>
          )}

          {isSplitRestViolated && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl flex items-start gap-2.5 text-amber-900 dark:text-amber-200 text-xs">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div>
                <strong className="block font-bold">הפרת חובת מנוחה: פחות מ-8 שעות רצופות בין ימי עבודה!</strong>
                סעיף 21 לחוק שעות עבודה ומנוחה מחייב מנוחה של לפחות 8 שעות רצופות בין יום עבודה אחד למשנהו. שיבוץ זה אינו חוקי.
              </div>
            </div>
          )}

          {/* Results Summary Box */}
          <div className="p-6 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700/80 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">שעות עבודה בפועל</span>
                <span className="text-xl font-black text-slate-900 dark:text-white font-mono">{splitActualHours} שעות</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">שעות בסיס לתשלום</span>
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 font-mono">{splitRegularPaidHours} שעות</span>
                <span className="text-[9px] text-indigo-700 dark:text-indigo-300 block font-bold">(תגמול פיצול ענפי)</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">שעות נוספות בפועל</span>
                <span className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">{splitOvertimeHours} שעות</span>
                <span className="text-[9px] text-slate-500 block">(מעבר ל-7 שעות)</span>
              </div>

              <div className="bg-indigo-50 dark:bg-indigo-950/80 p-4 rounded-2xl border border-indigo-200 dark:border-indigo-800 text-center">
                <span className="text-[11px] text-indigo-800 dark:text-indigo-300 block font-bold">סה"כ שכר ליום המפוצל</span>
                <span className="text-2xl font-black text-indigo-950 dark:text-white font-mono">{formatNIS(splitDailyPay)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Weekend & Holiday Hotel Calculator */}
      {activeTab === 'weekend' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Moon className="w-5 h-5 text-purple-500" />
              <span>מחשבון שבת, חג ומשמרת לילה במלונאות (150% - 200%)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              במלונות הפועלים 24/7: שעות רגילות בשבת משולמות ב-150%. שעות נוספות בשבת משולמות ב-175% ו-200% (הלכת כהן נ' עיריית נהריה).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שכר שעה בסיס (₪):
              </label>
              <input
                type="number"
                min="35.40"
                value={weekendBaseRate}
                onChange={(e) => setWeekendBaseRate(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שעות עבודה במשמרת השבת/חג:
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                max="12"
                value={weekendHours}
                onChange={(e) => setWeekendHours(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex flex-col justify-end space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isHoliday}
                  onChange={(e) => setIsHoliday(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4"
                />
                <span>האם המשמרת היא ביום חג רשמי? (+יום חלופי)</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNightShift}
                  onChange={(e) => setIsNightShift(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4"
                />
                <span>האם משמרת לילה (שעתיים בין 22:00-06:00)?</span>
              </label>
            </div>
          </div>

          {/* Breakdown Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">שעות 1-8 (150%)</span>
              <span className="text-lg font-black text-slate-900 dark:text-white font-mono">{weekendRegularHours} שעות</span>
              <span className="text-xs text-purple-600 dark:text-purple-400 block font-bold">
                {formatNIS(weekendRegularHours * weekendBaseRate * 1.5)}
              </span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">שעות 9-10 (175%)</span>
              <span className="text-lg font-black text-slate-900 dark:text-white font-mono">{weekendOt175} שעות</span>
              <span className="text-xs text-purple-600 dark:text-purple-400 block font-bold">
                {formatNIS(weekendOt175 * weekendBaseRate * 1.75)}
              </span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">שעה 11+ (200%)</span>
              <span className="text-lg font-black text-slate-900 dark:text-white font-mono">{weekendOt200} שעות</span>
              <span className="text-xs text-purple-600 dark:text-purple-400 block font-bold">
                {formatNIS(weekendOt200 * weekendBaseRate * 2.0)}
              </span>
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/80 p-4 rounded-2xl border border-purple-200 dark:border-purple-800 text-center">
              <span className="text-[11px] text-purple-800 dark:text-purple-300 block font-bold">סה"כ שכר משמרת שבת</span>
              <span className="text-2xl font-black text-purple-950 dark:text-white font-mono">{formatNIS(weekendTotalPay)}</span>
            </div>
          </div>

          {(isHoliday || isNightShift) && (
            <div className="p-3.5 bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 rounded-2xl text-xs text-purple-950 dark:text-purple-200 space-y-1">
              {isHoliday && (
                <p>✓ <strong>עבודה ביום חג רשמי:</strong> בנוסף לגמול 150%+, מגיע יום מנוחה חלופי או תשלום דמי חג (100% נוספים) לפי זכאות העובד וסידור העבודה.</p>
              )}
              {isNightShift && (
                <p>✓ <strong>משמרת לילה:</strong> כלל השעה הנוספת במשמרת לילה (7 שעות = 8) חושב כתוספת שעה בסיסית אחת ({formatNIS(weekendBaseRate)}).</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Eilat Tax & Allowance Calculator */}
      {activeTab === 'eilat_tax' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Palmtree className="w-5 h-5 text-amber-500" />
              <span>מחשבון הטבות מס אילת (10%) ותוספת אילת (383.09 ₪)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              זיכוי מס 10% לתושבי אילת לפי סעיף 11 לפקודת מס הכנסה (מגורים מעל 12 חודשים) ותוספת אילת ענפית לפי ההסכם הקיבוצי.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שכר חודשי ברוטו (₪):
              </label>
              <input
                type="number"
                step="500"
                min="5000"
                value={eilatGrossSalary}
                onChange={(e) => setEilatGrossSalary(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                חודשי מגורים רצופים באילת:
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={eilatResidencyMonths}
                onChange={(e) => setEilatResidencyMonths(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">זכאות מעל 12 חודשים</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                ותק עבודה במלון (חודשים):
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={eilatHotelTenureMonths}
                onChange={(e) => setEilatHotelTenureMonths(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">זכאות מעל 36 חודשים</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                היקף משרה (%):
              </label>
              <input
                type="number"
                min="20"
                max="100"
                value={isFullPosition}
                onChange={(e) => setIsFullPosition(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            
            <div className={`p-5 rounded-3xl border ${
              isEilatTaxEligible
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">זיכוי מס 10% (סעיף 11)</span>
                {isEilatTaxEligible ? (
                  <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold">זכאי</span>
                ) : (
                  <span className="text-[10px] px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full font-bold">נדרש 12 חודשים</span>
                )}
              </div>
              <span className="text-2xl font-black text-amber-950 dark:text-white font-mono mt-2 block">
                {formatNIS(eilatTaxCreditMonthly)} <span className="text-xs font-normal">לחודש</span>
              </span>
              <span className="text-xs text-amber-800 dark:text-amber-300 mt-1 block font-semibold">
                חיסכון שנתי של עד {formatNIS(eilatTaxCreditYearly)} נטו
              </span>
            </div>

            <div className={`p-5 rounded-3xl border ${
              isEilatAllowanceEligible
                ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800'
                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">תוספת אילת (הסכם ענפי)</span>
                {isEilatAllowanceEligible ? (
                  <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold">זכאי</span>
                ) : (
                  <span className="text-[10px] px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full font-bold">נדרש 36 חודשי ותק</span>
                )}
              </div>
              <span className="text-2xl font-black text-sky-950 dark:text-white font-mono mt-2 block">
                {formatNIS(eilatAllowanceAmount)} <span className="text-xs font-normal">לחודש</span>
              </span>
              <span className="text-xs text-sky-800 dark:text-sky-300 mt-1 block font-semibold">
                תעריף מעודכן 383.09 ₪ למשרה מלאה
              </span>
            </div>

            <div className="p-5 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl border border-emerald-300 dark:border-emerald-800">
              <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 block">סה"כ הטבה חודשית ישירה</span>
              <span className="text-2xl font-black text-emerald-950 dark:text-white font-mono mt-2 block">
                {formatNIS(eilatTaxCreditMonthly + eilatAllowanceAmount)}
              </span>
              <span className="text-xs text-emerald-800 dark:text-emerald-200 mt-1 block">
                תוספת כספית ישירה לנטו החודשי
              </span>
            </div>

          </div>
        </div>
      )}

      {/* Tab 4: Housing & Meals Deductions Calculator */}
      {activeTab === 'housing' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Home className="w-5 h-5 text-emerald-500" />
              <span>בדיקת תקרות ניכוי מגורים וכלכלה (הגנת שכר)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              בדוק האם הניכויים שהמלון מוריד לך מהמשכורת בגין חדר, חשמל, מים וארוחות עומדים בתקרות החוקיות המותרות בתקנות שכר מינימום.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                מספר שותפים בחדר במגורים:
              </label>
              <select
                value={roomMatesCount}
                onChange={(e) => setRoomMatesCount(Number(e.target.value) as 2 | 3 | 4)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white"
              >
                <option value={2}>2 שותפים (עד ~450 ₪ לחודש)</option>
                <option value={3}>3 שותפים (עד ~350 ₪ לחודש)</option>
                <option value={4}>4+ שותפים (עד ~300 ₪ לחודש)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                סכום ניכוי דיור בפועל בתלוש (₪):
              </label>
              <input
                type="number"
                value={housingDeduction}
                onChange={(e) => setHousingDeduction(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                סכום ניכוי חשבונות/הוצאות (₪):
              </label>
              <input
                type="number"
                value={utilitiesDeduction}
                onChange={(e) => setUtilitiesDeduction(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">תקרה חוקית: כ-145 ₪</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                סכום ניכוי ארוחות/כלכלה (₪):
              </label>
              <input
                type="number"
                value={mealsDeduction}
                onChange={(e) => setMealsDeduction(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Validation Status */}
          <div className="space-y-3 pt-2">
            {isHousingExceeded ? (
              <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-2xl flex items-start gap-2.5 text-xs text-red-900 dark:text-red-200">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <div>
                  <strong className="block font-bold">ניכוי הדיור חורג מהתקרה המותרת בחוק!</strong>
                  המלון מנכה {housingDeduction} ₪ בעוד שהתקרה המותרת עבור חדר עם {roomMatesCount} שותפים היא כ-{maxHousingAllowed} ₪ בלבד.
                  פער של {housingDeduction - maxHousingAllowed} ₪ מהווה ניכוי בלתי חוקי לפי חוק הגנת השכר!
                </div>
              </div>
            ) : (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>ניכוי הדיור עומד במגבלות התקנות המפוקחות (מתחת לתקרה של {maxHousingAllowed} ₪).</span>
              </div>
            )}

            {isUtilitiesExceeded ? (
              <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-2xl flex items-start gap-2.5 text-xs text-red-900 dark:text-red-200">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <div>
                  <strong className="block font-bold">ניכוי החשבונות הנלווים חורג מהתקרה המרבית!</strong>
                  המלון מנכה {utilitiesDeduction} ₪ על הוצאות נלוות, מעבר לתקרה הקשיחה של כ-{maxUtilitiesAllowed} ₪.
                </div>
              </div>
            ) : (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>ניכוי ההוצאות הנלוות עומד בתקרה המותרת בחוק.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Hotel Pension & Severance Calculator */}
      {activeTab === 'hotel_pension' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <PiggyBank className="w-5 h-5 text-sky-500" />
              <span>מחשבון פנסיה (6.5%), פיצויים (8.33%) והשתלמות (7.5%) במלונאות</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              חישוב הפקדות סוציאליות מלאות בהתאם להסכם הקיבוצי בענף המלונאות 2023-2026.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שכר מבוטח קובע לפנסיה (₪):
              </label>
              <input
                type="number"
                step="500"
                min="6443.85"
                value={hotelPensionSalary}
                onChange={(e) => setHotelPensionSalary(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                ותק במלון (חודשים):
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={hotelTenureMonthsForPension}
                onChange={(e) => setHotelTenureMonthsForPension(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">זכאות לקרן השתלמות מעל 36 חודשים</span>
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">תגמולי מעסיק (6.5%)</span>
              <span className="text-xl font-black text-slate-900 dark:text-white font-mono">{formatNIS(hotelPensionEmployerMonthly)}</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">פיצויים מלאים (8.33%)</span>
              <span className="text-xl font-black text-brand-600 dark:text-brand-400 font-mono">{formatNIS(hotelSeveranceEmployerMonthly)}</span>
              <span className="text-[9px] text-brand-700 dark:text-brand-300 block font-bold">100% סעיף 14 ענפי</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-bold">קרן השתלמות מעסיק (7.5%)</span>
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                {isStudyFundEligible ? formatNIS(hotelStudyFundEmployerMonthly) : '0 ₪'}
              </span>
              <span className="text-[9px] text-slate-500 block">
                {isStudyFundEligible ? 'זכאי (עובד מפריש 2.5%)' : 'טרם השלים 36 חודש'}
              </span>
            </div>

            <div className="bg-brand-50 dark:bg-brand-950/80 p-4 rounded-2xl border border-brand-200 dark:border-brand-800 text-center">
              <span className="text-[11px] text-brand-800 dark:text-brand-300 block font-bold">סה"כ הפקדות מעסיק חודשיות</span>
              <span className="text-2xl font-black text-brand-950 dark:text-white font-mono">{formatNIS(totalEmployerMonthlySocials)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: General Statutory Severance */}
      {activeTab === 'severance' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-slate-600" />
              <span>מחשבון פיצויי פיטורים ובדיקת השלמת סעיף 14</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                משכורת חודשית אחרונה (₪):
              </label>
              <input
                type="number"
                step="500"
                value={statSalary}
                onChange={(e) => setStatSalary(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שנות ותק:
              </label>
              <input
                type="number"
                min="0"
                max="40"
                value={statYears}
                onChange={(e) => setStatYears(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                חודשים נוספים:
              </label>
              <input
                type="number"
                min="0"
                max="11"
                value={statMonths}
                onChange={(e) => setStatMonths(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-bold">חבות פיצויים סטטוטורית מלאה (חודש לשנה)</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-2 block">{formatNIS(statutorySeverance)}</span>
            </div>

            <div className="p-5 bg-brand-50 dark:bg-brand-950/60 rounded-3xl border border-brand-200 dark:border-brand-800">
              <span className="text-xs text-brand-800 dark:text-brand-300 block font-bold">תקרת פטור ממס (13,750 ₪ לשנה)</span>
              <span className="text-2xl font-black text-brand-950 dark:text-white font-mono mt-2 block">{formatNIS(Math.min(13750 * totalStatTenure, statutorySeverance))}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Convalescence 2026 */}
      {activeTab === 'convalescence' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Coffee className="w-5 h-5 text-amber-600" />
              <span>מחשבון דמי הבראה 2026 (תעריף 451.50 ₪)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שנות ותק במקום העבודה:
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={convalescenceTenure}
                onChange={(e) => setConvalescenceTenure(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                היקף משרה (%):
              </label>
              <input
                type="number"
                min="20"
                max="100"
                value={convalescencePosition}
                onChange={(e) => setConvalescencePosition(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="p-5 bg-amber-50 dark:bg-amber-950/40 rounded-3xl border border-amber-300 dark:border-amber-800 text-center">
            <span className="text-xs text-amber-900 dark:text-amber-300 block font-bold">
              ימי זכאות: {baseConvalescenceDays} ימים × 451.50 ₪
            </span>
            <span className="text-3xl font-black text-amber-950 dark:text-white font-mono mt-2 block">
              {formatNIS(convalescencePay)}
            </span>
          </div>
        </div>
      )}

      {/* Tab 8: Annual Vacation Calculator */}
      {activeTab === 'vacation' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sun className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>מחשבון זכאות ימי חופשה שנתית (חוק חופשה שנתית)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              חישוב מכסת ימי החופשה השנתית (נטו — ימי עבודה בפועל) לפי שנות הוותק במקום העבודה והיקף שבוע העבודה (5 או 6 ימים).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                שנת ותק במקום העבודה:
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={vacationTenure}
                onChange={(e) => setVacationTenure(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                מתכונת שבוע עבודה:
              </label>
              <select
                value={workDaysPerWeek}
                onChange={(e) => setWorkDaysPerWeek(Number(e.target.value) as 5 | 6)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white"
              >
                <option value={5}>שבוע עבודה בן 5 ימים (א'-ה')</option>
                <option value={6}>שבוע עבודה בן 6 ימים (כולל שישי/שבת)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-sky-50 dark:bg-sky-950/40 rounded-3xl border border-sky-300 dark:border-sky-800 text-center">
              <span className="text-xs text-sky-900 dark:text-sky-300 block font-bold">
                מכסת ימי חופשה שנתית ({workDaysPerWeek === 5 ? 'ימי עבודה נטו' : 'ימים קלנדריים / ברוטו'})
              </span>
              <span className="text-3xl font-black text-sky-950 dark:text-white font-mono mt-2 block">
                {calculatedVacationDays} ימים בשנה
              </span>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 text-center">
              <span className="text-xs text-slate-600 dark:text-slate-300 block font-bold">
                צבירה חודשית משוערת (משרה מלאה)
              </span>
              <span className="text-3xl font-black text-slate-900 dark:text-white font-mono mt-2 block">
                {(calculatedVacationDays / 12).toFixed(2)} ימים/חודש
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 9: Minimum Wage 2026 (Adult & Youth) */}
      {activeTab === 'minwage' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Coins className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>מחשבון שכר מינימום 2026 — מבוגרים ובני נוער</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              תעריפי שכר מינימום מעודכנים מ-01.04.2026 למבוגרים (מחלק 182 במשק / 176 בענף המלונאות) ולבני נוער לפי גיל (מחלק 173).
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'adult', label: 'מבוגר (18+)', monthly: 6443.85, hourly: 35.40, hotelHourly: 36.61, divisor: '182 שעות (176 במלונאות)' },
              { id: 'youth18', label: 'נוער (17–18 / 83%)', monthly: 5348.40, hourly: 30.92, hotelHourly: 30.92, divisor: '173 שעות' },
              { id: 'youth17', label: 'נוער (16–17 / 75%)', monthly: 4832.89, hourly: 27.94, hotelHourly: 27.94, divisor: '173 שעות' },
              { id: 'youth16', label: 'נוער (עד 16 / 70%)', monthly: 4510.70, hourly: 26.07, hotelHourly: 26.07, divisor: '173 שעות' }
            ].map((tier) => (
              <button
                key={tier.id}
                onClick={() => setAgeGroup(tier.id as 'adult' | 'youth18' | 'youth17' | 'youth16')}
                className={`p-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                  ageGroup === tier.id
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>

          {(() => {
            const tiers = {
              adult: { monthly: 6443.85, hourly: 35.40, hotelHourly: 36.61, note: 'שבוע עבודה 42 שעות (בענף המלונאות: בסיס 176 שעות חודשיות — ערך שעה 36.61 ₪).' },
              youth18: { monthly: 5348.40, hourly: 30.92, hotelHourly: 30.92, note: '83% משכר המינימום למבוגר לפי מחלק 173 שעות. איסור מוחלט על שעות נוספות ושבת.' },
              youth17: { monthly: 4832.89, hourly: 27.94, hotelHourly: 27.94, note: '75% משכר המינימום למבוגר לפי מחלק 173 שעות. מקסימום 40 שעות בשבוע.' },
              youth16: { monthly: 4510.70, hourly: 26.07, hotelHourly: 26.07, note: '70% משכר המינימום למבוגר לפי מחלק 173 שעות. איסור העסקה בשעות הלילה.' }
            };
            const cur = tiers[ageGroup];
            return (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl border border-emerald-300 dark:border-emerald-800 text-center">
                    <span className="text-xs text-emerald-900 dark:text-emerald-300 block font-bold">שכר מינימום חודשי</span>
                    <span className="text-2xl font-black text-emerald-950 dark:text-white font-mono mt-2 block">
                      ₪{cur.monthly.toLocaleString('he-IL', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 text-center">
                    <span className="text-xs text-slate-600 dark:text-slate-300 block font-bold">שכר מינימום שעתי (כללי)</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-2 block">
                      ₪{cur.hourly.toFixed(2)} / שעה
                    </span>
                  </div>

                  <div className="p-5 bg-brand-50 dark:bg-brand-950/50 rounded-3xl border border-brand-200 dark:border-brand-800 text-center">
                    <span className="text-xs text-brand-900 dark:text-brand-300 block font-bold">
                      {ageGroup === 'adult' ? 'שעתי בענף המלונאות (÷176)' : 'ערך שעה מדורג (÷173)'}
                    </span>
                    <span className="text-2xl font-black text-brand-950 dark:text-white font-mono mt-2 block">
                      ₪{cur.hotelHourly.toFixed(2)} / שעה
                    </span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs text-slate-700 dark:text-slate-300">
                  {cur.note}
                </div>
              </div>
            );
          })()}
        </div>
      )}

    </div>
  );
};
