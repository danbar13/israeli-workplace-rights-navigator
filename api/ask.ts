import { GoogleGenAI } from '@google/genai';

interface VercelReq {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

// Simple in-memory per-IP rate limiter (per warm serverless instance)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

const VALID_CALC_TABS = new Set([
  'split',
  'weekend',
  'eilat_tax',
  'housing',
  'hotel_pension',
  'severance',
  'vacation',
  'convalescence',
  'minwage'
]);

const VALID_TOPICS: Record<string, { categoryId: string; title: string }> = {
  'eilat-allowance': { categoryId: 'eilat-special', title: 'תוספת אילת וים המלח' },
  'eilat-tax-credit': { categoryId: 'eilat-special', title: 'זיכוי מס הכנסה לתושבי אילת' },
  'jordanian-foreign-workers-eilat': { categoryId: 'eilat-special', title: 'עובדים יומיים מירדן ועובדים זרים במלונות אילת' },
  'split-shifts-hotel': { categoryId: 'split-shifts', title: 'פיצול משמרות בענף המלונאות' },
  'weekend-holiday-rates': { categoryId: 'weekend-holidays', title: 'תעריפי שבת, חג ולילה במלונאות' },
  'hotel-housing-meals': { categoryId: 'housing-meals', title: 'מגורי עובדים וכלכלה באילת' },
  'hotel-pension-severance-topic': { categoryId: 'hotel-pension-severance', title: 'פנסיה, פיצויים וקרן השתלמות במלונאות' },
  'severance-pay': { categoryId: 'severance', title: 'פיצויי פיטורים' },
  'annual-vacation': { categoryId: 'vacation', title: 'חופשה שנתית ופדיון' },
  'sick-leave-rights': { categoryId: 'sick-leave', title: 'ימי מחלה ומחלת ילד' },
  'hours-overtime': { categoryId: 'overtime-wages', title: 'שעות נוספות ושכר מינימום 2026' },
  'convalescence-pay': { categoryId: 'convalescence', title: 'דמי הבראה 2026' },
  'hearing-notice': { categoryId: 'notice-hearing', title: 'חובת שימוע והודעה מוקדמת' },
  'travel-slip-tips': { categoryId: 'travel-slip', title: 'נסיעות, טיפים ותלוש שכר' },
  'parenting-maternity-rights': { categoryId: 'parenting-maternity', title: 'תקופת לידה והורות' },
  'youth-work-hospitality': { categoryId: 'youth-work', title: 'העסקת נוער במלונאות' },
  'harassment-equality-topic': { categoryId: 'harassment-equality', title: 'מניעת הטרדה מינית ושוויון' },
  'courts-enforcement-topic': { categoryId: 'courts-enforcement', title: 'בתי דין לעבודה והתיישנות' }
};

const SYSTEM_KNOWLEDGE = `אתה יועץ מומחה לדיני עבודה בישראל, להסכם הקיבוצי הכללי בענף המלונאות (2023-2026, מס' 20230232) ולזכויות עובדים באילת.
ענה תמיד בעברית ברורה, מדויקת, מבוססת חוק וללא המצאות.

נתוני חוק והסכם עדכניים לשנת 2026 (חובה להיצמד לנתונים אלו):
- שכר מינימום מבוגר (מ-01.04.2026): 6,443.85 ₪ לחודש | 35.40 ₪ לשעה (במשק, מחלק 182) | 36.61 ₪ לשעה בענף המלונאות (בסיס משרה ענפי 176 שעות).
- שכר מינימום נוער (מחלק 173): עד 16: 26.07 ₪ (70%), 16-17: 27.94 ₪ (75%), 17-18: 30.92 ₪ (83%). איסור שעות נוספות ושבת לנוער.
- תוספת אילת (הסכם ענפי מלונאות, עדכון אוגוסט 2025 ו-2026): 383.09 ₪ לחודש למשרה מלאה (ים המלח: 236.20 ₪). עובדים חדשים מ-05.06.2023 זכאים לאחר 36 חודשי ותק. לפי פס"ד אחמד מונטילו נ' ישרוטל ודב"ע נד/3-111 — אסור להתנות בכתובת אילת בת"ז! רכיב פנסיוני מלא.
- זיכוי מס אילת (סעיף 11 לפקודת מס הכנסה / חוק אזור סחר חופשי באילת): 10% זיכוי ממס על יגיעה אישית לתושבי אילת שמרכז חייהם בעיר 12 חודשים רצופים ומעלה, עד תקרת הכנסה ~268,200 ₪ בשנה (~2,235 ₪ לחודש), כנגד אישור תושבות מעיריית אילת (טופס 1312/1312א).
- עובדים יומיים מירדן במלונות אילת (נוהל רשות האוכלוסין 9.6.0002, מעבר רבין, חוק עובדים זרים תשנ"א-1991): זכאים למלוא חוקי המגן וההסכם הקיבוצי במלונאות (מינימום, שעות נוספות, שבת 150%-200%, פיצול 7=8, חופשה, מחלה, הבראה, ותוספת אילת לפי הלכת מונטילו). כעובדים יומיים הגרים במדינה גובלת ושבים אליה מדי ערב — מוחרגים מחובת קרן הפיקדון הממשלתית לעובדים זרים (אך אם לנים בישראל חלות הוראות הפיקדון והמגורים ההולמים), וזכאים לפיצויים/סוציאליות לפי הדין. כתושבי חוץ אינם זכאים לזיכוי מס 10% של תושבי אילת. חובה על המעסיק: היתר העסקה תקף, חוזה עבודה בערבית, ביטוח רפואי פרטי הולם, ביטוח לאומי (נפגעי עבודה/פירוק/אמהות), בחירת 9 ימי חג לפי דת העובד, ואיסור פלילי על החזקת דרכון או ניכוי אגרות היתר.
- פיצול משמרות במלונאות: מקסימום פיצול אחד ביום, הפסקה עד 3 שעות, 7 שעות עבודה בפועל = 8 שעות שכר (מעבר ל-7 שעות בפועל = שעות נוספות 125%/150%), מנוחה של לפחות 8 שעות בין ימי עבודה.
- שבת וחג במלונות: 150% שעות 1-8, 175% שעות 9-10, 200% שעה 11+ (הלכת כהן). איסור העבדה 7 ימים ברצף או ברצף שבתות ללא רוטציה ומנוחת פיצוי (סעיף 17). זכות סירוב מטעמי דת (סעיף 9ג).
- פנסיה והשתלמות במלונאות: 6.5% תגמולי מעסיק + 8.33% פיצויים מלאים (סעיף 14 מלא) + 6% עובד; קרן השתלמות ענפית לאחר 36 חודשי ותק (7.5% מעסיק + 2.5% עובד).
- דמי הבראה 2026: 451.50 ₪ ליום במגזר הפרטי (השלמה של 33.50 ₪ למי ששולם לפי 418 ₪), 5-10 ימים לפי ותק.
- תקרות ניכוי מגורים וכלכלה: דיור כ-300-450 ₪ לפי מספר שותפים, הוצאות נלוות כ-145 ₪, נדרשת הסכמה מפורשת בכתב.
- בית הדין לעבודה המוסמך לאילת וים המלח: בית הדין האזורי לעבודה בבאר שבע. התיישנות שכר/פיצויים 7 שנים, פדיון חופשה 3 שנים, הלנת שכר 60 יום.

כללי מענה:
- במצב employee (עובד): הסבר פשוט, ישיר, מעשי ובגובה העיניים (גוף שני "מגיע לך...").
- במצב hr (משאבי אנוש וחשבות שכר): סגנון מקצועי, ציטוט סעיפי חוק והלכות, והנחיות יישום וציות למערכות שכר ונוכחות.
- אם השאלה חורגת מדיני עבודה בישראל, ציין זאת בנימוס והסבר שהפורטל מתמחה בדיני עבודה ומלונאות בישראל.`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string', description: 'תשובה ישירה, ברורה ומדויקת בעברית (2-4 משפטים).' },
    legalBasis: { type: 'string', description: 'הבסיס החוקי / סעיפי חוק / ההסכם הקיבוצי והפסיקה הרלוונטיים.' },
    rulesAndCalculation: {
      type: 'array',
      items: { type: 'string' },
      description: '3 עד 6 נקודות מפתח מעשיות, סכומים וכללי חישוב.'
    },
    pitfallsAndWarnings: {
      type: 'array',
      items: { type: 'string' },
      description: '1 עד 3 מלכודות או אזהרות חשובות (אופציונלי).'
    },
    recommendedSteps: {
      type: 'array',
      items: { type: 'string' },
      description: '2 עד 3 צעדים מעשיים שכדאי לעשות בפועל.'
    },
    followUpQuestions: {
      type: 'array',
      items: { type: 'string' },
      description: '3 שאלות המשך קצרות ורלוונטיות בעברית.'
    },
    calculatorTab: {
      type: 'string',
      description: 'מזהה מחשבון רלוונטי אחד מבין: split, weekend, eilat_tax, housing, hotel_pension, severance, vacation, convalescence, minwage — או מחרוזת ריקה אם אין מחשבון מתאים.'
    },
    topicId: {
      type: 'string',
      description: 'מזהה כרטיס מידע רלוונטי (למשל jordanian-foreign-workers-eilat, eilat-allowance, split-shifts-hotel, weekend-holiday-rates, hotel-housing-meals, sick-leave-rights, hearing-notice, travel-slip-tips, parenting-maternity-rights) או מחרוזת ריקה.'
    }
  },
  required: ['summary', 'legalBasis', 'rulesAndCalculation', 'recommendedSteps', 'followUpQuestions']
};

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(ip)) {
    return res.status(429).json({
      mode: 'fallback',
      error: 'בוצעו יותר מדי פניות בדקה האחרונה. נסה שוב בעוד מספר שניות.'
    });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
  const rawQuery = typeof body.query === 'string' ? body.query.trim().slice(0, 500) : '';
  const zone = body.zone === 'hr' ? 'hr' : 'employee';

  if (rawQuery.length < 2) {
    return res.status(400).json({ error: 'יש להזין שאלה בת שני תווים לפחות.' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ mode: 'fallback', reason: 'not_configured' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `מצב משתמש: ${zone === 'hr' ? 'משאבי אנוש וחשבות שכר (HR)' : 'עובד/ת (הסבר פשוט ונגיש)'}\nשאלת המשתמש: ${rawQuery}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input: prompt,
      system_instruction: SYSTEM_KNOWLEDGE,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: RESPONSE_SCHEMA
      }
    });

    const rawText = interaction.output_text;
    if (!rawText) {
      return res.status(200).json({ mode: 'fallback', reason: 'empty_output' });
    }

    const parsed = JSON.parse(rawText) as {
      summary?: string;
      legalBasis?: string;
      rulesAndCalculation?: string[];
      pitfallsAndWarnings?: string[];
      recommendedSteps?: string[];
      followUpQuestions?: string[];
      calculatorTab?: string;
      topicId?: string;
    };

    if (!parsed.summary || !Array.isArray(parsed.rulesAndCalculation)) {
      return res.status(200).json({ mode: 'fallback', reason: 'invalid_schema' });
    }

    let suggestedAction:
      | { label: string; tab: 'categories' | 'calculators'; calculatorTab?: string; categoryId?: string; topicId?: string }
      | undefined;

    if (parsed.calculatorTab && VALID_CALC_TABS.has(parsed.calculatorTab)) {
      const calcLabels: Record<string, string> = {
        split: 'לפתיחת מחשבון פיצול משמרות (7=8)',
        weekend: 'לפתיחת מחשבון שבת, חג ולילה',
        eilat_tax: 'לפתיחת מחשבון תוספת אילת והטבות מס',
        housing: 'לפתיחת מחשבון תקרות ניכוי מגורים וכלכלה',
        hotel_pension: 'לפתיחת מחשבון פנסיה והשתלמות מלונות',
        severance: 'לפתיחת מחשבון פיצויי פיטורים',
        vacation: 'לפתיחת מחשבון חופשה שנתית',
        convalescence: 'לפתיחת מחשבון דמי הבראה 2026',
        minwage: 'לפתיחת מחשבון שכר מינימום 2026 ונוער'
      };
      suggestedAction = {
        label: calcLabels[parsed.calculatorTab] || 'לפתיחת מחשבון השכר המתאים',
        tab: 'calculators',
        calculatorTab: parsed.calculatorTab
      };
    } else if (parsed.topicId && VALID_TOPICS[parsed.topicId]) {
      const t = VALID_TOPICS[parsed.topicId];
      suggestedAction = {
        label: `לפתיחת כרטיס מידע: ${t.title}`,
        tab: 'categories',
        categoryId: t.categoryId,
        topicId: parsed.topicId
      };
    }

    return res.status(200).json({
      mode: 'ai',
      answer: {
        summary: String(parsed.summary),
        legalBasis: String(parsed.legalBasis || 'דיני העבודה בישראל וההסכם הקיבוצי בענף המלונאות'),
        rulesAndCalculation: parsed.rulesAndCalculation.slice(0, 8).map(String),
        pitfallsAndWarnings: Array.isArray(parsed.pitfallsAndWarnings) && parsed.pitfallsAndWarnings.length > 0
          ? parsed.pitfallsAndWarnings.slice(0, 4).map(String)
          : undefined,
        recommendedSteps: Array.isArray(parsed.recommendedSteps) && parsed.recommendedSteps.length > 0
          ? parsed.recommendedSteps.slice(0, 4).map(String)
          : undefined,
        followUpQuestions: Array.isArray(parsed.followUpQuestions) && parsed.followUpQuestions.length > 0
          ? parsed.followUpQuestions.slice(0, 3).map(String)
          : undefined,
        suggestedAction,
        sourceNote: 'מענה חכם באמצעות Gemini AI המבוסס על מאגר דיני העבודה וההסכם הקיבוצי של הפורטל (אינו ייעוץ משפטי).',
        isFallback: false,
        zone
      }
    });
  } catch (err) {
    console.error('Gemini /api/ask error:', err instanceof Error ? err.message : 'unknown');
    return res.status(200).json({ mode: 'fallback', reason: 'ai_error' });
  }
}
