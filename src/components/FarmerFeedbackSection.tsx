import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, RotateCcw, Search, Trash2 } from 'lucide-react';
import { INITIAL_FEEDBACK_ENTRIES } from '../data/projectData';
import { TranslationBundle } from '../data/translations';
import { FarmerFeedbackEntry, Language } from '../types';
import { ListenButton } from './ListenButton';

interface FarmerFeedbackSectionProps {
  lang: Language;
  t: TranslationBundle;
}

const STORAGE_KEY = 'chikhli_smart_agri_feedback_v1';

export const FarmerFeedbackSection: React.FC<FarmerFeedbackSectionProps> = ({ lang, t }) => {
  const [entries, setEntries] = useState<FarmerFeedbackEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial entries
    }
    return INITIAL_FEEDBACK_ENTRIES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const [village, setVillage] = useState('Chikhli Rural');
  const [name, setName] = useState('');
  const [landHolding, setLandHolding] = useState('4');
  const [mainCrops, setMainCrops] = useState('');
  const [ownsSmartphone, setOwnsSmartphone] = useState<'Yes' | 'No'>('Yes');

  const [awareBefore, setAwareBefore] = useState<'Yes' | 'No'>('No');
  const [easyToUnderstand, setEasyToUnderstand] = useState<'Yes' | 'Somewhat' | 'No'>('Yes');
  const [appUseful, setAppUseful] = useState<'Yes' | 'Somewhat' | 'No'>('Yes');
  const [willingToUse, setWillingToUse] = useState<'Yes' | 'Maybe' | 'No'>('Yes');
  const [mainBarrier, setMainBarrier] = useState<'Cost' | 'Training' | 'Internet' | 'Other'>(
    'Training'
  );
  const [wantMoreTraining, setWantMoreTraining] = useState<'Yes' | 'No'>('Yes');
  const [overallRating, setOverallRating] = useState<'Excellent' | 'Good' | 'Average' | 'Poor'>(
    'Excellent'
  );
  const [suggestions, setSuggestions] = useState('');

  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const questionsSpeechText = `${t.feedback.q1} ${t.feedback.q2} ${t.feedback.q3} ${t.feedback.q4} ${t.feedback.q5} ${t.feedback.q6}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newEntry: FarmerFeedbackEntry = {
      id: `fb-${Date.now()}`,
      village: village.trim() || 'Chikhli Rural',
      visitDate: new Date().toISOString().slice(0, 10),
      name: name.trim(),
      age: 40,
      education: 'Farmer',
      landHolding: Math.max(0.5, Number(landHolding) || 2),
      mainCrops: mainCrops.trim() || 'Soybean, Cotton',
      ownsSmartphone,
      awareBefore,
      easyToUnderstand,
      appUseful,
      willingToUse,
      mainBarrier,
      wantMoreTraining,
      overallRating,
      suggestions: suggestions.trim(),
      createdAt: new Date().toISOString(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setName('');
    setMainCrops('');
    setSuggestions('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);
  };

  const handleExportCsv = () => {
    const headers = [
      'Village',
      'Date',
      'Farmer Name',
      'Land (acres)',
      'Main Crops',
      'Owns Smartphone',
      'Aware Before',
      'Easy to Understand',
      'App Useful',
      'Willing to Use',
      'Main Barrier',
      'Want More Training',
      'Rating',
      'Message',
    ];
    const escapeCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = entries.map((item) =>
      [
        item.village,
        item.visitDate,
        item.name,
        item.landHolding,
        item.mainCrops,
        item.ownsSmartphone,
        item.awareBefore,
        item.easyToUnderstand,
        item.appUseful,
        item.willingToUse,
        item.mainBarrier,
        item.wantMoreTraining,
        item.overallRating,
        item.suggestions,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'chikhli_farmer_feedback.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const stats = useMemo(() => {
    const total = entries.length;
    if (total === 0) {
      return {
        total: 0,
        smartphonePct: 0,
        willingPct: 0,
        topBarrierLabel: '—',
      };
    }

    const phoneCount = entries.filter((e) => e.ownsSmartphone === 'Yes').length;
    const willingCount = entries.filter(
      (e) => e.willingToUse === 'Yes' || e.willingToUse === 'Maybe'
    ).length;

    const barrierTotals: Record<'Cost' | 'Training' | 'Internet' | 'Other', number> = {
      Cost: 0,
      Training: 0,
      Internet: 0,
      Other: 0,
    };
    entries.forEach((e) => {
      barrierTotals[e.mainBarrier] = (barrierTotals[e.mainBarrier] || 0) + 1;
    });

    const topBarrierEntry = Object.entries(barrierTotals).sort((a, b) => b[1] - a[1])[0];
    const barrierLabelMap: Record<string, string> = {
      Cost: t.feedback.options.cost,
      Training: t.feedback.options.training,
      Internet: t.feedback.options.internet,
      Other: t.feedback.options.other,
    };

    return {
      total,
      smartphonePct: Math.round((phoneCount / total) * 100),
      willingPct: Math.round((willingCount / total) * 100),
      topBarrierLabel: topBarrierEntry ? barrierLabelMap[topBarrierEntry[0]] : '—',
    };
  }, [entries, t]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.village.toLowerCase().includes(q) ||
        e.mainCrops.toLowerCase().includes(q)
    );
  }, [entries, searchQuery]);

  const translateOption = (val: string) => {
    const map: Record<string, string> = {
      Yes: t.feedback.options.yes,
      No: t.feedback.options.no,
      Somewhat: t.feedback.options.somewhat,
      Maybe: t.feedback.options.maybe,
      Cost: t.feedback.options.cost,
      Training: t.feedback.options.training,
      Internet: t.feedback.options.internet,
      Other: t.feedback.options.other,
      Excellent: t.feedback.options.excellent,
      Good: t.feedback.options.good,
      Average: t.feedback.options.average,
      Poor: t.feedback.options.poor,
    };
    return map[val] || val;
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2 max-w-3xl">
        <h1 className="text-3xl font-semibold text-[#1C1917]">{t.feedback.heading}</h1>
        <p className="text-base text-[#57534E] leading-relaxed">{t.feedback.subheading}</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Simple Big-Button Form */}
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-6 bg-white border border-[#E2DDD3] rounded-xl p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2DDD3]">
            <h2 className="text-xl font-semibold text-[#1C1917]">{t.feedback.formTitle}</h2>
            <ListenButton
              text={questionsSpeechText}
              lang={lang}
              listenLabel={t.audio.listen}
              stopLabel={t.audio.stop}
            />
          </div>

          {submittedNotice && (
            <div className="p-3.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#14532D] text-sm font-medium flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{t.feedback.submittedBanner}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fb-name" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                {t.feedback.nameLabel} *
              </label>
              <input
                id="fb-name"
                type="text"
                required
                placeholder={t.feedback.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] px-3.5 py-2.5 text-base text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>

            <div>
              <label htmlFor="fb-village" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                {t.feedback.villageLabel}
              </label>
              <input
                id="fb-village"
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] px-3.5 py-2.5 text-base text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>

            <div>
              <label htmlFor="fb-crops" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                {t.feedback.cropsLabel}
              </label>
              <input
                id="fb-crops"
                type="text"
                placeholder={t.feedback.cropsPlaceholder}
                value={mainCrops}
                onChange={(e) => setMainCrops(e.target.value)}
                className="w-full rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] px-3.5 py-2.5 text-base text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>

            <div>
              <label htmlFor="fb-land" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                {t.feedback.landLabel}
              </label>
              <input
                id="fb-land"
                type="number"
                step="0.5"
                min={0.5}
                value={landHolding}
                onChange={(e) => setLandHolding(e.target.value)}
                className="w-full rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] px-3.5 py-2.5 text-base text-[#1C1917] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#E2DDD3]">
            <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.smartphoneLabel}</div>
            <div className="grid grid-cols-2 gap-3">
              {(['Yes', 'No'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setOwnsSmartphone(opt)}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    ownsSmartphone === opt
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4]'
                  }`}
                >
                  {translateOption(opt)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5 pt-3 border-t border-[#E2DDD3]">
            {/* Q1 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.q1}</div>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Yes', 'No'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAwareBefore(opt)}
                    className={`py-2.5 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      awareBefore === opt
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.q2}</div>
              <div className="grid grid-cols-3 gap-2.5">
                {(['Yes', 'Somewhat', 'No'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setEasyToUnderstand(opt)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      easyToUnderstand === opt
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.q3}</div>
              <div className="grid grid-cols-3 gap-2.5">
                {(['Yes', 'Somewhat', 'No'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAppUseful(opt)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      appUseful === opt
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Q4 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.q4}</div>
              <div className="grid grid-cols-3 gap-2.5">
                {(['Yes', 'Maybe', 'No'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setWillingToUse(opt)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      willingToUse === opt
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Q5 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.q5}</div>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Cost', 'Training', 'Internet', 'Other'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMainBarrier(opt)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      mainBarrier === opt
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Q6 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.q6}</div>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Yes', 'No'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setWantMoreTraining(opt)}
                    className={`py-2.5 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      wantMoreTraining === opt
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-[#1C1917]">{t.feedback.ratingLabel}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['Excellent', 'Good', 'Average', 'Poor'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setOverallRating(opt)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      overallRating === opt
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#FAF9F5] text-[#44403C] border-[#D6D0C4]'
                    }`}
                  >
                    {translateOption(opt)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="fb-suggestions" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                {t.feedback.suggestionsLabel}
              </label>
              <textarea
                id="fb-suggestions"
                rows={2}
                placeholder={t.feedback.suggestionsPlaceholder}
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                className="w-full rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] px-3.5 py-2.5 text-base text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 rounded-xl bg-[#14532D] text-white text-base font-semibold hover:bg-[#166534] transition-colors cursor-pointer"
          >
            {t.feedback.submitBtn}
          </button>
        </form>

        {/* Right: Live Replies Summary */}
        <section className="xl:col-span-6 space-y-6">
          <div className="bg-white border border-[#E2DDD3] rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2DDD3]">
              <h2 className="text-xl font-semibold text-[#1C1917]">{t.feedback.trackerTitle}</h2>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={entries.length === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6D0C4] bg-[#FAF9F5] text-xs font-semibold text-[#1C1917] hover:bg-[#F2EFE8] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#14532D]" />
                  <span>{t.feedback.exportCsvBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEntries(INITIAL_FEEDBACK_ENTRIES);
                    setConfirmClear(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6D0C4] bg-[#FAF9F5] text-xs font-semibold text-[#1C1917] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#57534E]" />
                  <span>{t.feedback.resetSampleBtn}</span>
                </button>

                {entries.length > 0 && !confirmClear && (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.feedback.clearAllBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {confirmClear && (
              <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#991B1B]">{t.feedback.confirmClearText}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEntries([]);
                      setConfirmClear(false);
                    }}
                    className="px-3 py-1.5 rounded bg-[#B91C1C] text-white font-semibold cursor-pointer"
                  >
                    {t.feedback.confirmBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-3 py-1.5 rounded border border-[#D6D0C4] bg-white text-[#1C1917] font-semibold cursor-pointer"
                  >
                    {t.feedback.cancelBtn}
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FAF9F5] p-4 rounded-xl">
                <div className="text-2xl font-semibold font-mono text-[#14532D] tabular-nums">
                  {stats.total}
                </div>
                <div className="text-xs sm:text-sm text-[#57534E] mt-1">
                  {t.feedback.totalResponses}
                </div>
              </div>
              <div className="bg-[#FAF9F5] p-4 rounded-xl">
                <div className="text-2xl font-semibold font-mono text-[#14532D] tabular-nums">
                  {stats.smartphonePct}%
                </div>
                <div className="text-xs sm:text-sm text-[#57534E] mt-1">
                  {t.feedback.smartphoneRate}
                </div>
              </div>
              <div className="bg-[#FAF9F5] p-4 rounded-xl">
                <div className="text-2xl font-semibold font-mono text-[#14532D] tabular-nums">
                  {stats.willingPct}%
                </div>
                <div className="text-xs sm:text-sm text-[#57534E] mt-1">
                  {t.feedback.willingRate}
                </div>
              </div>
              <div className="bg-[#FAF9F5] p-4 rounded-xl">
                <div className="text-lg font-semibold text-[#B45309] truncate">
                  {stats.topBarrierLabel}
                </div>
                <div className="text-xs sm:text-sm text-[#57534E] mt-1">{t.feedback.topBarrier}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-xl p-6 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.feedback.searchPlaceholder}
                className="w-full rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] pl-10 pr-3.5 py-2.5 text-sm text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>

            {filteredEntries.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <div className="text-base font-semibold text-[#1C1917]">
                  {t.feedback.emptyStateTitle}
                </div>
                <p className="text-sm text-[#57534E] max-w-md mx-auto">
                  {t.feedback.emptyStateDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setEntries(INITIAL_FEEDBACK_ENTRIES)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.feedback.resetSampleBtn}</span>
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E2DDD3] text-xs text-[#57534E]">
                      <th className="py-2.5 pr-3 font-medium">{t.feedback.tableHeaders.farmer}</th>
                      <th className="py-2.5 px-2 font-medium">{t.feedback.tableHeaders.crops}</th>
                      <th className="py-2.5 px-2 font-medium">{t.feedback.tableHeaders.willing}</th>
                      <th className="py-2.5 px-2 font-medium">{t.feedback.tableHeaders.barrier}</th>
                      <th className="py-2.5 pl-2 text-right font-medium">
                        {t.feedback.tableHeaders.rating}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE9E0]">
                    {filteredEntries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-[#FAF9F5] transition-colors align-top">
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-[#1C1917]">{entry.name}</div>
                          <div className="text-xs text-[#78716C] tabular-nums">
                            {entry.village} · {entry.landHolding} ac
                          </div>
                        </td>
                        <td className="py-3 px-2 text-[#44403C]">{entry.mainCrops}</td>
                        <td className="py-3 px-2 font-semibold text-[#14532D]">
                          {translateOption(entry.willingToUse)}
                        </td>
                        <td className="py-3 px-2 font-semibold text-[#B45309]">
                          {translateOption(entry.mainBarrier)}
                        </td>
                        <td className="py-3 pl-2 text-right font-medium text-[#1C1917] whitespace-nowrap">
                          {translateOption(entry.overallRating)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
