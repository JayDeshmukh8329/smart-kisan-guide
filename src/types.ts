export type Language = 'en' | 'mr' | 'hi';

export type ActiveSection = 'overview' | 'soil' | 'weather' | 'feedback';

export type AdoptionLevel = 'Very Low' | 'Low' | 'Medium' | 'High';

export interface AdoptionMetric {
  id: string;
  key: 'soilApp' | 'weatherApp' | 'dripIrrigation' | 'soilSensors' | 'marketPlatforms';
  beforeLevel: AdoptionLevel;
  afterLevel: AdoptionLevel;
  beforeScore: number;
  afterScore: number;
}

export type SoilTypeKey = 'black_cotton' | 'loam' | 'sandy' | 'clay_loam';
export type SoilColorKey = 'deep_black' | 'dark_brown' | 'reddish_brown' | 'light_gray';
export type SoilConditionKey = 'cracked_dry' | 'moist_crumbly' | 'waterlogged' | 'loose_powdery';
export type CropKey = 'cotton' | 'soybean' | 'tur' | 'wheat_gram' | 'vegetables';
export type IrrigationKey = 'rainfed' | 'flood' | 'drip' | 'sprinkler';

export type WeatherScenarioKey = 'heavy_rain' | 'high_wind_heat' | 'dry_spell' | 'clear_calm';
export type CropStageKey = 'pre_sowing' | 'vegetative' | 'flowering' | 'harvest';

export type ReadinessStatus = 'recommended' | 'caution' | 'avoid';

export interface PlatformResource {
  id: string;
  name: string;
  organization: string;
  category: 'soil' | 'weather_crop' | 'market_govt';
  url: string;
}

export interface FarmerFeedbackEntry {
  id: string;
  village: string;
  visitDate: string;
  name: string;
  age: number;
  education: string;
  landHolding: number;
  mainCrops: string;
  ownsSmartphone: 'Yes' | 'No';
  awareBefore: 'Yes' | 'No';
  easyToUnderstand: 'Yes' | 'Somewhat' | 'No';
  appUseful: 'Yes' | 'Somewhat' | 'No';
  willingToUse: 'Yes' | 'Maybe' | 'No';
  mainBarrier: 'Cost' | 'Training' | 'Internet' | 'Other';
  wantMoreTraining: 'Yes' | 'No';
  overallRating: 'Excellent' | 'Good' | 'Average' | 'Poor';
  suggestions: string;
  createdAt: string;
}
