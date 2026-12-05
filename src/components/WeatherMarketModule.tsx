import React, { useState } from 'react';
import { ExternalLink, Minus, Plus } from 'lucide-react';
import { PLATFORM_RESOURCES } from '../data/projectData';
import { TranslationBundle } from '../data/translations';
import { getWeatherReadiness } from '../data/weatherAdvisoryEngine';
import { CropStageKey, Language, ReadinessStatus, WeatherScenarioKey } from '../types';
import {
  ClearSkyGraphic,
  DripIrrigationGraphic,
  FloodWaterGraphic,
  WaterDropGraphic,
} from './AgriIcons';
import IMG_SUN_CLEAR from '../assets/images/weather_sun_clear_1796401629098.jpg';
import IMG_WATER_DROP from '../assets/images/water_drop_drip_1796401629372.jpg';
import IMG_SOIL from '../assets/images/soil_rich_earth_1796401630131.jpg';
import IMG_CROP_LEAF from '../assets/images/crop_spray_care_1796401630549.jpg';
import { ListenButton } from './ListenButton';
import { PhotoPatch } from './PhotoPatch';

interface WeatherMarketModuleProps {
  lang: Language;
  t: TranslationBundle;
}

const SCENARIOS: {
  key: WeatherScenarioKey;
  emoji: string;
}[] = [
  { key: 'heavy_rain', emoji: '🌧️' },
  { key: 'high_wind_heat', emoji: '🌬️' },
  { key: 'dry_spell', emoji: '☀️' },
  { key: 'clear_calm', emoji: '🌤️' },
];

const STAGES: { key: CropStageKey; emoji: string }[] = [
  { key: 'pre_sowing', emoji: '🚜' },
  { key: 'vegetative', emoji: '🌱' },
  { key: 'flowering', emoji: '🌼' },
  { key: 'harvest', emoji: '🌾' },
];

type DirectoryFilter = 'all' | 'soil' | 'weather_crop' | 'market_govt';

const PLATFORM_EMOJIS: Record<string, string> = {
  'kisan-suvidha': '🏛️',
  enam: '🏪',
  meghdoot: '☁️',
  nbsslup: '🧪',
  icar: '🌾',
  agrostar: '🌱',
  plantix: '🌿',
};

export const WeatherMarketModule: React.FC<WeatherMarketModuleProps> = ({ lang, t }) => {
  const [scenario, setScenario] = useState<WeatherScenarioKey>('heavy_rain');
  const [stage, setStage] = useState<CropStageKey>('flowering');
  const [acres, setAcres] = useState<number>(4);
  const [directoryFilter, setDirectoryFilter] = useState<DirectoryFilter>('all');

  const plan = getWeatherReadiness(lang, scenario, stage);

  const floodLiters = Math.round(acres * 220);
  const dripLiters = Math.round(acres * 95);
  const savedLiters = floodLiters - dripLiters;

  const filteredPlatforms = PLATFORM_RESOURCES.filter((p) =>
    directoryFilter === 'all' ? true : p.category === directoryFilter
  );

  const weatherAudioText = `${t.weather.scenarios[scenario]}. ${t.weather.cards.preSowing}: ${t.weather.statusLabels[plan.preSowing.status]}. ${plan.preSowing.summary} ${t.weather.cards.irrigation}: ${t.weather.statusLabels[plan.irrigation.status]}. ${plan.irrigation.summary} ${t.weather.cards.spraying}: ${t.weather.statusLabels[plan.spraying.status]}. ${plan.spraying.summary} ${t.weather.cards.marketStorage}: ${t.weather.statusLabels[plan.marketStorage.status]}. ${plan.marketStorage.summary}`;

  const renderStatus = (status: ReadinessStatus) => {
    if (status === 'recommended') {
      return (
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#14532D]">
          <span className="text-base leading-none" aria-hidden="true">
            ✅
          </span>
          <span>{t.weather.statusLabels.recommended}</span>
        </span>
      );
    }
    if (status === 'caution') {
      return (
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#B45309]">
          <span className="text-base leading-none" aria-hidden="true">
            ⚠️
          </span>
          <span>{t.weather.statusLabels.caution}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
        <span className="text-base leading-none" aria-hidden="true">
          🛑
        </span>
        <span>{t.weather.statusLabels.avoid}</span>
      </span>
    );
  };

  return (
    <div className="space-y-10">
      <header className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="text-3xl leading-none" role="img" aria-label="Weather cloud and water">
            ☁️💧
          </span>
          <h1 className="text-3xl font-semibold text-[#1C1917]">{t.weather.heading}</h1>
        </div>
        <p className="text-base text-[#57534E] leading-relaxed">{t.weather.subheading}</p>
      </header>

      {/* Interactive Weather & Field Activity Planner with Emoji & Graphical Icons */}
      <section className="bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2DDD3]">
          <div className="flex items-center gap-3">
            <ClearSkyGraphic className="w-9 h-9 shrink-0" />
            <h2 className="text-xl font-semibold text-[#1C1917]">{t.weather.plannerTitle}</h2>
          </div>
          <ListenButton
            text={weatherAudioText}
            lang={lang}
            listenLabel={t.audio.listen}
            stopLabel={t.audio.stop}
          />
        </div>

        <div className="space-y-5">
          {/* Weather Emoji Cards */}
          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#1C1917]">
              ☁️ {t.weather.scenarioLabel}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SCENARIOS.map((item) => {
                const active = scenario === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setScenario(item.key)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-lg bg-white/95 flex items-center justify-center shrink-0 text-2xl leading-none">
                      <span aria-hidden="true">{item.emoji}</span>
                    </div>
                    <span className="leading-snug">{t.weather.scenarios[item.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crop Stage Emoji Tap Buttons */}
          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#1C1917]">
              🌱 {t.weather.stageLabel}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {STAGES.map((st) => {
                const active = stage === st.key;
                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setStage(st.key)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/95 flex items-center justify-center shrink-0 text-xl leading-none">
                      <span aria-hidden="true">{st.emoji}</span>
                    </div>
                    <span className="leading-snug">{t.weather.stages[st.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Visual Action Cards with Photo Patches + Emoji Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-3">
          <div className="bg-[#FAF9F5] border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PhotoPatch
                  src={IMG_SOIL}
                  alt="Field soil preparation"
                  className="w-10 h-10 rounded-lg shrink-0"
                />
                <div className="text-xs font-semibold text-[#57534E]">
                  {t.weather.cards.preSowing}
                </div>
              </div>
              <span className="text-xl leading-none" aria-hidden="true">
                🚜
              </span>
            </div>
            <div>{renderStatus(plan.preSowing.status)}</div>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
              {plan.preSowing.summary}
            </p>
          </div>

          <div className="bg-[#FAF9F5] border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PhotoPatch
                  src={IMG_WATER_DROP}
                  alt="Water drop for irrigation"
                  className="w-10 h-10 rounded-lg shrink-0"
                />
                <div className="text-xs font-semibold text-[#57534E]">
                  {t.weather.cards.irrigation}
                </div>
              </div>
              <span className="text-xl leading-none" aria-hidden="true">
                💧
              </span>
            </div>
            <div>{renderStatus(plan.irrigation.status)}</div>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
              {plan.irrigation.summary}
            </p>
          </div>

          <div className="bg-[#FAF9F5] border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PhotoPatch
                  src={IMG_CROP_LEAF}
                  alt="Green crop leaves for spraying care"
                  className="w-10 h-10 rounded-lg shrink-0"
                />
                <div className="text-xs font-semibold text-[#57534E]">
                  {t.weather.cards.spraying}
                </div>
              </div>
              <span className="text-xl leading-none" aria-hidden="true">
                🌿
              </span>
            </div>
            <div>{renderStatus(plan.spraying.status)}</div>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
              {plan.spraying.summary}
            </p>
          </div>

          <div className="bg-[#FAF9F5] border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PhotoPatch
                  src={IMG_SUN_CLEAR}
                  alt="Clear weather for harvest and market"
                  className="w-10 h-10 rounded-lg shrink-0"
                />
                <div className="text-xs font-semibold text-[#57534E]">
                  {t.weather.cards.marketStorage}
                </div>
              </div>
              <span className="text-xl leading-none" aria-hidden="true">
                🏪
              </span>
            </div>
            <div>{renderStatus(plan.marketStorage.status)}</div>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
              {plan.marketStorage.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Simple Water Saving Checker */}
      <section className="bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E2DDD3]">
          <div className="flex items-center gap-4">
            <PhotoPatch
              src={IMG_WATER_DROP}
              alt="Single clear water droplet from drip irrigation"
              className="w-16 h-16 rounded-xl shrink-0"
            />
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2">
                <WaterDropGraphic className="w-6 h-6 shrink-0" />
                <h2 className="text-xl font-semibold text-[#1C1917]">{t.weather.comparatorTitle}</h2>
              </div>
              <p className="text-sm sm:text-base text-[#57534E]">{t.weather.comparatorSub}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm font-medium text-[#57534E]">{t.weather.acresLabel}:</span>
            <button
              type="button"
              onClick={() => setAcres((a) => Math.max(1, a - 1))}
              aria-label="Decrease acres"
              className="w-10 h-10 rounded-lg border border-[#D6D0C4] bg-[#FAF9F5] flex items-center justify-center hover:bg-[#F2EFE8] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-mono text-lg font-bold text-[#14532D] tabular-nums w-14 text-center">
              {acres} ac
            </span>
            <button
              type="button"
              onClick={() => setAcres((a) => Math.min(20, a + 1))}
              aria-label="Increase acres"
              className="w-10 h-10 rounded-lg border border-[#D6D0C4] bg-[#FAF9F5] flex items-center justify-center hover:bg-[#F2EFE8] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FAF9F5] border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-3">
              <FloodWaterGraphic className="w-9 h-9 shrink-0" />
              <h3 className="text-base font-semibold text-[#B45309] font-sans">
                🌊 {t.weather.floodTitle}
              </h3>
            </div>
            <dl className="space-y-2.5 text-sm sm:text-base">
              <div className="flex justify-between">
                <dt className="text-[#57534E]">{t.weather.waterUsageLabel}</dt>
                <dd className="font-mono font-semibold text-[#1C1917] tabular-nums">
                  {floodLiters.toLocaleString()} kL
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#57534E]">{t.weather.efficiencyLabel}</dt>
                <dd className="font-mono font-medium text-[#B45309] tabular-nums">50%</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#57534E]">{t.weather.runoffRiskLabel}</dt>
                <dd className="font-mono font-medium text-[#B91C1C] tabular-nums">~45%</dd>
              </div>
            </dl>
          </div>

          <div className="bg-[#FAF9F5] border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-3">
              <DripIrrigationGraphic className="w-9 h-9 shrink-0" />
              <h3 className="text-base font-semibold text-[#14532D] font-sans">
                💧 {t.weather.dripTitle}
              </h3>
            </div>
            <dl className="space-y-2.5 text-sm sm:text-base">
              <div className="flex justify-between">
                <dt className="text-[#57534E]">{t.weather.waterUsageLabel}</dt>
                <dd className="font-mono font-semibold text-[#1C1917] tabular-nums">
                  {dripLiters.toLocaleString()} kL
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#57534E]">{t.weather.efficiencyLabel}</dt>
                <dd className="font-mono font-medium text-[#14532D] tabular-nums">90%</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#57534E]">{t.weather.runoffRiskLabel}</dt>
                <dd className="font-mono font-medium text-[#14532D] tabular-nums">&lt;10%</dd>
              </div>
            </dl>
          </div>

          <div className="bg-[#14532D] text-white rounded-xl p-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-sm text-[#DCFCE7]">
              <span className="text-xl leading-none" aria-hidden="true">
                💧
              </span>
              <span>{t.weather.savingsLabel}</span>
            </div>
            <div className="my-2">
              <span className="text-3xl font-semibold font-mono tabular-nums">
                {savedLiters.toLocaleString()} kL
              </span>
              <span className="block text-sm text-[#BBF7D0] mt-1 font-mono tabular-nums">
                ~57% saved · {acres} ac
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Free Helpful Farming Apps */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-[#1C1917]">📱 {t.weather.directoryTitle}</h2>
            <p className="text-sm sm:text-base text-[#57534E]">{t.weather.directorySub}</p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE8] rounded-lg border border-[#E2DDD3] self-start"
            role="group"
            aria-label="Platform category filter"
          >
            {(
              [
                ['all', t.weather.filterAll],
                ['soil', `🧪 ${t.weather.filterSoil}`],
                ['weather_crop', `☁️ ${t.weather.filterWeather}`],
                ['market_govt', `🏪 ${t.weather.filterMarket}`],
              ] as [DirectoryFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setDirectoryFilter(key)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  directoryFilter === key
                    ? 'bg-white text-[#14532D] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlatforms.map((platform) => (
            <article
              key={platform.id}
              className="bg-white border border-[#E2DDD3] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl leading-none" aria-hidden="true">
                    {PLATFORM_EMOJIS[platform.id] || '📱'}
                  </span>
                  <h3 className="text-lg font-semibold text-[#1C1917] font-sans">
                    {platform.name}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                  {t.weather.platformDescriptions[platform.id]}
                </p>
              </div>
              <div className="pt-3 border-t border-[#EDE9E0]">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
                >
                  <span>{t.weather.openPlatform}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
