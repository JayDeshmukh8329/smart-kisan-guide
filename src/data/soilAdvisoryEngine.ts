import {
  CropKey,
  IrrigationKey,
  Language,
  SoilColorKey,
  SoilConditionKey,
  SoilTypeKey,
} from '../types';

export interface SoilAdvisoryResult {
  topsoilHex: string;
  subsoilHex: string;
  drainageText: string;
  retentionText: string;
  protectionAdvice: string;
  suitableCrops: string;
  waterSavingAdvice: string;
  fertilizerAdvice: string;
}

const SOIL_SWATCHES: Record<SoilTypeKey, { topsoilHex: string; subsoilHex: string }> = {
  black_cotton: { topsoilHex: '#2C2623', subsoilHex: '#463C35' },
  loam: { topsoilHex: '#5C4634', subsoilHex: '#7A5E47' },
  sandy: { topsoilHex: '#A68964', subsoilHex: '#C2A882' },
  clay_loam: { topsoilHex: '#4A3A2E', subsoilHex: '#685242' },
};

const COLOR_OVERRIDES: Record<SoilColorKey, string> = {
  deep_black: '#231F1D',
  dark_brown: '#4E3929',
  reddish_brown: '#7C412B',
  light_gray: '#9E9382',
};

export function getSoilAdvisory(
  lang: Language,
  soilType: SoilTypeKey,
  soilColor: SoilColorKey,
  condition: SoilConditionKey,
  crop: CropKey,
  irrigation: IrrigationKey
): SoilAdvisoryResult {
  const baseSwatch = SOIL_SWATCHES[soilType];
  const topsoilHex = COLOR_OVERRIDES[soilColor] || baseSwatch.topsoilHex;
  const subsoilHex = baseSwatch.subsoilHex;

  if (lang === 'mr') {
    const drainageMap: Record<SoilTypeKey, string> = {
      black_cotton: 'हळू (पाणी धरून ठेवते)',
      loam: 'चांगला (मध्यम निचरा)',
      sandy: 'लवकर (पाणी खाली जाते)',
      clay_loam: 'मध्यम ते हळू',
    };
    const retentionMap: Record<SoilTypeKey, string> = {
      black_cotton: 'खूप जास्त (ओलावा टिकतो)',
      loam: 'चांगली (पिकांसाठी योग्य)',
      sandy: 'कमी (थोडं थोडं पाणी लागते)',
      clay_loam: 'चांगली ते जास्त',
    };

    const protectionMap: Record<SoilConditionKey, string> = {
      cracked_dry:
        'भेगा पडल्याने जमिनीतील पाणी उडून जाते. उन्हाळ्यात शेणखत टाका आणि वर वाळलेला कचरा किंवा पालापाचोळा पसरा.',
      moist_crumbly:
        'ही माती पिकांसाठी खूप चांगली आहे. ओली असताना जड ट्रॅक्टर चालवू नका आणि शेणखत वापरत राहा.',
      waterlogged:
        'जास्तीचे पाणी बाहेर काढण्यासाठी बांधाजवळ लहान चारी काढा. पाणी साचून राहिल्यास मुळे सडू शकतात.',
      loose_powdery:
        'वारा आणि पावसामुळे माती वाहून जाऊ नये म्हणून बांध घाला आणि शेणखत मिसळा.',
    };

    const cropMap: Record<SoilTypeKey, string> = {
      black_cotton:
        'काळ्या मातीत कापूस, सोयाबीन, तूर, हरभरा आणि गहू खूप चांगला येतो. दरवर्षी सोयाबीन नंतर हरभरा असे पीक बदला.',
      loam:
        'भुसभुशीत तपकिरी मातीत सोयाबीन, गहू, भाजीपाला आणि फळझाडे छान येतात. डाळीची पिके लावल्यास जमीन कसदार राहते.',
      sandy:
        'हलक्या मातीत भुईमूग, बाजरी, मूग, तूर आणि ठिबकवर भाजीपाला लावा. जास्त पाणी लागणारे पीक घेऊ नका.',
      clay_loam:
        'गाळाच्या मातीत गहू, सोयाबीन, कापूस आणि भाजीपाला चांगला येतो. सरी-वरंबा केल्यास पाणी नीट निघून जाते.',
    };

    const irrigationTip =
      irrigation === 'flood'
        ? `पाटपाण्याने जवळपास अर्धे पाणी फुकट जाते. ${crop === 'cotton' || crop === 'vegetables' ? 'ठिबक (Drip)' : 'तुषार (Sprinkler)'} लावल्यास अर्ध्या पाण्यात पीक येते आणि वीज वाचते.`
        : irrigation === 'rainfed'
          ? 'पावसावर शेती करत असाल तर बांधबंदिस्ती आणि शेततळे करून पावसाचे पाणी शेतातच मुरवा.'
          : 'तुमची ठिबक किंवा तुषार पद्धत खूप चांगली आहे. पाणी देण्याआधी हाताने मातीची ओल तपासा म्हणजे जास्त पाणी जाणार नाही.';

    const fertilizerTip =
      soilColor === 'deep_black' || soilColor === 'dark_brown'
        ? 'गडद मातीत कस चांगला असतो. युरिया जास्त टाकू नका; खत थोड्या थोड्या वेळाने द्या म्हणजे कीड कमी लागते.'
        : 'फिकट मातीत शेणखताची गरज असते. रासायनिक खतासोबत कुजलेले शेणखत आणि जिवाणू खत नक्की वापरा.';

    return {
      topsoilHex,
      subsoilHex,
      drainageText: drainageMap[soilType],
      retentionText: retentionMap[soilType],
      protectionAdvice: protectionMap[condition],
      suitableCrops: cropMap[soilType],
      waterSavingAdvice: irrigationTip,
      fertilizerAdvice: fertilizerTip,
    };
  }

  if (lang === 'hi') {
    const drainageMap: Record<SoilTypeKey, string> = {
      black_cotton: 'धीमी (पानी रोक कर रखती है)',
      loam: 'अच्छी (सही जल निकासी)',
      sandy: 'तेज़ (पानी जल्दी नीचे जाता है)',
      clay_loam: 'मध्यम से धीमी',
    };
    const retentionMap: Record<SoilTypeKey, string> = {
      black_cotton: 'बहुत अधिक (नमी टिकती है)',
      loam: 'अच्छी (फसलों के लिए सही)',
      sandy: 'कम (थोड़ा-थोड़ा पानी देना होता है)',
      clay_loam: 'अच्छी से अधिक',
    };

    const protectionMap: Record<SoilConditionKey, string> = {
      cracked_dry:
        'दरारों से जमीन की नमी उड़ जाती है। गर्मी में गोबर खाद मिलाएं और मिट्टी पर सूखे पत्ते या भूसा बिछाएं।',
      moist_crumbly:
        'यह मिट्टी फसल के लिए बहुत अच्छी है। गीली मिट्टी में भारी ट्रैक्टर कम चलाएं और गोबर खाद डालते रहें।',
      waterlogged:
        'रुका हुआ पानी बाहर निकालने के लिए मेड़ के किनारे छोटी नाली बनाएं, ताकि फसल की जड़ें न सड़ें।',
      loose_powdery:
        'हवा और पानी से मिट्टी बहने से रोकने के लिए मेड़बंदी करें और गोबर खाद मिलाएं।',
    };

    const cropMap: Record<SoilTypeKey, string> = {
      black_cotton:
        'काली मिट्टी में कपास, सोयाबीन, अरहर, चना और गेहूं बहुत अच्छा होता है। हर साल फसल बदलकर बोएं।',
      loam:
        'भुरभुरी भूरी मिट्टी में सोयाबीन, गेहूं, सब्जियां और बागवानी बढ़िया होती है। दाल वाली फसलें लगाने से मिट्टी उपजाऊ रहती है।',
      sandy:
        'हल्की मिट्टी में मूंगफली, बाजरा, मूंग, अरहर और ड्रिप से सब्जियां उगाएं। ज्यादा पानी वाली फसल न लगाएं।',
      clay_loam:
        'दोमट मिट्टी में गेहूं, सोयाबीन, कपास और सब्जियां अच्छी होती हैं। मेड़ बनाकर बोने से पानी सही निकलता है।',
    };

    const irrigationTip =
      irrigation === 'flood'
        ? `खुला पानी (पाट) देने से लगभग आधा पानी बेकार चला जाता है। ${crop === 'cotton' || crop === 'vegetables' ? 'ड्रिप पाइप' : 'स्प्रिंकलर (फव्वारा)'} लगाने से आधे पानी में काम होता है और बिजली भी बचती है।`
        : irrigation === 'rainfed'
          ? 'बारिश पर खेती है तो खेत के चारों तरफ मेड़ बनाएं और छोटा तालाब बनाकर बारिश का पानी जमीन में रोकें।'
          : 'आपकी ड्रिप या फव्वारा सिंचाई बहुत अच्छी है। पंप चलाने से पहले हाथ से मिट्टी की नमी जरूर देखें।';

    const fertilizerTip =
      soilColor === 'deep_black' || soilColor === 'dark_brown'
        ? 'गहरी मिट्टी में ताकत अच्छी होती है। ज्यादा यूरिया एक साथ न फेंकें, थोड़ा-थोड़ा करके दें ताकि कीड़े कम लगें।'
        : 'हल्की मिट्टी में गोबर खाद की जरूरत होती है। खाद के साथ सड़ी गोबर खाद जरूर मिलाएं।';

    return {
      topsoilHex,
      subsoilHex,
      drainageText: drainageMap[soilType],
      retentionText: retentionMap[soilType],
      protectionAdvice: protectionMap[condition],
      suitableCrops: cropMap[soilType],
      waterSavingAdvice: irrigationTip,
      fertilizerAdvice: fertilizerTip,
    };
  }

  // Simple everyday English
  const drainageMap: Record<SoilTypeKey, string> = {
    black_cotton: 'Slow (Holds water tightly)',
    loam: 'Balanced (Drains nicely)',
    sandy: 'Fast (Water goes down quickly)',
    clay_loam: 'Medium to Slow',
  };
  const retentionMap: Record<SoilTypeKey, string> = {
    black_cotton: 'High (Stays wet for many days)',
    loam: 'Good (Best balance for roots)',
    sandy: 'Low (Dries out fast)',
    clay_loam: 'Good to High',
  };

  const protectionMap: Record<SoilConditionKey, string> = {
    cracked_dry:
      'Cracks make soil lose water fast. Mix cow-dung manure before rain and cover bare soil with dry straw or leaves.',
    moist_crumbly:
      'This soft, damp soil is great for roots. Keep adding cow-dung compost and avoid driving heavy tractors when wet.',
    waterlogged:
      'Too much standing water can rot roots. Dig a small drain line along the field border to let extra water flow out.',
    loose_powdery:
      'Loose dusty soil washes away easily. Make small field bunds and add cow-dung manure to hold soil together.',
  };

  const cropMap: Record<SoilTypeKey, string> = {
    black_cotton:
      'Great for Cotton, Soybean, Tur, Gram, and Wheat. Change crops each season (like Soybean then Gram) to keep soil strong.',
    loam:
      'Works well for almost everything: Soybean, Wheat, Vegetables, and Fruit trees. Growing pulse crops keeps soil rich.',
    sandy:
      'Best for Groundnut, Bajra, Moong, Tur, and vegetables with drip pipes. Avoid crops that drink too much water.',
    clay_loam:
      'Good for Wheat, Soybean, Cotton, and seasonal vegetables. Plant on raised ridges so extra rainwater drains away.',
  };

  const irrigationTip =
    irrigation === 'flood'
      ? `Open flood watering wastes nearly half your water and washes away good soil. Using ${crop === 'cotton' || crop === 'vegetables' ? 'Drip pipes' : 'Sprinkler / Drip'} saves water and cuts pump electricity.`
      : irrigation === 'rainfed'
        ? 'Since you depend on rain, build field bunds and small farm ponds to catch rainwater in your own soil.'
        : 'Drip and sprinkler watering save lots of water. Touch the soil a few inches deep with your hand before turning on the pump.';

  const fertilizerTip =
    soilColor === 'deep_black' || soilColor === 'dark_brown'
      ? 'Dark soil already has good strength. Do not throw too much urea at once—give small amounts as the crop grows.'
      : 'Light-colored soil needs extra natural food. Mix cow-dung compost along with your regular fertilizer.';

  return {
    topsoilHex,
    subsoilHex,
    drainageText: drainageMap[soilType],
    retentionText: retentionMap[soilType],
    protectionAdvice: protectionMap[condition],
    suitableCrops: cropMap[soilType],
    waterSavingAdvice: irrigationTip,
    fertilizerAdvice: fertilizerTip,
  };
}
