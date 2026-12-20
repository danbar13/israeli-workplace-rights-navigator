import React, { useState, useEffect } from 'react';
import { Header, MainTab } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { DisclaimerModal } from './components/DisclaimerModal';
import { CategoriesGrid } from './components/CategoriesGrid';
import { InteractiveChat } from './components/InteractiveChat';
import { Calculators, CalculatorTab } from './components/Calculators';
import { LawsSummary } from './components/LawsSummary';
import { Footer } from './components/Footer';
import { AccessibilityMenu } from './components/AccessibilityMenu';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { AccessibilityStatementModal } from './components/AccessibilityStatementModal';
import { RightScope, UserZone } from './data/laborRightsData';
import { SuggestedAction } from './data/qaEngine';

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [targetCalculatorTab, setTargetCalculatorTab] = useState<CalculatorTab | null>(null);
  const [targetScope, setTargetScope] = useState<RightScope | 'all' | undefined>(undefined);
  const [targetCategoryId, setTargetCategoryId] = useState<string | null | undefined>(undefined);
  const [targetTopicId, setTargetTopicId] = useState<string | null>(null);
  const [pendingQuery, setPendingQuery] = useState<string>('');
  const [pendingQueryKey, setPendingQueryKey] = useState<number>(0);
  const [navKey, setNavKey] = useState<number>(0);

  const handleSetActiveTab = (tab: MainTab) => {
    setTargetTopicId(null);
    setTargetCategoryId(undefined);
    setTargetScope(undefined);
    if (tab === 'calculators') {
      setTargetCalculatorTab(null);
      setNavKey((k) => k + 1);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAskFromHome = (query: string) => {
    setPendingQuery(query);
    setPendingQueryKey((k) => k + 1);
    setActiveTab('chat');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenCalculator = (calcTab: CalculatorTab) => {
    setTargetCalculatorTab(calcTab);
    setNavKey((k) => k + 1);
    setActiveTab('calculators');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenRightsGroup = (scope: RightScope | 'all') => {
    setTargetScope(scope);
    setTargetCategoryId(null);
    setTargetTopicId(null);
    setNavKey((k) => k + 1);
    setActiveTab('categories');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateAction = (action: SuggestedAction) => {
    if (action.tab === 'calculators') {
      setTargetCalculatorTab(action.calculatorTab ?? null);
      setTargetTopicId(null);
      setTargetCategoryId(undefined);
      setTargetScope(undefined);
      setNavKey((k) => k + 1);
      setActiveTab('calculators');
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (action.tab === 'categories' || action.tab === 'search') {
      setTargetCategoryId(action.categoryId ?? null);
      setTargetTopicId(action.topicId ?? null);
      setTargetScope(action.tab === 'search' ? 'all' : undefined);
      setNavKey((k) => k + 1);
      setActiveTab('categories');
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    setNavKey((k) => k + 1);
    setActiveTab(action.tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const [zone, setZone] = useState<UserZone>(() => {
    try {
      const savedZone = localStorage.getItem('labor_portal_zone');
      if (savedZone === 'employee' || savedZone === 'hr') {
        return savedZone;
      }
      return 'employee';
    } catch {
      return 'employee';
    }
  });

  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState<boolean>(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [isAccessibilityStatementOpen, setIsAccessibilityStatementOpen] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem('labor_rights_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const handleSetZone = (newZone: UserZone) => {
    setZone(newZone);
    try {
      localStorage.setItem('labor_portal_zone', newZone);
    } catch {}
  };

  useEffect(() => {
    try {
      if (isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('labor_rights_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('labor_rights_theme', 'light');
      }
    } catch {}
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
  };

  const [hasAcknowledgedDisclaimer, setHasAcknowledgedDisclaimer] = useState<boolean>(() => {
    try {
      return localStorage.getItem('labor_rights_disclaimer_ack') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const hasAcknowledged = localStorage.getItem('labor_rights_disclaimer_ack');
      if (!hasAcknowledged) {
        setIsDisclaimerOpen(true);
      }
    } catch {
      setIsDisclaimerOpen(true);
    }
  }, []);

  const handleAcknowledgeDisclaimer = () => {
    try {
      localStorage.setItem('labor_rights_disclaimer_ack', 'true');
    } catch {}
    setHasAcknowledgedDisclaimer(true);
    setIsDisclaimerOpen(false);
  };

  const handleDismissBanner = () => {
    try {
      localStorage.setItem('labor_rights_disclaimer_ack', 'true');
    } catch {}
    setHasAcknowledgedDisclaimer(true);
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-hebrew text-slate-900 dark:text-slate-100 transition-colors duration-200"
      dir="rtl"
    >
      {/* Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 focus:z-50 focus:bg-brand-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:shadow-lg focus:outline-none"
      >
        דלג לתוכן המרכזי
      </a>

      {/* Legal Disclaimer Banner (only before initial acknowledgment) */}
      {!hasAcknowledgedDisclaimer && (
        <DisclaimerBanner
          onOpenModal={() => setIsDisclaimerOpen(true)}
          onDismiss={handleDismissBanner}
        />
      )}

      {/* Main Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        zone={zone}
        setZone={handleSetZone}
        onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Focused Single-Purpose Screen Area */}
      <main
        id="main-content"
        className={`flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 ${
          activeTab === 'chat' ? 'py-3 sm:py-5' : 'py-5 sm:py-8'
        }`}
      >
        {activeTab === 'home' && (
          <HomeHub
            zone={zone}
            onAskQuestion={handleAskFromHome}
            onNavigateTab={handleSetActiveTab}
            onOpenCalculator={handleOpenCalculator}
            onOpenRightsGroup={handleOpenRightsGroup}
          />
        )}

        {activeTab === 'chat' && (
          <InteractiveChat
            zone={zone}
            initialQuery={pendingQuery}
            initialQueryKey={pendingQueryKey}
            onBackHome={() => handleSetActiveTab('home')}
            onNavigateAction={handleNavigateAction}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesGrid
            zone={zone}
            initialScope={targetScope}
            initialCategoryId={targetCategoryId}
            initialTopicId={targetTopicId}
            navKey={navKey}
            onBackHome={() => handleSetActiveTab('home')}
          />
        )}

        {activeTab === 'calculators' && (
          <Calculators
            zone={zone}
            initialTab={targetCalculatorTab}
            navKey={navKey}
            onBackHome={() => handleSetActiveTab('home')}
          />
        )}

        {activeTab === 'laws' && (
          <LawsSummary onBackHome={() => handleSetActiveTab('home')} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenAccessibility={() => setIsAccessibilityStatementOpen(true)}
      />

      {/* Accessibility Widget */}
      <AccessibilityMenu
        isDark={isDark}
        onToggleDarkMode={toggleDarkMode}
        onOpenStatement={() => setIsAccessibilityStatementOpen(true)}
      />

      {/* Modals */}
      <DisclaimerModal
        isOpen={isDisclaimerOpen}
        onClose={() => setIsDisclaimerOpen(false)}
        onAcknowledge={handleAcknowledgeDisclaimer}
      />
      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
      <AccessibilityStatementModal
        isOpen={isAccessibilityStatementOpen}
        onClose={() => setIsAccessibilityStatementOpen(false)}
      />
    </div>
  );
}

export default App;
