import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FarmerFeedbackSection } from './components/FarmerFeedbackSection';
import { OverviewDashboard } from './components/OverviewDashboard';
import { SoilClassificationHelper } from './components/SoilClassificationHelper';
import { WeatherMarketModule } from './components/WeatherMarketModule';
import { TRANSLATIONS } from './data/translations';
import { ActiveSection, Language } from './types';
import { stopSpeaking } from './utils/speech';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');
  const [lang, setLang] = useState<Language>('mr');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleNavigate = (section: ActiveSection) => {
    stopSpeaking();
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (newLang: Language) => {
    stopSpeaking();
    setLang(newLang);
  };

  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'soil', label: t.nav.soil },
    { id: 'weather', label: t.nav.weather },
    { id: 'feedback', label: t.nav.feedback },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1C1917]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-xs border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="text-base sm:text-lg font-bold tracking-tight text-[#14532D] font-editorial whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            {t.brandTitle}
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
            aria-label="Primary sections"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#14532D] border-[#14532D] font-semibold'
                      : 'text-[#57534E] border-transparent hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('feedback')}
              className="hidden sm:inline-flex px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.ctaFeedback}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-[#D6D0C4] text-[#1C1917] hover:bg-[#F2EFE8] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#E2DDD3] bg-[#FAF9F5] px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#1C1917] hover:bg-[#F2EFE8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Prominent Language Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2DDD3]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#57534E]">
            <span>{t.toolbar.studyLocation}</span>
            <span aria-hidden="true">·</span>
            <span>{t.toolbar.visitDate}</span>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-xs sm:text-sm font-medium text-[#57534E]">
              {t.toolbar.languageLabel}:
            </span>
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F2EFE8] rounded-lg border border-[#E2DDD3]"
              role="group"
              aria-label="Language selector"
            >
              {(
                [
                  ['mr', 'मराठी'],
                  ['hi', 'हिंदी'],
                  ['en', 'English'],
                ] as [Language, string][]
              ).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLanguageChange(code)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === code
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeSection === 'overview' && (
          <OverviewDashboard lang={lang} t={t} onNavigate={handleNavigate} />
        )}
        {activeSection === 'soil' && <SoilClassificationHelper lang={lang} t={t} />}
        {activeSection === 'weather' && <WeatherMarketModule lang={lang} t={t} />}
        {activeSection === 'feedback' && <FarmerFeedbackSection lang={lang} t={t} />}
      </main>

      <footer className="border-t border-[#E2DDD3] bg-[#F2EFE8] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#57534E]">
          <div>
            <p className="font-semibold text-[#1C1917]">{t.footer.caption}</p>
            <p className="mt-0.5">{t.footer.subcaption}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className="hover:text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
