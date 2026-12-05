import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { getSoilAdvisory } from '../data/soilAdvisoryEngine';
import { TranslationBundle } from '../data/translations';
import {
  CropKey,
  IrrigationKey,
  Language,
  SoilColorKey,
  SoilConditionKey,
  SoilTypeKey,
} from '../types';
import {
  DripIrrigationGraphic,
  FloodWaterGraphic,
  RainCloudGraphic,
  SoilConditionGraphic,
  SprinklerGraphic,
  WaterDropGraphic,
} from './AgriIcons';
import { ListenButton } from './ListenButton';
import { PhotoPatch } from './PhotoPatch';

interface SoilClassificationHelperProps {
  lang: Language;
  t: TranslationBundle;
}

const IMG_SOIL = '/src/assets/images/soil_rich_earth_1796401630131.jpg';
const IMG_WATER = '/src/assets/images/water_drop_drip_1796401629372.jpg';
const IMG_CROP = '/src/assets/images/crop_spray_care_1796401630549.jpg';

const SOIL_TYPES: { key: SoilTypeKey; swatch: string; emoji: string }[] = [
  { key: 'black_cotton', swatch: '#2C2623', emoji: '🪨' },
  { key: 'loam', swatch: '#6B4E37', emoji: '🌱' },
  { key: 'sandy', swatch: '#B89A72', emoji: '🏜️' },
  { key: 'clay_loam', swatch: '#524034', emoji: '🧪' },
];

const SOIL_COLORS: { key: SoilColorKey; swatch: string }[] = [
  { key: 'deep_black', swatch: '#231F1D' },
  { key: 'dark_brown', swatch: '#4E3929' },
  { key: 'reddish_brown', swatch: '#7C412B' },
  { key: 'light_gray', swatch: '#9E9382' },
];

const SOIL_CONDITIONS: { key: SoilConditionKey; emoji: string }[] = [
  { key: 'cracked_dry', emoji: '🏜️' },
  { key: 'moist_crumbly', emoji: '💧' },
  { key: 'waterlogged', emoji: '🌊' },
  { key: 'loose_powdery', emoji: '💨' },
];

const CROPS: { key: CropKey; emoji: string }[] = [
  { key: 'cotton', emoji: '🌿' },
  { key: 'soybean', emoji: '🌱' },
  { key: 'tur', emoji: '🫘' },
  { key: 'wheat_gram', emoji: '🌾' },
  { key: 'vegetables', emoji: '🍅' },
];

const IRRIGATIONS: { key: IrrigationKey; emoji: string }[] = [
  { key: 'rainfed', emoji: '🌧️' },
  { key: 'flood', emoji: '🌊' },
  { key: 'drip', emoji: '💧' },
  { key: 'sprinkler', emoji: '🚿' },
];

export const SoilClassificationHelper: React.FC<SoilClassificationHelperProps> = ({ lang, t }) => {
  const [soilType, setSoilType] = useState<SoilTypeKey>('black_cotton');
  const [soilColor, setSoilColor] = useState<SoilColorKey>('deep_black');
  const [condition, setCondition] = useState<SoilConditionKey>('moist_crumbly');
  const [crop, setCrop] = useState<CropKey>('soybean');
  const [irrigation, setIrrigation] = useState<IrrigationKey>('flood');

  const advisory = getSoilAdvisory(lang, soilType, soilColor, condition, crop, irrigation);

  const fullAudioText = `${t.soil.advisoryTitle}. ${t.soil.protectionTitle}: ${advisory.protectionAdvice} ${t.soil.suitableCropsTitle}: ${advisory.suitableCrops} ${t.soil.waterSavingTitle}: ${advisory.waterSavingAdvice} ${t.soil.fertilizerTitle}: ${advisory.fertilizerAdvice}`;

  return (
    <div className="space-y-8">
      <header className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="text-3xl leading-none" role="img" aria-label="Soil test">
            🧪
          </span>
          <h1 className="text-3xl font-semibold text-[#1C1917]">{t.soil.heading}</h1>
        </div>
        <p className="text-base text-[#57534E] leading-relaxed">{t.soil.subheading}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Big Tap-Button Pickers with Graphical Icons & Emojis */}
        <section className="lg:col-span-6 bg-white border border-[#E2DDD3] rounded-xl p-6 space-y-6">
          <div className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#1C1917] font-sans flex items-center gap-2">
              <span aria-hidden="true">🧪</span>
              <span>{t.soil.step1Title}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOIL_TYPES.map((item) => {
                const active = soilType === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSoilType(item.key)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-md border border-white/40 shrink-0 flex items-center justify-center text-sm"
                      style={{ backgroundColor: item.swatch }}
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                    <span>{t.soil.types[item.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E2DDD3]">
            <h2 className="text-base font-semibold text-[#1C1917] font-sans flex items-center gap-2">
              <span aria-hidden="true">🎨</span>
              <span>{t.soil.step2Title}</span>
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {SOIL_COLORS.map((item) => {
                const active = soilColor === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSoilColor(item.key)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-md border border-black/20 shrink-0"
                      style={{ backgroundColor: item.swatch }}
                    />
                    <span>{t.soil.colors[item.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E2DDD3]">
            <h2 className="text-base font-semibold text-[#1C1917] font-sans flex items-center gap-2">
              <span aria-hidden="true">💧</span>
              <span>{t.soil.step3Title}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOIL_CONDITIONS.map((item) => {
                const active = condition === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCondition(item.key)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <span className="text-xl leading-none shrink-0" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span>{t.soil.conditions[item.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E2DDD3]">
            <h2 className="text-base font-semibold text-[#1C1917] font-sans flex items-center gap-2">
              <span aria-hidden="true">🌾</span>
              <span>{t.soil.step4Title}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {CROPS.map((item) => {
                const active = crop === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCrop(item.key)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <span className="text-lg leading-none" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span>{t.soil.crops[item.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E2DDD3]">
            <h2 className="text-base font-semibold text-[#1C1917] font-sans flex items-center gap-2">
              <span aria-hidden="true">💧</span>
              <span>{t.soil.step5Title}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {IRRIGATIONS.map((item) => {
                const active = irrigation === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setIrrigation(item.key)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FAF9F5] text-[#1C1917] border-[#D6D0C4] hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/95 flex items-center justify-center shrink-0">
                      <span className="text-lg leading-none" aria-hidden="true">
                        {item.emoji}
                      </span>
                    </div>
                    <span>{t.soil.irrigations[item.key]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Visual Photo Patches + Emoji Icons + Clear Advisory */}
        <section className="lg:col-span-6 space-y-5">
          <div className="bg-white border border-[#E2DDD3] rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PhotoPatch
                  src={IMG_SOIL}
                  alt="Fertile farm soil with young seedling"
                  className="w-14 h-14 rounded-lg shrink-0"
                />
                <h2 className="text-lg font-semibold text-[#1C1917] flex items-center gap-2">
                  <span aria-hidden="true">🧪</span>
                  <span>{t.soil.profileTitle}</span>
                </h2>
              </div>
              <ListenButton
                text={fullAudioText}
                lang={lang}
                listenLabel={t.audio.listen}
                stopLabel={t.audio.stop}
              />
            </div>

            <div className="rounded-lg overflow-hidden border border-[#D6D0C4]">
              <div
                className="px-4 py-3.5 text-white text-sm font-medium flex items-center justify-between transition-colors"
                style={{ backgroundColor: advisory.topsoilHex }}
              >
                <span>{t.soil.colors[soilColor]}</span>
                <span>{t.soil.conditions[condition]}</span>
              </div>
              <div
                className="px-4 py-3.5 text-white text-xs flex items-center justify-between transition-colors"
                style={{ backgroundColor: advisory.subsoilHex }}
              >
                <span>{t.soil.types[soilType]}</span>
                <span>{t.soil.crops[crop]}</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-[#FAF9F5] p-3.5 rounded-lg flex items-center gap-3">
                <WaterDropGraphic className="w-8 h-8 shrink-0" />
                <div>
                  <dt className="text-xs text-[#57534E] mb-0.5">💧 {t.soil.drainageLabel}</dt>
                  <dd className="font-semibold text-[#1C1917]">{advisory.drainageText}</dd>
                </div>
              </div>
              <div className="bg-[#FAF9F5] p-3.5 rounded-lg flex items-center gap-3">
                <SoilConditionGraphic type={condition} className="w-8 h-8 shrink-0" />
                <div>
                  <dt className="text-xs text-[#57534E] mb-0.5">🧪 {t.soil.retentionLabel}</dt>
                  <dd className="font-semibold text-[#1C1917]">{advisory.retentionText}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-7 space-y-5">
            <h2 className="text-xl font-semibold text-[#1C1917] pb-3 border-b border-[#E2DDD3]">
              {t.soil.advisoryTitle}
            </h2>

            <div className="divide-y divide-[#EDE9E0]">
              <div className="pb-4 space-y-1.5">
                <div className="flex items-center gap-2 text-base font-semibold text-[#14532D]">
                  <span className="text-lg" aria-hidden="true">
                    🛡️
                  </span>
                  <span>{t.soil.protectionTitle}</span>
                </div>
                <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                  {advisory.protectionAdvice}
                </p>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <PhotoPatch
                  src={IMG_CROP}
                  alt="Healthy green soybean leaves"
                  className="w-16 h-16 rounded-lg shrink-0 mt-0.5"
                />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-base font-semibold text-[#14532D]">
                    <span className="text-lg" aria-hidden="true">
                      🌾
                    </span>
                    <span>{t.soil.suitableCropsTitle}</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {advisory.suitableCrops}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <PhotoPatch
                  src={IMG_WATER}
                  alt="Water droplet falling from drip irrigation emitter"
                  className="w-16 h-16 rounded-lg shrink-0 mt-0.5"
                />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-base font-semibold text-[#B45309]">
                    <span className="text-lg" aria-hidden="true">
                      💧
                    </span>
                    <span>{t.soil.waterSavingTitle}</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {advisory.waterSavingAdvice}
                  </p>
                </div>
              </div>

              <div className="pt-4 space-y-1.5">
                <div className="flex items-center gap-2 text-base font-semibold text-[#1C1917]">
                  <span className="text-lg" aria-hidden="true">
                    🧪
                  </span>
                  <span>{t.soil.fertilizerTitle}</span>
                </div>
                <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                  {advisory.fertilizerAdvice}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F2EFE8] border border-[#DCD6C8] rounded-xl p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#1C1917] font-sans">
                {t.soil.disclaimerTitle}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{t.soil.disclaimerText}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
