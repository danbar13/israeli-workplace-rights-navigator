import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle2, 
  Scale, 
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ListChecks,
  ChevronDown
} from 'lucide-react';
import { answerLaborQuestion, AnswerResponse, SuggestedAction } from '../data/qaEngine';
import { FREQUENT_SCENARIOS, UserZone } from '../data/laborRightsData';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  answerData?: AnswerResponse;
  isAiPowered?: boolean;
  timestamp: string;
}

interface InteractiveChatProps {
  zone?: UserZone;
  initialQuery?: string;
  initialQueryKey?: number;
  onBackHome?: () => void;
  onNavigateAction?: (action: SuggestedAction) => void;
}

export const InteractiveChat: React.FC<InteractiveChatProps> = ({ 
  zone = 'employee',
  initialQuery,
  initialQueryKey = 0,
  onBackHome,
  onNavigateAction 
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showScenariosWhenActive, setShowScenariosWhenActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const latestMessageRef = useRef<HTMLDivElement>(null);
  const lastHandledQueryKeyRef = useRef<number>(0);

  useEffect(() => {
    if (!initialQuery) {
      inputRef.current?.focus();
    }
  }, [initialQuery]);

  useEffect(() => {
    if (messages.length > 2) {
      latestMessageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, isProcessing]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim().slice(0, 500);
    if (!query || isProcessing) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setShowScenariosWhenActive(false);
    if (!textToSend) setInputText('');
    setIsProcessing(true);

    let responseData: AnswerResponse | null = null;
    let usedAi = false;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14000);
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, zone }),
        signal: controller.signal
      });
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        if (data?.mode === 'ai' && data?.answer?.summary) {
          responseData = data.answer as AnswerResponse;
          usedAi = true;
        }
      }
    } catch {
      // Graceful fallback to local knowledge engine
    }

    if (!responseData) {
      responseData = answerLaborQuestion(query, zone);
    }

    const botMsg: Message = {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: responseData.summary,
      answerData: responseData,
      isAiPowered: usedAi,
      timestamp: new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, botMsg]);
    setIsProcessing(false);
  };

  useEffect(() => {
    if (initialQuery && initialQueryKey > 0 && initialQueryKey !== lastHandledQueryKeyRef.current) {
      lastHandledQueryKeyRef.current = initialQueryKey;
      handleSendMessage(initialQuery);
    }
  }, [initialQuery, initialQueryKey]);

  const handleResetChat = () => {
    setMessages([]);
    setInputText('');
    setShowScenariosWhenActive(false);
    inputRef.current?.focus();
  };

  const hasConversation = messages.length > 0 || isProcessing;

  return (
    <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4" dir="rtl">
      {/* Slim Top Utility Row */}
      <div className="flex items-center justify-between gap-2">
        {onBackHome ? (
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-brand-700 dark:hover:text-brand-300 transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>חזרה לדף הבית</span>
          </button>
        ) : (
          <div />
        )}

        {hasConversation && (
          <button
            type="button"
            onClick={handleResetChat}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2.5 py-1.5 rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>שיחה חדשה</span>
          </button>
        )}
      </div>

      {/* Prominent, Immediately Visible Question Composer (matches HomeHub clarity) */}
      <section
        className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-md border text-white transition-colors ${
          zone === 'employee'
            ? 'bg-gradient-to-l from-slate-900 via-slate-900 to-sky-950 border-amber-500/40'
            : 'bg-gradient-to-l from-slate-950 via-brand-900 to-brand-950 border-brand-700/50'
        }`}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-white/10 rounded-xl border border-white/15 shrink-0">
                <Bot className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base sm:text-xl font-black text-white leading-tight">
                    שאל שאלה חופשית וקבל תשובה
                  </h2>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-200 text-[10px] sm:text-[11px] rounded-full font-bold border border-emerald-400/30 whitespace-nowrap">
                    מענה מיידי בשפה חופשית
                  </span>
                </div>
                {!hasConversation && (
                  <p className="text-xs sm:text-sm text-slate-200/90 mt-0.5">
                    {zone === 'employee'
                      ? 'כתבו כל שאלה או מקרה מהעבודה במילים שלכם וקבלו תשובה ברורה לפי ההסכם הקיבוצי, נספח אילת ודיני העבודה.'
                      : 'הזינו שאלה משפטית או חשבותית במלל חופשי וקבלו ניתוח מבוסס סעיפי ההסכם הקיבוצי, נספח אילת והחקיקה.'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Primary Input Form — Clear & High-Contrast like HomeHub */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white dark:bg-slate-900 p-1.5 sm:p-2 rounded-2xl shadow-lg border border-white/25 transition ${
              zone === 'employee'
                ? 'focus-within:ring-2 focus-within:ring-amber-400'
                : 'focus-within:ring-2 focus-within:ring-brand-400'
            }`}
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={500}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                zone === 'employee'
                  ? 'תאר את המקרה שלך או שאל שאלה (לדוגמה: כמה תוספת אילת מגיעה לי, פוטרתי אחרי שנה, כמה מותר לנכות על דירה)...'
                  : 'הזן שאלה מקצועית (לדוגמה: פיצול משמרות סעיף 20, תקרות ניכוי דיור, העסקת עובדים מירדן)...'
              }
              aria-label="שאל שאלה חופשית"
              className="flex-1 px-3.5 py-2.5 text-sm sm:text-base bg-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isProcessing}
              className={`px-5 py-2.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed ${
                zone === 'employee'
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-brand-600 hover:bg-brand-500 text-white'
              }`}
            >
              <span>{isProcessing ? 'בודק...' : 'שאל עכשיו'}</span>
              <Send className="w-4 h-4 transform rotate-180" />
            </button>
          </form>

          {/* Preset Scenario Chips — Visible immediately on empty state, compact toggle when conversation is active */}
          {!hasConversation ? (
            <div className="space-y-2 pt-1">
              <span className="text-xs font-semibold text-slate-300 block">
                תרחישים נפוצים לבדיקה מהירה בלחיצה אחת:
              </span>
              <div className="flex flex-wrap gap-2">
                {FREQUENT_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSendMessage(sc.question)}
                    className="text-xs px-3 py-1.5 bg-white/10 hover:bg-white/20 text-slate-100 border border-white/20 rounded-xl transition flex items-center gap-1.5 font-medium cursor-pointer text-right"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>{sc.question}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => setShowScenariosWhenActive((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>תרחישים נפוצים לבדיקה מהירה</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showScenariosWhenActive ? 'rotate-180' : ''}`} />
              </button>
              {showScenariosWhenActive && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {FREQUENT_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSendMessage(sc.question)}
                      className="text-xs px-3 py-1.5 bg-white/10 hover:bg-white/20 text-slate-100 border border-white/20 rounded-xl transition flex items-center gap-1.5 font-medium cursor-pointer text-right"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>{sc.question}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Conversation / Answers Area — Only renders once a question is asked (no giant empty box) */}
      {hasConversation && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm p-4 sm:p-6 space-y-4 transition-colors">
          {messages.map((msg, index) => (
            <div 
              key={msg.id}
              ref={index === messages.length - 1 ? latestMessageRef : undefined}
              className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold ${
                msg.sender === 'user' ? 'bg-slate-800 dark:bg-slate-700' : 'bg-brand-600 dark:bg-brand-500'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              </div>

              {/* Bubble */}
              <div className={`max-w-[88%] sm:max-w-[85%] rounded-3xl p-4 sm:p-5 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand-600 dark:bg-brand-600 text-white rounded-tl-none font-medium'
                  : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-tr-none border border-slate-200 dark:border-slate-700/80 shadow-2xs'
              }`}>
                {msg.sender === 'user' ? (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                ) : (
                  <div className="space-y-4">
                    {/* Direct Answer / Summary */}
                    <div className="text-slate-900 dark:text-white text-sm sm:text-base font-semibold leading-relaxed">
                      {msg.text}
                    </div>

                    {msg.answerData && (
                      <div className="space-y-3.5 pt-3 border-t border-slate-200/80 dark:border-slate-700/80">
                        
                        {/* Key Points / Rules */}
                        {msg.answerData.rulesAndCalculation && msg.answerData.rulesAndCalculation.length > 0 && (
                          <div className="space-y-2 bg-white/80 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-800">
                            <h4 className="font-bold text-xs text-brand-800 dark:text-brand-300 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                              <span>עיקרי הדברים, חישובים והוראות הדין:</span>
                            </h4>
                            <ul className="space-y-1.5 pr-1">
                              {msg.answerData.rulesAndCalculation.map((rule, idx) => (
                                <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2">
                                  <span className="text-brand-500 font-bold select-none">•</span>
                                  <span>{rule}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Warnings / Pitfalls (if any) */}
                        {msg.answerData.pitfallsAndWarnings && msg.answerData.pitfallsAndWarnings.length > 0 && (
                          <div className="p-3.5 bg-amber-500/10 dark:bg-amber-500/15 rounded-2xl border border-amber-300/40 dark:border-amber-500/30 text-xs text-amber-950 dark:text-amber-200 space-y-1.5">
                            <div className="font-bold flex items-center gap-1.5 text-amber-900 dark:text-amber-300">
                              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                              <span>שים לב למלכודות ודגשים חשובים:</span>
                            </div>
                            <ul className="space-y-1 pr-1">
                              {msg.answerData.pitfallsAndWarnings.map((pit, idx) => (
                                <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                                  <span className="text-amber-600 dark:text-amber-400 font-bold">•</span>
                                  <span>{pit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Recommended Practical Steps (if any) */}
                        {msg.answerData.recommendedSteps && msg.answerData.recommendedSteps.length > 0 && (
                          <div className="p-3 bg-sky-500/10 dark:bg-sky-500/15 rounded-2xl border border-sky-300/40 dark:border-sky-500/30 text-xs text-sky-950 dark:text-sky-200 space-y-1">
                            <div className="font-bold flex items-center gap-1.5 text-sky-900 dark:text-sky-300">
                              <ListChecks className="w-4 h-4 text-sky-600 dark:text-sky-400 flex-shrink-0" />
                              <span>מה כדאי לעשות בפועל:</span>
                            </div>
                            <ul className="space-y-1 pr-1">
                              {msg.answerData.recommendedSteps.map((step, idx) => (
                                <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                                  <span className="text-sky-600 dark:text-sky-400 font-bold">✓</span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Internal Portal Action Button */}
                        {msg.answerData.suggestedAction && onNavigateAction && (
                          <div className="pt-1">
                            <button
                              onClick={() => onNavigateAction(msg.answerData!.suggestedAction!)}
                              className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs transition shadow-xs cursor-pointer group"
                            >
                              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:translate-x-[-2px]" />
                              <span>{msg.answerData.suggestedAction.label}</span>
                            </button>
                          </div>
                        )}

                        {/* Follow-up Questions Suggestions */}
                        {msg.answerData.followUpQuestions && msg.answerData.followUpQuestions.length > 0 && (
                          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
                            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                              שאלות המשך מומלצות:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {msg.answerData.followUpQuestions.map((q, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleSendMessage(q)}
                                  className="text-xs px-2.5 py-1.5 bg-white dark:bg-slate-900 hover:bg-brand-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-brand-600 dark:hover:text-brand-300 rounded-xl transition border border-slate-200 dark:border-slate-700/80 cursor-pointer flex items-center gap-1.5 shadow-2xs font-medium"
                                >
                                  <Sparkles className="w-3 h-3 text-brand-500" />
                                  <span>{q}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Clean footer line with legal reference */}
                        <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 gap-2 border-t border-slate-100 dark:border-slate-800">
                          {msg.answerData.legalBasis && (
                            <span className="flex items-center gap-1 font-medium">
                              <Scale className="w-3.5 h-3.5 text-slate-400" />
                              <span>{msg.answerData.legalBasis}</span>
                            </span>
                          )}
                          <span>{msg.answerData.sourceNote}</span>

                          {msg.answerData.externalRefUrl && (
                            <a
                              href={msg.answerData.externalRefUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:underline"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>{msg.answerData.externalRefTitle || 'מקור משפטי להרחבה'}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-600 dark:bg-brand-500 flex items-center justify-center text-white text-xs">
                <Scale className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 rounded-3xl rounded-tr-none p-3.5 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                <span>בודק את הוראות ההסכם הקיבוצי ודיני העבודה במאגר הפורטל...</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
