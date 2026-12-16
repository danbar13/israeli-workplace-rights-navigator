import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface AccessibilityStatementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityStatementModal: React.FC<AccessibilityStatementModalProps> = ({
  isOpen,
  onClose
}) => {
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
      aria-labelledby="accessibility-statement-title"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl shadow-2xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 overflow-hidden text-right flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-l from-brand-800 to-brand-700 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 flex-shrink-0" />
            <h2 id="accessibility-statement-title" className="font-bold text-lg">
              הצהרת נגישות (תקן ישראלי 5568 ברמה AA)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition cursor-pointer"
            aria-label="סגור הצהרת נגישות"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            פורטל <strong>"זכויות עובדי המלונאות — מהדורת אילת"</strong> מחויב להענקת חוויית שימוש נגישה, שוויונית ומכבדת לכלל המשתמשים, לרבות אנשים עם מוגבלויות, בהתאם ל<strong>חוק שוויון זכויות לאנשים עם מוגבלות, תשנ"ח-1998</strong> ולתקנות שהותקנו מכוחו.
          </p>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              רמת הנגישות באתר:
            </h3>
            <ul className="list-disc list-inside space-y-1.5 pr-2">
              <li>האתר עומד בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), תשע"ג-2013.</li>
              <li>ההתאמות בוצעו בהתאם לתקן הישראלי ת"י 5568 ברמת נגישות AA, המבוסס על הנחיות W3C הבינלאומיות (WCAG 2.1).</li>
              <li>האתר מותאם לתצוגה ושימוש במגוון דפדפנים מודרניים ובמכשירים ניידים, תוך שמירה על יחסי ניגודיות תקינים לקריאות מיטבית.</li>
              <li>קיימת תמיכה מלאה בכיווניות מימין לשמאל (RTL), קישור "דלג לתוכן המרכזי", ותמיכה בתוכנות קוראות מסך באמצעות תגיות ARIA ומבנה סמנטי תקין.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              אמצעי הנגישות המוטמעים באתר:
            </h3>
            <ul className="list-disc list-inside space-y-1.5 pr-2">
              <li>תפריט נגישות ייעודי (בפינה השמאלית התחתונה) המאפשר הגדלת טקסט עד 130%, גופן קריא, ניגודיות גבוהה, גווני אפור, הדגשת קישורים וכותרות, סמן מוגדל ועצירת אנימציות.</li>
              <li>תמיכה מלאה במצב לילה (Dark Mode) להפחתת סינוור והקלה על קריאה ממושכת.</li>
              <li>ניווט מלא באמצעות מקלדת (Tab / Shift+Tab / Enter / Esc) וסגירת חלונות קופצים במקש Esc.</li>
              <li>טקסטים חלופיים ותיאורים נגישים (Aria labels) לכפתורים ולקישורים.</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              סייג לגבי מסמכים ואתרים חיצוניים:
            </h3>
            <p>
              חלק מהקישורים באתר מפנים למסמכי PDF חיצוניים (כגון נוסח ההסכם הקיבוצי) או לאתרים ממשלתיים ומשפטיים חיצוניים שאינם בשליטת מפעילי הפורטל, וייתכן שחלקם טרם הונגשו במלואם על ידי בעליהם.
            </p>
          </div>

          <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl space-y-1.5 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-900 dark:text-white">
              פניות בנושא נגישות ורכז נגישות:
            </h4>
            <p>אם נתקלתם בקושי בגלישה באתר או שיש לכם הצעה לשיפור הנגישות, נשמח לעמוד לרשותכם ולטפל בפנייה בהקדם:</p>
            <p>• <strong>רכז נגישות:</strong> דני ברקאי</p>
            <p>• <strong>דוא"ל לפניות נגישות:</strong> accessibility@danbar.ai</p>
            <p>• <strong>מועד עדכון ההצהרה האחרון:</strong> 2026</p>
          </div>
        </div>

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
