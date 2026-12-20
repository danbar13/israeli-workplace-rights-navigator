import React, { useEffect } from 'react';
import { Lock, X, ShieldCheck, Database, ExternalLink, Mail } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl shadow-2xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 overflow-hidden text-right flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-l from-slate-900 via-brand-900 to-brand-800 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="privacy-policy-title" className="text-lg font-bold">
                מדיניות פרטיות
              </h2>
              <p className="text-[11px] text-slate-200">
                פורטל זכויות עובדי המלונאות — מהדורת אילת | עודכן לשנת 2026
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition cursor-pointer"
            aria-label="סגור מדיניות פרטיות"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            <p className="text-emerald-950 dark:text-emerald-200 font-semibold">
              הפרטיות שלכם חשובה לנו: הפורטל פועל באופן מקומי בדפדפן שלכם ואינו אוסף, שומר או מעביר פרטים מזהים, נתוני שכר או שאלות לשרתים חיצוניים.
            </p>
          </div>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              1. כללי ותחולה
            </h3>
            <p>
              מדיניות פרטיות זו מפרטת את אופן הטיפול במידע בעת השימוש בפורטל "זכויות עובדי המלונאות — מהדורת אילת", בהתאם להוראות <strong>חוק הגנת הפרטיות, התשמ"א-1981</strong> (לרבות תיקון 13 לחוק). השימוש באתר הינו אנונימי ואינו מחייב הרשמה, הזדהות או מסירת פרטים אישיים.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-1.5">
              <Database className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>2. מידע שנשמר מקומית בדפדפן בלבד (Local Storage)</span>
            </h3>
            <p>
              לצורך שיפור חוויית השימוש, האתר שומר במכשירכם המקומי בלבד (באמצעות <code className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs">localStorage</code>) את ההעדפות הטכניות הבאות:
            </p>
            <ul className="list-disc list-inside space-y-1 pr-2">
              <li>מצב המשתמש שנבחר (אזור עובדים או אזור משאבי אנוש וחשבות שכר).</li>
              <li>העדפת תצוגה (מצב יום או מצב לילה).</li>
              <li>הגדרות נגישות שהפעלתם (גודל גופן, ניגודיות, הדגשת קישורים וכדומה).</li>
              <li>חיווי כי קראתם ואישרתם את ההבהרה המשפטית.</li>
            </ul>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              נתונים אלו אינם נשלחים לשרת, אינם משותפים עם צדדים שלישיים וניתנים למחיקה מלאה בכל עת באמצעות ניקוי נתוני הגלישה בדפדפן.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              3. שאלות במלל חופשי ומחשבוני שכר
            </h3>
            <p>
              נתונים המוזנים במחשבוני השכר (שכר ברוטו, שעות משמרת, ותק או ניכויי מגורים) מעובדים באופן מקומי בדפדפן שלכם בלבד ואינם נשלחים לשרת. שאלות המוקלדות במנגנון "שאל שאלה חופשית" עשויות להיות מעובדות באמצעות שרת מאובטח (HTTPS) ומודל בינה מלאכותית לצורך הפקת תשובה בזמן אמת, ללא שמירת היסטוריית שיחות (<code className="px-1 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs">store: false</code>). <strong>אין להזין בשאלות פרטים אישיים מזהים</strong> כגון מספר תעודת זהות, שם מלא, טלפון או פרטי מעסיק מזהים.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-1.5">
              <ExternalLink className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>4. קישורים לאתרים חיצוניים</span>
            </h3>
            <p>
              האתר כולל קישורים למקורות חיצוניים רשמיים ומשפטיים (כגון אתר "כל זכות", נבו, פורטל Gov.il, רשות המסים, מלם שכר וחילן). בעת לחיצה על קישור חיצוני ומעבר לאתר צד ג', יחולו תנאי השימוש ומדיניות הפרטיות של אותו אתר, ואין למפעילי הפורטל שליטה או אחריות על מדיניותם.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              5. אבטחת מידע ותשתיות אירוח
            </h3>
            <p>
              האתר מוגש באמצעות חיבור מוצפן (HTTPS). תשתית האירוח עשויה לתעד נתוני תעבורה טכניים בסיסיים (כגון כתובת IP וזמני גישה) לצורכי אבטחה ותקינות שירות בלבד, ללא שיוך לתוכן השאלות או החישובים שלכם באתר.
            </p>
          </section>

          <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl space-y-1.5 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>יצירת קשר בנושאי פרטיות:</span>
            </h4>
            <p>בכל שאלה או בקשה הנוגעת למדיניות פרטיות זו ניתן לפנות אל:</p>
            <p>• <strong>מנהל הפורטל:</strong> דני ברקאי</p>
            <p>• <strong>דוא"ל לפניות פרטיות:</strong> privacy@danbar.ai</p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 dark:bg-slate-800/80 px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs transition cursor-pointer"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
};
