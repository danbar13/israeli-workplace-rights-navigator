import React, { useState, useEffect, useMemo } from 'react';
import {
  Palmtree,
  Building2,
  Scale,
  Search,
  X,
  ChevronLeft,
  Sparkles,
  BookOpen,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { TOPICS_DATA, RightTopic, UserZone, RightScope } from '../data/laborRightsData';
import { TopicDetailModal } from './TopicDetailModal';

interface CategoriesGridProps {
  zone: UserZone;
  initialScope?: RightScope | 'all';
  initialCategoryId?: string | null;
  initialTopicId?: string | null;
  navKey?: number;
  onBackHome?: () => void;
}

export const CategoriesGrid: React.FC<CategoriesGridProps> = ({
  zone,
  initialScope,
  initialCategoryId,
  initialTopicId,
  navKey = 0,
  onBackHome
}) => {
  const [selectedScope, setSelectedScope] = useState<RightScope | 'all'>(() => {
    if (initialScope) return initialScope;
    return zone === 'employee' ? 'eilat' : 'all';
  });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategoryId ?? null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<RightTopic | null>(() => {
    if (initialTopicId) {
      return TOPICS_DATA.find((t) => t.id === initialTopicId) || null;
    }
    return null;
  });

  useEffect(() => {
    if (navKey > 0) {
      setSearchQuery('');
      if (initialScope) {
        setSelectedScope(initialScope);
        setSelectedCategory(null);
      }
      if (initialCategoryId !== undefined) {
        setSelectedCategory(initialCategoryId);
        if (initialCategoryId) setSelectedScope('all');
      }
      if (initialTopicId) {
        const matched = TOPICS_DATA.find((t) => t.id === initialTopicId) || null;
        setSelectedTopic(matched);
        if (matched) {
          setSelectedScope(matched.scope);
          setSelectedCategory(null);
        }
      }
    }
  }, [initialScope, initialCategoryId, initialTopicId, navKey]);

  const counts = useMemo(
    () => ({
      eilat: TOPICS_DATA.filter((t) => t.scope === 'eilat').length,
      nationwide: TOPICS_DATA.filter((t) => t.scope === 'nationwide').length,
      general: TOPICS_DATA.filter((t) => t.scope === 'general').length,
      all: TOPICS_DATA.length
    }),
    []
  );

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOPICS_DATA.filter((topic) => {
      if (q) {
        const haystack = [
          topic.title,
          topic.subtitle,
          topic.lawName,
          topic.summary,
          topic.employeeSummary,
          topic.hrSummary,
          ...topic.tags,
          ...topic.keyPoints,
          ...topic.pitfalls
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
        return true;
      }

      if (selectedCategory && topic.categoryId !== selectedCategory) {
        return false;
      }
      if (selectedScope !== 'all' && topic.scope !== selectedScope) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedScope]);

  const groups: {
    id: RightScope | 'all';
    title: string;
    subtitle: string;
    count: number;
    icon: React.ReactNode;
    activeClass: string;
  }[] = [
    {
      id: 'eilat',
      title: 'אילת ועובדים מירדן',
      subtitle: 'תוספת אילת, מס 10%, עובדים מירדן, מגורים',
      count: counts.eilat,
      icon: <Palmtree className="w-5 h-5" />,
      activeClass: 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm'
    },
    {
      id: 'nationwide',
      title: 'הסכם ענף המלונאות',
      subtitle: 'פיצול משמרות 7=8, שבת 150%-200%, פנסיה 7.5%',
      count: counts.nationwide,
      icon: <Building2 className="w-5 h-5" />,
      activeClass: 'bg-sky-700 text-white border-sky-700 shadow-sm'
    },
    {
      id: 'general',
      title: 'זכויות עבודה כלליות',
      subtitle: 'חופשה, מחלה, הבראה, מינימום, פיטורים, נוער',
      count: counts.general,
      icon: <Scale className="w-5 h-5" />,
      activeClass: 'bg-brand-700 text-white border-brand-700 shadow-sm'
    },
    {
      id: 'all',
      title: 'כל הנושאים יחד',
      subtitle: `כל ${counts.all} הנושאים במאגר`,
      count: counts.all,
      icon: <BookOpen className="w-5 h-5" />,
      activeClass: 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-sm'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6" dir="rtl">
      {/* Top Breadcrumb + Page Title */}
      <div className="space-y-3">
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

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {zone === 'employee' ? 'מדריך הזכויות לפי נושא' : 'מאגר הזכויות וההסכמים המלא'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              בחר מדור אחד מתוך השלושה או חפש מילה חופשית — לחץ על כל כרטיס לקריאת ההסבר המלא.
            </p>
          </div>

          {/* Inline Instant Search */}
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              maxLength={200}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש מהיר (למשל: ירדני, הבראה, שבת...)"
              aria-label="חיפוש במדריך הזכויות"
              className="w-full pr-10 pl-9 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none shadow-2xs"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                aria-label="נקה חיפוש"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3+1 Clean Domain Selector Cards (Replaces the crowded 17-tile wall!) */}
      {!searchQuery && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {groups.map((grp) => {
            const isActive = !selectedCategory && selectedScope === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => {
                  setSelectedScope(grp.id);
                  setSelectedCategory(null);
                }}
                className={`text-right p-4 rounded-2xl border transition flex flex-col justify-between gap-2.5 cursor-pointer ${
                  isActive
                    ? grp.activeClass
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-brand-400 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="shrink-0">{grp.icon}</span>
                  <span
                    className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                      isActive
                        ? grp.id === 'eilat'
                          ? 'bg-slate-950 text-amber-300'
                          : 'bg-black/20 text-current'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {grp.count}
                  </span>
                </div>
                <div>
                  <div className="font-black text-sm leading-snug">{grp.title}</div>
                  <div
                    className={`text-[11px] mt-0.5 leading-snug line-clamp-2 ${
                      isActive ? 'opacity-90' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {grp.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2.5">
        <span className="font-bold text-slate-900 dark:text-white">
          {searchQuery
            ? `תוצאות חיפוש עבור "${searchQuery}" (${filteredTopics.length})`
            : `מציג ${filteredTopics.length} נושאים`}
        </span>
        {(searchQuery || selectedCategory) && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory(null);
              setSelectedScope('all');
            }}
            className="text-brand-700 dark:text-brand-400 hover:underline font-bold cursor-pointer"
          >
            הצג את כל {TOPICS_DATA.length} הנושאים
          </button>
        )}
      </div>

      {/* Empty Search Fallback -> Kol Zchut */}
      {filteredTopics.length === 0 ? (
        <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-4 max-w-xl mx-auto shadow-xs">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 rounded-full flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              לא נמצאו כרטיסי מידע עבור "{searchQuery}"
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              אפשר לשאול את השאלה במסך "שאל שאלה חופשית", או לחפש ישירות באתר "כל זכות".
            </p>
          </div>
          <a
            href={`https://www.kolzchut.org.il/he/מיוחד:חיפוש?search=${encodeURIComponent(searchQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>חפש "{searchQuery}" באתר "כל זכות"</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ) : (
        /* Focused Topics Grid (2 columns for comfortable reading!) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`text-right rounded-3xl border p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                topic.isEilatSpecial
                  ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800/70 hover:border-amber-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-500/60'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    {topic.scope === 'eilat' && (
                      <span className="text-[11px] font-black text-amber-950 dark:text-amber-200 bg-amber-100 dark:bg-amber-900/60 px-2.5 py-0.5 rounded-lg border border-amber-300 dark:border-amber-700/60 flex items-center gap-1">
                        <Palmtree className="w-3 h-3 text-amber-700 dark:text-amber-300" />
                        אילת
                      </span>
                    )}
                    {topic.scope === 'nationwide' && (
                      <span className="text-[11px] font-bold text-sky-900 dark:text-sky-200 bg-sky-100 dark:bg-sky-900/60 px-2.5 py-0.5 rounded-lg border border-sky-300 dark:border-sky-700/60">
                        מלונאות ארצי
                      </span>
                    )}
                    {topic.scope === 'general' && (
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                        חוק כללי
                      </span>
                    )}
                  </div>

                  {topic.updates2026 && (
                    <span className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      2026
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-400 transition leading-snug">
                    {topic.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                    {zone === 'employee' ? topic.employeeSummary : topic.hrSummary}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-brand-700 dark:text-brand-400">
                <span>{zone === 'employee' ? 'קרא הסבר פשוט ומלא' : 'לסעיפי החוק והאסמכתאות'}</span>
                <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Topic Detail Modal */}
      <TopicDetailModal
        topic={selectedTopic}
        onClose={() => setSelectedTopic(null)}
        zone={zone}
      />
    </div>
  );
};
