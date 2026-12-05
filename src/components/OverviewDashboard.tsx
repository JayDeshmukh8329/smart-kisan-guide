import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, CloudSun, MapPin, Sprout } from 'lucide-react';
import { ADOPTION_DATA, PROJECT_META } from '../data/projectData';
import { TranslationBundle } from '../data/translations';
import { ActiveSection, Language } from '../types';
import IMG_HERO_FARM from '../assets/images/farm_hero_banner_1796401629024.jpg';
import IMG_SOIL from '../assets/images/soil_rich_earth_1796401630131.jpg';
import IMG_CLOUD from '../assets/images/weather_rain_cloud_1796401629144.jpg';
import IMG_WATER from '../assets/images/water_drop_drip_1796401629372.jpg';
import { ListenButton } from './ListenButton';
import { PhotoPatch } from './PhotoPatch';

interface OverviewDashboardProps {
  lang: Language;
  t: TranslationBundle;
  onNavigate: (section: ActiveSection) => void;
}

type AdoptionFilter = 'all' | 'before' | 'after';

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ lang, t, onNavigate }) => {
  const [adoptionFilter, setAdoptionFilter] = useState<AdoptionFilter>('all');

  const chartData = ADOPTION_DATA.map((item) => ({
    name: t.adoption.technologies[item.key],
    beforeScore: item.beforeScore,
    afterScore: item.afterScore,
    beforeLabel: t.adoption.levels[item.beforeLevel],
    afterLabel: t.adoption.levels[item.afterLevel],
  }));

  const heroSpeechText = `${t.hero.title}. ${t.hero.subtitle} ${t.hero.challengesHeading}: ${t.hero.challenges.join('. ')}.`;

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#57534E]">{t.hero.kicker}</p>
              <ListenButton
                text={heroSpeechText}
                lang={lang}
                listenLabel={t.audio.listen}
                stopLabel={t.audio.stop}
              />
            </div>

            <h1
              className="text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-[1.18] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="pt-7 mt-7 border-t border-[#E2DDD3] space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-[#1C1917] mb-3 font-sans">
                {t.hero.challengesHeading}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:text-base text-[#44403C]">
                {t.hero.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#B45309] mt-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('soil')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#14532D] text-white text-base font-semibold hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sprout className="w-5 h-5" />
                <span>{t.hero.openSoilBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('weather')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-[#D6D0C4] bg-[#FAF9F5] text-[#1C1917] text-base font-semibold hover:bg-[#F2EFE8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <CloudSun className="w-5 h-5 text-[#14532D]" />
                <span>{t.hero.exploreWeatherBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Visual Farm Photo + Village Study Summary */}
        <aside className="lg:col-span-5 bg-[#F2EFE8] border border-[#E2DDD3] rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="relative h-52 sm:h-56 w-full">
            <PhotoPatch
              src={IMG_HERO_FARM}
              alt="Green soybean and cotton farmland in Chikhli Rural"
              className="w-full h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 py-3 flex items-center justify-between text-white">
              <span className="text-sm font-semibold">{t.hero.factHeading}</span>
              <span className="inline-flex items-center gap-1 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5" />
                Chikhli, MH
              </span>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-center">
            <dl className="divide-y divide-[#DCD6C8] text-sm sm:text-base">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#57534E] shrink-0">{t.hero.areaLabel}</dt>
                <dd className="text-right font-medium text-[#1C1917]">{PROJECT_META.location}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#57534E] shrink-0">{t.hero.visitLabel}</dt>
                <dd className="text-right font-mono font-medium text-[#1C1917] tabular-nums">
                  {PROJECT_META.visitDate}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#57534E] shrink-0">{t.hero.cropsLabel}</dt>
                <dd className="text-right font-medium text-[#1C1917]">
                  {PROJECT_META.primaryCrops}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#57534E] shrink-0">{t.hero.irrigationLabel}</dt>
                <dd className="text-right font-medium text-[#1C1917]">
                  {PROJECT_META.irrigationFocus}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      {/* Picture Quick-Tap Guide Cards (Soil, Weather Cloud, Water Drop) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={() => onNavigate('soil')}
          className="bg-white border border-[#E2DDD3] rounded-xl p-4 flex items-center gap-4 text-left hover:border-[#14532D] transition-colors cursor-pointer"
        >
          <PhotoPatch
            src={IMG_SOIL}
            alt="Rich black soil with young green plant"
            className="w-20 h-20 rounded-lg shrink-0"
          />
          <div className="space-y-1">
            <div className="text-base font-semibold text-[#14532D]">{t.nav.soil}</div>
            <div className="text-xs sm:text-sm text-[#57534E]">{t.soil.suitableCropsTitle}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('weather')}
          className="bg-white border border-[#E2DDD3] rounded-xl p-4 flex items-center gap-4 text-left hover:border-[#14532D] transition-colors cursor-pointer"
        >
          <PhotoPatch
            src={IMG_CLOUD}
            alt="Rain cloud with falling raindrops over green field"
            className="w-20 h-20 rounded-lg shrink-0"
          />
          <div className="space-y-1">
            <div className="text-base font-semibold text-[#14532D]">{t.nav.weather}</div>
            <div className="text-xs sm:text-sm text-[#57534E]">{t.weather.cards.spraying}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('weather')}
          className="bg-white border border-[#E2DDD3] rounded-xl p-4 flex items-center gap-4 text-left hover:border-[#14532D] transition-colors cursor-pointer"
        >
          <PhotoPatch
            src={IMG_WATER}
            alt="Clear water droplet falling from drip irrigation pipe onto soil"
            className="w-20 h-20 rounded-lg shrink-0"
          />
          <div className="space-y-1">
            <div className="text-base font-semibold text-[#B45309]">{t.weather.dripTitle}</div>
            <div className="text-xs sm:text-sm text-[#57534E]">{t.weather.comparatorTitle}</div>
          </div>
        </button>
      </section>

      {/* Simple 4-Column Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#E2DDD3] bg-white rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#E2DDD3]">
        <div className="p-5 sm:p-6">
          <div className="text-2xl sm:text-3xl font-semibold font-mono text-[#14532D] tabular-nums">
            {t.kpis.techDemoValue}
          </div>
          <div className="text-sm text-[#57534E] mt-1">{t.kpis.techDemoLabel}</div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="text-2xl sm:text-3xl font-semibold font-mono text-[#14532D] tabular-nums">
            {t.kpis.languagesValue}
          </div>
          <div className="text-sm text-[#57534E] mt-1">{t.kpis.languagesLabel}</div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="text-2xl sm:text-3xl font-semibold text-[#B45309]">
            {t.kpis.adoptionShiftValue}
          </div>
          <div className="text-sm text-[#57534E] mt-1">{t.kpis.adoptionShiftLabel}</div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="text-2xl sm:text-3xl font-semibold font-mono text-[#14532D] tabular-nums">
            {t.kpis.practiceValue}
          </div>
          <div className="text-sm text-[#57534E] mt-1">{t.kpis.practiceLabel}</div>
        </div>
      </section>

      {/* Technology Adoption Visual Chart */}
      <section className="bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E2DDD3]">
          <div className="space-y-1 max-w-2xl">
            <h2 className="text-2xl font-semibold text-[#1C1917]">{t.adoption.heading}</h2>
            <p className="text-sm sm:text-base text-[#57534E]">{t.adoption.subheading}</p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#F2EFE8] rounded-lg border border-[#E2DDD3] self-start"
            role="group"
            aria-label="Demonstration view filter"
          >
            <button
              type="button"
              onClick={() => setAdoptionFilter('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                adoptionFilter === 'all'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {t.adoption.filterAll}
            </button>
            <button
              type="button"
              onClick={() => setAdoptionFilter('before')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                adoptionFilter === 'before'
                  ? 'bg-white text-[#B45309] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {t.adoption.filterBefore}
            </button>
            <button
              type="button"
              onClick={() => setAdoptionFilter('after')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                adoptionFilter === 'after'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {t.adoption.filterAfter}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 h-[330px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 12, right: 16, left: 0, bottom: 24 }}
                barGap={6}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#44403C', fontSize: 12 }}
                  interval={0}
                  angle={-10}
                  textAnchor="end"
                  height={56}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[15, 30, 55, 88]}
                  tickFormatter={(v) => {
                    if (v <= 15) return t.adoption.levels['Very Low'];
                    if (v <= 35) return t.adoption.levels.Low;
                    if (v <= 65) return t.adoption.levels.Medium;
                    return t.adoption.levels.High;
                  }}
                  tick={{ fill: '#57534E', fontSize: 11 }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E2DDD3',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                  formatter={(
                    value: unknown,
                    name: unknown,
                    props: { payload?: { beforeLabel?: string; afterLabel?: string } }
                  ) => {
                    const isBefore = name === t.adoption.beforeLabel;
                    const level = isBefore
                      ? props?.payload?.beforeLabel
                      : props?.payload?.afterLabel;
                    return [level ?? String(value ?? ''), String(name)];
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '8px' }} />
                {(adoptionFilter === 'all' || adoptionFilter === 'before') && (
                  <Bar
                    dataKey="beforeScore"
                    name={t.adoption.beforeLabel}
                    fill="#B45309"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                )}
                {(adoptionFilter === 'all' || adoptionFilter === 'after') && (
                  <Bar
                    dataKey="afterScore"
                    name={t.adoption.afterLabel}
                    fill="#14532D"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-5 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[#E2DDD3] text-xs text-[#57534E]">
                  <th className="py-2.5 pr-3 font-medium">{t.adoption.techCol}</th>
                  <th className="py-2.5 px-3 font-medium">{t.adoption.beforeCol}</th>
                  <th className="py-2.5 pl-3 font-medium">{t.adoption.afterCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE9E0]">
                {ADOPTION_DATA.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAF9F5] transition-colors">
                    <td className="py-3.5 pr-3 font-medium text-[#1C1917]">
                      {t.adoption.technologies[row.key]}
                    </td>
                    <td className="py-3.5 px-3 text-[#B45309] font-medium">
                      {t.adoption.levels[row.beforeLevel]}
                    </td>
                    <td className="py-3.5 pl-3 text-[#14532D] font-semibold">
                      {t.adoption.levels[row.afterLevel]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Simple Takeaways & Next Steps */}
      <section className="bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2DDD3]">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-[#1C1917]">{t.takeaways.heading}</h2>
            <p className="text-sm sm:text-base text-[#57534E]">{t.takeaways.subheading}</p>
          </div>
          <ListenButton
            text={`${t.takeaways.barriersTitle}: ${t.takeaways.barriers.join('. ')}. ${t.takeaways.impactTitle}: ${t.takeaways.impacts.join('. ')}`}
            lang={lang}
            listenLabel={t.audio.listen}
            stopLabel={t.audio.stop}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#B45309] font-sans">
              {t.takeaways.barriersTitle}
            </h3>
            <ul className="divide-y divide-[#EDE9E0] text-sm sm:text-base text-[#44403C]">
              {t.takeaways.barriers.map((barrier, idx) => (
                <li key={idx} className="py-3 flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#78716C] mt-1 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{barrier}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#14532D] font-sans">
              {t.takeaways.impactTitle}
            </h3>
            <ul className="divide-y divide-[#EDE9E0] text-sm sm:text-base text-[#44403C]">
              {t.takeaways.impacts.map((impact, idx) => (
                <li key={idx} className="py-3 flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#14532D] mt-1 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{impact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E2DDD3] space-y-4">
          <h3 className="text-base font-semibold text-[#1C1917] font-sans">
            {t.takeaways.futureTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.takeaways.futureItems.map((item, idx) => (
              <div key={idx} className="bg-[#FAF9F5] p-4 rounded-lg">
                <div className="text-sm sm:text-base font-semibold text-[#14532D] mb-1.5">
                  {item.title}
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
