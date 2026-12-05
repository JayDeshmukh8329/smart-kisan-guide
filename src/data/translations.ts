import {
  AdoptionLevel,
  CropKey,
  CropStageKey,
  IrrigationKey,
  Language,
  SoilColorKey,
  SoilConditionKey,
  SoilTypeKey,
  WeatherScenarioKey,
} from '../types';

export interface TranslationBundle {
  brandTitle: string;
  audio: {
    listen: string;
    stop: string;
  };
  nav: {
    overview: string;
    soil: string;
    weather: string;
    feedback: string;
    ctaFeedback: string;
  };
  toolbar: {
    studyLocation: string;
    visitDate: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreWeatherBtn: string;
    openSoilBtn: string;
    factHeading: string;
    areaLabel: string;
    visitLabel: string;
    cropsLabel: string;
    irrigationLabel: string;
    challengesHeading: string;
    challenges: string[];
  };
  kpis: {
    techDemoValue: string;
    techDemoLabel: string;
    languagesValue: string;
    languagesLabel: string;
    adoptionShiftValue: string;
    adoptionShiftLabel: string;
    practiceValue: string;
    practiceLabel: string;
  };
  adoption: {
    heading: string;
    subheading: string;
    filterAll: string;
    filterBefore: string;
    filterAfter: string;
    beforeLabel: string;
    afterLabel: string;
    techCol: string;
    beforeCol: string;
    afterCol: string;
    technologies: Record<
      'soilApp' | 'weatherApp' | 'dripIrrigation' | 'soilSensors' | 'marketPlatforms',
      string
    >;
    levels: Record<AdoptionLevel, string>;
  };
  takeaways: {
    heading: string;
    subheading: string;
    barriersTitle: string;
    barriers: string[];
    impactTitle: string;
    impacts: string[];
    futureTitle: string;
    futureItems: { title: string; desc: string }[];
  };
  soil: {
    heading: string;
    subheading: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    step5Title: string;
    profileTitle: string;
    drainageLabel: string;
    retentionLabel: string;
    advisoryTitle: string;
    protectionTitle: string;
    suitableCropsTitle: string;
    waterSavingTitle: string;
    fertilizerTitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    types: Record<SoilTypeKey, string>;
    colors: Record<SoilColorKey, string>;
    conditions: Record<SoilConditionKey, string>;
    crops: Record<CropKey, string>;
    irrigations: Record<IrrigationKey, string>;
  };
  weather: {
    heading: string;
    subheading: string;
    plannerTitle: string;
    scenarioLabel: string;
    stageLabel: string;
    scenarios: Record<WeatherScenarioKey, string>;
    stages: Record<CropStageKey, string>;
    statusLabels: {
      recommended: string;
      caution: string;
      avoid: string;
    };
    cards: {
      preSowing: string;
      irrigation: string;
      spraying: string;
      marketStorage: string;
    };
    comparatorTitle: string;
    comparatorSub: string;
    acresLabel: string;
    floodTitle: string;
    dripTitle: string;
    waterUsageLabel: string;
    efficiencyLabel: string;
    runoffRiskLabel: string;
    savingsLabel: string;
    directoryTitle: string;
    directorySub: string;
    filterAll: string;
    filterSoil: string;
    filterWeather: string;
    filterMarket: string;
    openPlatform: string;
    platformDescriptions: Record<string, string>;
  };
  feedback: {
    heading: string;
    subheading: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    villageLabel: string;
    landLabel: string;
    cropsLabel: string;
    cropsPlaceholder: string;
    smartphoneLabel: string;
    q1: string;
    q2: string;
    q3: string;
    q4: string;
    q5: string;
    q6: string;
    ratingLabel: string;
    suggestionsLabel: string;
    suggestionsPlaceholder: string;
    submitBtn: string;
    submittedBanner: string;
    options: {
      yes: string;
      no: string;
      somewhat: string;
      maybe: string;
      cost: string;
      training: string;
      internet: string;
      other: string;
      excellent: string;
      good: string;
      average: string;
      poor: string;
    };
    trackerTitle: string;
    totalResponses: string;
    smartphoneRate: string;
    willingRate: string;
    topBarrier: string;
    exportCsvBtn: string;
    resetSampleBtn: string;
    clearAllBtn: string;
    confirmClearText: string;
    confirmBtn: string;
    cancelBtn: string;
    searchPlaceholder: string;
    emptyStateTitle: string;
    emptyStateDesc: string;
    tableHeaders: {
      farmer: string;
      crops: string;
      willing: string;
      barrier: string;
      rating: string;
    };
  };
  footer: {
    caption: string;
    subcaption: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandTitle: 'Kisan Smart Guide',
    audio: {
      listen: 'Listen',
      stop: 'Stop Voice',
    },
    nav: {
      overview: 'Home',
      soil: 'Check Soil',
      weather: 'Weather & Water',
      feedback: 'Your Feedback',
      ctaFeedback: 'Give Feedback',
    },
    toolbar: {
      studyLocation: 'Chikhli Rural, Maharashtra',
      visitDate: '23 Nov 2026',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Simple Farming Helper · Chikhli Rural',
      title: 'Easy Smart Farming Guide for Every Farmer',
      subtitle:
        'Check what your soil needs, see when to water or spray before rain, and share your feedback in simple words—with voice read-aloud in English, Marathi, and Hindi.',
      exploreWeatherBtn: 'Check Weather & Water',
      openSoilBtn: 'Check Your Soil',
      factHeading: 'Village Study Summary',
      areaLabel: 'Village',
      visitLabel: 'Visit Date',
      cropsLabel: 'Main Crops',
      irrigationLabel: 'Water Focus',
      challengesHeading: 'Problems Farmers Shared With Us',
      challenges: [
        'Rain comes late or suddenly changes',
        'Water shortage and open flood water wastage',
        'High cost of seeds, fertilizer, and spray',
        'Phone apps are mostly in difficult English',
        'Slow internet signal on the farm',
      ],
    },
    kpis: {
      techDemoValue: '5',
      techDemoLabel: 'Simple Farming Tools Shown',
      languagesValue: '3',
      languagesLabel: 'Easy Languages (English, Marathi, Hindi)',
      adoptionShiftValue: 'High',
      adoptionShiftLabel: 'Farmer Interest After Seeing Live Demo',
      practiceValue: '100%',
      practiceLabel: 'Tried Directly on Farmer Phones',
    },
    adoption: {
      heading: 'How Useful Farmers Found These Tools',
      subheading:
        'Tap the buttons to see what farmers knew before our visit versus how interested they were after trying the apps in local language.',
      filterAll: 'Before & After',
      filterBefore: 'Before Demo',
      filterAfter: 'After Demo',
      beforeLabel: 'Before Seeing App',
      afterLabel: 'Interest After Demo',
      techCol: 'Farming Tool',
      beforeCol: 'Before',
      afterCol: 'After Demo',
      technologies: {
        soilApp: 'Soil Checking App',
        weatherApp: 'Weather Alert App',
        dripIrrigation: 'Drip & Sprinkler Pipes',
        soilSensors: 'Soil Wetness Meter',
        marketPlatforms: 'Phone Mandi Price Check',
      },
      levels: {
        'Very Low': 'Very Few Knew',
        Low: 'Few Knew',
        Medium: 'Some Knew',
        High: 'Most Want It',
      },
    },
    takeaways: {
      heading: 'What We Learned Together',
      subheading: 'Simple points from talking with farmers in Chikhli Rural.',
      barriersTitle: 'What Stops Farmers From Using Tech',
      barriers: [
        'Sensors and drip pipes cost too much money upfront',
        'Nobody showed how to use apps in Marathi or Hindi',
        'Weak mobile internet out in the fields',
        'Habit of guessing instead of checking data',
      ],
      impactTitle: 'What Changed After Live Demo',
      impacts: [
        'Farmers saw their phone can help save water and money—not just make calls.',
        'Farmers learned why drip pipes save half the water compared to open flood water.',
        'Farmers started checking rain alerts before spraying medicine on crops.',
        'Young family members helped elders learn the phone buttons easily.',
      ],
      futureTitle: 'Helpful Next Steps for Villages',
      futureItems: [
        {
          title: 'Local Language Voice Apps',
          desc: 'Apps that speak Marathi and Hindi clearly so reading is not required.',
        },
        {
          title: 'Shared Village Equipment',
          desc: 'Farmer groups (FPOs) sharing soil meters and drones to lower costs.',
        },
        {
          title: 'Village Youth Helpers',
          desc: 'Local youth helping farmers check soil, weather, and mandi prices.',
        },
        {
          title: 'Subsidy Support',
          desc: 'Easy help to get government support for drip irrigation and solar pumps.',
        },
      ],
    },
    soil: {
      heading: 'Easy Soil & Crop Helper',
      subheading:
        'Just tap the pictures and buttons below that match your farm. Then tap Listen to hear simple advice.',
      step1Title: '1. Tap your soil type',
      step2Title: '2. Tap your soil color',
      step3Title: '3. How does the soil feel right now?',
      step4Title: '4. Which crop are you growing?',
      step5Title: '5. How do you give water?',
      profileTitle: 'Your Soil Snapshot',
      drainageLabel: 'Water Drainage',
      retentionLabel: 'Holds Water',
      advisoryTitle: 'Simple Advice for Your Farm',
      protectionTitle: 'Keep Your Soil Healthy',
      suitableCropsTitle: 'Best Crops to Grow',
      waterSavingTitle: 'Save Water & Electricity',
      fertilizerTitle: 'Smart Fertilizer Tip',
      disclaimerTitle: 'Helpful Guide Only',
      disclaimerText:
        'This gives easy everyday guidance. For an exact soil test card, take a soil sample to your nearest Krishi Kendra.',
      types: {
        black_cotton: 'Black Sticky Soil (Regur)',
        loam: 'Soft Brown Soil (Loam)',
        sandy: 'Light Sandy Soil',
        clay_loam: 'Mixed Clay Soil',
      },
      colors: {
        deep_black: 'Deep Black',
        dark_brown: 'Dark Brown',
        reddish_brown: 'Reddish Brown',
        light_gray: 'Light Yellow / Gray',
      },
      conditions: {
        cracked_dry: 'Dry & Cracked',
        moist_crumbly: 'Soft & Damp (Good)',
        waterlogged: 'Too Wet / Standing Water',
        loose_powdery: 'Dry & Dusty',
      },
      crops: {
        cotton: 'Cotton',
        soybean: 'Soybean',
        tur: 'Tur Dal',
        wheat_gram: 'Wheat / Gram',
        vegetables: 'Vegetables',
      },
      irrigations: {
        rainfed: 'Only Rain',
        flood: 'Open Flood Water',
        drip: 'Drip Pipes',
        sprinkler: 'Sprinkler',
      },
    },
    weather: {
      heading: 'Today’s Weather & Water Helper',
      subheading:
        'Tap what the weather looks like today to see Green (Safe), Yellow (Be Careful), or Red (Stop) advice for your farm.',
      plannerTitle: 'Tap Weather & Crop Stage',
      scenarioLabel: 'What is the weather forecast?',
      stageLabel: 'What stage is your crop in?',
      scenarios: {
        heavy_rain: 'Heavy Rain Coming',
        high_wind_heat: 'Very Hot & Strong Wind',
        dry_spell: 'No Rain / Dry Days',
        clear_calm: 'Clear & Calm Day',
      },
      stages: {
        pre_sowing: 'Before Sowing (Land Prep)',
        vegetative: 'Growing Plants',
        flowering: 'Flowers & Pods Coming',
        harvest: 'Ready to Cut & Sell',
      },
      statusLabels: {
        recommended: 'Safe to Do',
        caution: 'Be Careful',
        avoid: 'Do Not Do Today',
      },
      cards: {
        preSowing: 'Sowing & Field Work',
        irrigation: 'Giving Water',
        spraying: 'Spraying Medicine',
        marketStorage: 'Cutting & Selling',
      },
      comparatorTitle: 'How Much Water Does Drip Save?',
      comparatorSub: 'Choose your farm acres to compare open flood water vs. drip pipes.',
      acresLabel: 'Your Farm Acres',
      floodTitle: 'Open Flood Water',
      dripTitle: 'Drip Pipes',
      waterUsageLabel: 'Water Used',
      efficiencyLabel: 'Reaches Roots',
      runoffRiskLabel: 'Water Wasted',
      savingsLabel: 'Water Saved Every Turn',
      directoryTitle: 'Free Helpful Farming Apps',
      directorySub: 'Trusted phone apps and websites you can ask a youth or Krishi Kendra to install.',
      filterAll: 'All Apps',
      filterSoil: 'Soil Help',
      filterWeather: 'Weather & Plant Care',
      filterMarket: 'Mandi & Govt',
      openPlatform: 'Open Link',
      platformDescriptions: {
        'kisan-suvidha': 'Free government app for weather, mandi rates, and farm help.',
        enam: 'Check crop selling prices in nearby mandis before going to sell.',
        meghdoot: '5-day rain and weather alerts in Marathi and Hindi.',
        nbsslup: 'Government soil maps and land advice.',
        icar: 'Trusted farming guides from Indian agriculture scientists.',
        agrostar: 'Buy seeds/inputs and call crop experts for help.',
        plantix: 'Take a photo of a sick leaf to find out which disease or pest it has.',
      },
    },
    feedback: {
      heading: 'Share Your Experience',
      subheading:
        'Simple form for farmers—just tap Yes or No. You can also tap Listen to hear each question.',
      formTitle: 'Tap Your Answers',
      nameLabel: 'Your Name',
      namePlaceholder: 'Type your name here',
      villageLabel: 'Village Name',
      landLabel: 'Farm Size (Acres)',
      cropsLabel: 'What Do You Grow?',
      cropsPlaceholder: 'e.g., Soybean, Cotton',
      smartphoneLabel: 'Do you have a touchscreen phone?',
      q1: '1. Did you know about farming apps before today?',
      q2: '2. Was this demonstration easy to understand?',
      q3: '3. Are the soil and weather tools helpful for you?',
      q4: '4. Would you like to use these tools on your farm?',
      q5: '5. What is your biggest problem in using phone apps?',
      q6: '6. Would you like more hands-on training in your village?',
      ratingLabel: 'How was today’s session?',
      suggestionsLabel: 'Any Other Message? (Optional)',
      suggestionsPlaceholder: 'Write any wish or question...',
      submitBtn: 'Save My Feedback',
      submittedBanner: 'Thank you! Your feedback has been saved.',
      options: {
        yes: 'Yes',
        no: 'No',
        somewhat: 'A Little',
        maybe: 'Maybe',
        cost: 'Too Costly',
        training: 'Need Training',
        internet: 'Weak Network',
        other: 'Other',
        excellent: 'Very Good',
        good: 'Good',
        average: 'Okay',
        poor: 'Needs Improvement',
      },
      trackerTitle: 'What Farmers Said So Far',
      totalResponses: 'Farmers Replied',
      smartphoneRate: 'Have Phone',
      willingRate: 'Want to Use Tools',
      topBarrier: 'Main Problem',
      exportCsvBtn: 'Download List',
      resetSampleBtn: 'Show Sample Replies',
      clearAllBtn: 'Clear List',
      confirmClearText: 'Delete all saved replies?',
      confirmBtn: 'Yes, Delete',
      cancelBtn: 'Cancel',
      searchPlaceholder: 'Search by name or crop...',
      emptyStateTitle: 'No replies saved yet',
      emptyStateDesc: 'Fill the simple form on the left or tap below to load sample replies.',
      tableHeaders: {
        farmer: 'Farmer',
        crops: 'Crops',
        willing: 'Will Use?',
        barrier: 'Problem',
        rating: 'Rating',
      },
    },
    footer: {
      caption: 'Kisan Smart Guide · Chikhli Rural Field Study',
      subcaption: 'Simple soil, weather, water, and farming help in English, Marathi, and Hindi',
    },
  },
  mr: {
    brandTitle: 'शेतकरी स्मार्ट मदत',
    audio: {
      listen: 'ऐका',
      stop: 'बंद करा',
    },
    nav: {
      overview: 'मुख्य पान',
      soil: 'माती तपासा',
      weather: 'पाऊस व पाणी',
      feedback: 'तुमचे मत',
      ctaFeedback: 'मत नोंदवा',
    },
    toolbar: {
      studyLocation: 'चिखली ग्रामीण, महाराष्ट्र',
      visitDate: '२३ नोव्हेंबर २०२६',
      languageLabel: 'भाषा',
    },
    hero: {
      kicker: 'सोपी शेती मदत · चिखली ग्रामीण',
      title: 'प्रत्येक शेतकऱ्यासाठी सोपे स्मार्ट शेती मार्गदर्शन',
      subtitle:
        'तुमच्या जमिनीला काय हवे ते पहा, पावसाआधी पाणी किंवा फवारणी कधी करावी ते तपासा आणि मराठीतून ऐका व वापरा.',
      exploreWeatherBtn: 'पाऊस व पाणी पहा',
      openSoilBtn: 'माती तपासा',
      factHeading: 'गावातील अभ्यासाचा सारांश',
      areaLabel: 'गाव',
      visitLabel: 'भेटीचा दिवस',
      cropsLabel: 'मुख्य पिके',
      irrigationLabel: 'पाणी बचत',
      challengesHeading: 'शेतकऱ्यांनी सांगितलेल्या मुख्य अडचणी',
      challenges: [
        'पाऊस वेळेवर येत नाही किंवा अचानक बदलतो',
        'पाण्याची टंचाई आणि पाटपाण्यामुळे पाणी वाया जाते',
        'बियाणे, खते आणि फवारणीचा खर्च खूप वाढला आहे',
        'मोबाईल अ‍ॅप्स अवघड इंग्रजीत असतात',
        'शेतात मोबाईल नेटवर्क आणि इंटरनेट कमजोर असते',
      ],
    },
    kpis: {
      techDemoValue: '5',
      techDemoLabel: 'सोपी शेती साधने दाखवली',
      languagesValue: '3',
      languagesLabel: 'सोप्या भाषा (मराठी, हिंदी, English)',
      adoptionShiftValue: 'खूप जास्त',
      adoptionShiftLabel: 'प्रात्यक्षिक पाहिल्यावर शेतकऱ्यांची आवड',
      practiceValue: '100%',
      practiceLabel: 'शेतकऱ्यांच्या फोनवर थेट सराव',
    },
    adoption: {
      heading: 'अ‍ॅप पाहिल्यावर शेतकऱ्यांना काय वाटले?',
      subheading:
        'भेटीपूर्वी किती जणांना माहिती होती आणि मराठीतून पाहिल्यानंतर किती जणांना वापरण्याची इच्छा झाली ते पहा.',
      filterAll: 'आधी आणि नंतर',
      filterBefore: 'पाहण्याआधी',
      filterAfter: 'पाहिल्यानंतर',
      beforeLabel: 'पाहण्याआधी माहिती',
      afterLabel: 'पाहिल्यानंतर आवड',
      techCol: 'शेती साधन',
      beforeCol: 'आधी',
      afterCol: 'नंतर',
      technologies: {
        soilApp: 'माती तपासणी अ‍ॅप',
        weatherApp: 'पाऊस व हवामान अ‍ॅप',
        dripIrrigation: 'ठिबक व तुषार सिंचन',
        soilSensors: 'माती ओलावा मीटर',
        marketPlatforms: 'मोबाईलवर मंडी बाजारभाव',
      },
      levels: {
        'Very Low': 'खूप कमी माहिती',
        Low: 'थोडी माहिती',
        Medium: 'काहींना माहिती',
        High: 'सगळ्यांना आवडले',
      },
    },
    takeaways: {
      heading: 'आपण एकत्र काय शिकलो',
      subheading: 'चिखली ग्रामीणमधील शेतकऱ्यांशी बोलून समजलेले सोपे मुद्दे.',
      barriersTitle: 'नवीन तंत्रज्ञान वापरताना येणाऱ्या अडचणी',
      barriers: [
        'सेन्सर्स व ठिबकसाठी सुरुवातीला जास्त पैसे लागतात',
        'मराठीत कोणीही अ‍ॅप वापरून दाखवले नव्हते',
        'शेतात इंटरनेट नीट चालत नाही',
        'अंदाजाने शेती करण्याची जुनी सवय',
      ],
      impactTitle: 'प्रात्यक्षिक दाखवल्यावर काय बदल झाला',
      impacts: [
        'शेतकऱ्यांना समजले की फोन फक्त बोलण्यासाठी नाही तर पाणी आणि पैसे वाचवण्यासाठीही आहे.',
        'पाटपाण्यापेक्षा ठिबकमुळे अर्धे पाणी कसे वाचते हे सहज समजले.',
        'फवारणी करण्याआधी पावसाचा अंदाज बघण्याची सवय लागली.',
        'घरातील तरुण मुलांनी मोठ्यांना अ‍ॅप चालवायला मदत केली.',
      ],
      futureTitle: 'गावासाठी पुढची सोपी पावले',
      futureItems: [
        {
          title: 'मराठीत बोलणारे अ‍ॅप्स',
          desc: 'असे अ‍ॅप जे मराठीतून बोलून सल्ला देतील म्हणजे वाचायची गरज नाही.',
        },
        {
          title: 'गावात एकत्र साधने',
          desc: 'शेतकरी गटांमार्फत माती मीटर आणि ड्रोन एकत्र वापरून खर्च कमी करणे.',
        },
        {
          title: 'गावातील तरुण मदतनीस',
          desc: 'गावातील तरुणांनी शेतकऱ्यांना बाजारभाव व हवामान पाहण्यात मदत करणे.',
        },
        {
          title: 'सरकारी अनुदान मदत',
          desc: 'ठिबक सिंचन व सौर पंपासाठी सरकारी मदतीची सोपी माहिती.',
        },
      ],
    },
    soil: {
      heading: 'सोपा माती आणि पीक सल्लागार',
      subheading:
        'तुमच्या शेतासारखे चित्र आणि बटण दाबा. नंतर "ऐका" बटण दाबून सोपा सल्ला ऐका.',
      step1Title: '१. तुमच्या मातीचा प्रकार निवडा',
      step2Title: '२. मातीचा रंग निवडा',
      step3Title: '३. सध्या माती हाताला कशी लागते?',
      step4Title: '४. तुम्ही कोणते पीक घेत आहात?',
      step5Title: '५. पिकाला पाणी कसे देता?',
      profileTitle: 'तुमच्या मातीचा सारांश',
      drainageLabel: 'पाण्याचा निचरा',
      retentionLabel: 'ओलावा टिकतो का',
      advisoryTitle: 'तुमच्या शेतासाठी सोपा सल्ला',
      protectionTitle: 'माती चांगली कशी ठेवावी',
      suitableCropsTitle: 'कोणती पिके चांगली येतील',
      waterSavingTitle: 'पाणी व वीज कशी वाचवावी',
      fertilizerTitle: 'खताचा सोपा सल्ला',
      disclaimerTitle: 'फक्त मार्गदर्शनासाठी',
      disclaimerText:
        'ही सोपी रोजची माहिती आहे. अचूक माती तपासणीसाठी मातीचा नमुना जवळच्या कृषी केंद्रात तपासा.',
      types: {
        black_cotton: 'काळी चिकण माती',
        loam: 'भुसभुशीत तपकिरी माती',
        sandy: 'हलकी वालुकामय माती',
        clay_loam: 'मिश्र गाळाची माती',
      },
      colors: {
        deep_black: 'गडद काळा',
        dark_brown: 'गडद तपकिरी',
        reddish_brown: 'तांबूस तपकिरी',
        light_gray: 'फिकट पिवळा / राखाडी',
      },
      conditions: {
        cracked_dry: 'कोरडी व भेगा पडलेली',
        moist_crumbly: 'ओलसर व मऊ (चांगली)',
        waterlogged: 'खूप ओल / पाणी साचलेले',
        loose_powdery: 'कोरडी धूळ / सुटी',
      },
      crops: {
        cotton: 'कापूस',
        soybean: 'सोयाबीन',
        tur: 'तूर',
        wheat_gram: 'गहू / हरभरा',
        vegetables: 'भाजीपाला',
      },
      irrigations: {
        rainfed: 'फक्त पाऊस',
        flood: 'पाटपाणी (मोकळे पाणी)',
        drip: 'ठिबक सिंचन',
        sprinkler: 'तुषार सिंचन',
      },
    },
    weather: {
      heading: 'आजचे हवामान आणि पाणी मदत',
      subheading:
        'आज हवामान कसे आहे ते दाबा आणि हिरवे (करा), पिवळे (जपून) किंवा लाल (थांबा) ते पहा.',
      plannerTitle: 'हवामान आणि पिकाची अवस्था निवडा',
      scenarioLabel: 'आजचे हवामान कसे आहे?',
      stageLabel: 'पीक कोणत्या टप्प्यात आहे?',
      scenarios: {
        heavy_rain: 'जोरात पाऊस येणार आहे',
        high_wind_heat: 'खूप ऊन आणि वारा आहे',
        dry_spell: 'पाऊस नाही / कोरडे दिवस',
        clear_calm: 'साफ आकाश व शांत वारा',
      },
      stages: {
        pre_sowing: 'पेरणीपूर्वी मशागत',
        vegetative: 'पीक वाढत आहे',
        flowering: 'फुले व शेंगा येत आहेत',
        harvest: 'काढणी व विक्रीची वेळ',
      },
      statusLabels: {
        recommended: 'आज करू शकता',
        caution: 'सावधगिरीने करा',
        avoid: 'आज करू नका',
      },
      cards: {
        preSowing: 'पेरणी व शेती काम',
        irrigation: 'पाणी देणे',
        spraying: 'फवारणी करणे',
        marketStorage: 'काढणी व विक्री',
      },
      comparatorTitle: 'ठिबकमुळे किती पाणी वाचते?',
      comparatorSub: 'तुमचे एकर निवडा आणि पाटपाणी व ठिबकमधील फरक पहा.',
      acresLabel: 'तुमची जमीन (एकर)',
      floodTitle: 'पाटपाणी (मोकळे पाणी)',
      dripTitle: 'ठिबक सिंचन',
      waterUsageLabel: 'लागणारे पाणी',
      efficiencyLabel: 'मुळांपर्यंत पोहोचते',
      runoffRiskLabel: 'वाया जाणारे पाणी',
      savingsLabel: 'प्रत्येक वेळी वाचलेले पाणी',
      directoryTitle: 'शेतकऱ्यांसाठी मोफत उपयुक्त अ‍ॅप्स',
      directorySub: 'तुम्ही घरातील तरुणांच्या किंवा कृषी केंद्राच्या मदतीने ही मोफत अ‍ॅप्स फोनमध्ये घेऊ शकता.',
      filterAll: 'सर्व अ‍ॅप्स',
      filterSoil: 'माती मदत',
      filterWeather: 'पाऊस व पीक काळजी',
      filterMarket: 'बाजारभाव व शासन',
      openPlatform: 'लिंक पहा',
      platformDescriptions: {
        'kisan-suvidha': 'हवामान, बाजारभाव आणि शेती मदतीसाठी मोफत सरकारी अ‍ॅप.',
        enam: 'माल विकायला नेण्याआधी जवळच्या मंडीतील भाव मोबाईलवर पहा.',
        meghdoot: 'पुढच्या ५ दिवसांचा पाऊस आणि हवामान अंदाज मराठीत पहा.',
        nbsslup: 'सरकारी माती नकाशे आणि जमिनीचा सल्ला.',
        icar: 'भारतीय कृषी शास्त्रज्ञांचे विश्वासू शेती मार्गदर्शन.',
        agrostar: 'बियाणे माहिती आणि तज्ज्ञांना फोनवर प्रश्न विचारा.',
        plantix: 'रोगाट पानाचा फोटो काढून कोणता रोग आहे ते लगेच ओळखा.',
      },
    },
    feedback: {
      heading: 'तुमचा अनुभव सांगा',
      subheading:
        'शेतकऱ्यांसाठी सोपा फॉर्म—फक्त होय किंवा नाही दाबा. प्रश्न ऐकण्यासाठी "ऐका" बटण दाबा.',
      formTitle: 'तुमचे उत्तर निवडा',
      nameLabel: 'तुमचे नाव',
      namePlaceholder: 'येथे तुमचे नाव लिहा',
      villageLabel: 'गावाचे नाव',
      landLabel: 'शेती किती एकर आहे?',
      cropsLabel: 'कोणती पिके घेता?',
      cropsPlaceholder: 'उदा. सोयाबीन, कापूस',
      smartphoneLabel: 'तुमच्याकडे टचस्क्रीन फोन आहे का?',
      q1: '१. आजच्याआधी तुम्हाला शेती अ‍ॅप्सबद्दल माहिती होती का?',
      q2: '२. आम्ही दाखवलेली माहिती समजायला सोपी होती का?',
      q3: '३. माती आणि हवामान अ‍ॅप तुम्हाला उपयोगी वाटते का?',
      q4: '४. तुम्ही ही अ‍ॅप्स तुमच्या शेतीसाठी वापराल का?',
      q5: '५. मोबाईल अ‍ॅप वापरण्यात सर्वात मोठी अडचण कोणती?',
      q6: '६. तुमच्या गावात असे आणखी प्रशिक्षण हवे का?',
      ratingLabel: 'आजचा कार्यक्रम कसा वाटला?',
      suggestionsLabel: 'आणखी काही सांगायचे आहे का? (ऐच्छिक)',
      suggestionsPlaceholder: 'तुमची इच्छा किंवा प्रश्न लिहा...',
      submitBtn: 'माझे मत जतन करा',
      submittedBanner: 'धन्यवाद! तुमचे मत जतन केले आहे.',
      options: {
        yes: 'होय',
        no: 'नाही',
        somewhat: 'थोडेसे',
        maybe: 'पाहू / कदाचित',
        cost: 'खूप खर्च',
        training: 'प्रशिक्षण हवे',
        internet: 'नेटवर्क नाही',
        other: 'इतर',
        excellent: 'खूप छान',
        good: 'चांगले',
        average: 'ठीक आहे',
        poor: 'सुधारणा हवी',
      },
      trackerTitle: 'शेतकऱ्यांनी दिलेली उत्तरे',
      totalResponses: 'एकूण शेतकरी',
      smartphoneRate: 'फोन असलेले',
      willingRate: 'वापरायला तयार',
      topBarrier: 'मुख्य अडचण',
      exportCsvBtn: 'यादी डाउनलोड',
      resetSampleBtn: 'नमुना उत्तरे पहा',
      clearAllBtn: 'यादी पुसा',
      confirmClearText: 'सर्व जतन केलेली उत्तरे पुसायची का?',
      confirmBtn: 'होय, पुसा',
      cancelBtn: 'रद्द करा',
      searchPlaceholder: 'नाव किंवा पिकावरून शोधा...',
      emptyStateTitle: 'अजून कोणतीही नोंद नाही',
      emptyStateDesc: 'डावीकडील सोपा फॉर्म भरा किंवा नमुना उत्तरे लोड करा.',
      tableHeaders: {
        farmer: 'शेतकरी',
        crops: 'पिके',
        willing: 'वापरणार का?',
        barrier: 'अडचण',
        rating: 'मत',
      },
    },
    footer: {
      caption: 'शेतकरी स्मार्ट मदत · चिखली ग्रामीण क्षेत्रीय अभ्यास',
      subcaption: 'माती, पाऊस, पाणी आणि शेतीची सोपी माहिती मराठी, हिंदी आणि इंग्रजीमध्ये',
    },
  },
  hi: {
    brandTitle: 'किसान स्मार्ट गाइड',
    audio: {
      listen: 'सुनें',
      stop: 'रोकें',
    },
    nav: {
      overview: 'मुख्य पेज',
      soil: 'मिट्टी जांचें',
      weather: 'मौसम व पानी',
      feedback: 'आपकी राय',
      ctaFeedback: 'राय दें',
    },
    toolbar: {
      studyLocation: 'चिखली ग्रामीण, महाराष्ट्र',
      visitDate: '23 नवंबर 2026',
      languageLabel: 'भाषा',
    },
    hero: {
      kicker: 'आसान खेती सहायता · चिखली ग्रामीण',
      title: 'हर किसान के लिए आसान स्मार्ट खेती गाइड',
      subtitle:
        'अपनी मिट्टी की जरूरत जानें, बारिश से पहले पानी या छिड़काव कब करें देखें, और हिंदी व मराठी में बोलकर सुनें और इस्तेमाल करें।',
      exploreWeatherBtn: 'मौसम व पानी देखें',
      openSoilBtn: 'अपनी मिट्टी जांचें',
      factHeading: 'गांव अध्ययन सारांश',
      areaLabel: 'गांव',
      visitLabel: 'भेंट तिथि',
      cropsLabel: 'मुख्य फसलें',
      irrigationLabel: 'पानी बचत',
      challengesHeading: 'किसानों द्वारा बताई गई मुख्य समस्याएं',
      challenges: [
        'बारिश समय पर नहीं आती या अचानक बदल जाती है',
        'पानी की कमी और खुले पानी (पाट) से पानी की बर्बादी',
        'बीज, खाद और दवा का खर्च बहुत बढ़ गया है',
        'मोबाइल ऐप्स ज्यादातर कठिन अंग्रेजी में होते हैं',
        'खेतों में मोबाइल नेटवर्क और इंटरनेट कमजोर रहता है',
      ],
    },
    kpis: {
      techDemoValue: '5',
      techDemoLabel: 'आसान खेती साधन दिखाए गए',
      languagesValue: '3',
      languagesLabel: 'आसान भाषाएं (हिंदी, मराठी, English)',
      adoptionShiftValue: 'बहुत अधिक',
      adoptionShiftLabel: 'डेमो देखने के बाद किसानों की रुचि',
      practiceValue: '100%',
      practiceLabel: 'किसानों के फोन पर सीधा अभ्यास',
    },
    adoption: {
      heading: 'ऐप देखने के बाद किसानों को कैसा लगा?',
      subheading:
        'भेंट से पहले कितने लोग जानते थे और अपनी भाषा में देखने के बाद कितने लोग इस्तेमाल करना चाहते हैं, यह देखें।',
      filterAll: 'पहले और बाद में',
      filterBefore: 'देखने से पहले',
      filterAfter: 'देखने के बाद',
      beforeLabel: 'पहले की जानकारी',
      afterLabel: 'डेमो के बाद रुचि',
      techCol: 'खेती साधन',
      beforeCol: 'पहले',
      afterCol: 'बाद में',
      technologies: {
        soilApp: 'मिट्टी जांच ऐप',
        weatherApp: 'मौसम व बारिश ऐप',
        dripIrrigation: 'ड्रिप व फव्वारा सिंचाई',
        soilSensors: 'मिट्टी नमी मीटर',
        marketPlatforms: 'फोन पर मंडी भाव',
      },
      levels: {
        'Very Low': 'बहुत कम पता था',
        Low: 'कम पता था',
        Medium: 'कुछ को पता था',
        High: 'सबको पसंद आया',
      },
    },
    takeaways: {
      heading: 'हमने मिलकर क्या सीखा',
      subheading: 'चिखली ग्रामीण के किसानों से बात करके मिले आसान बिंदु।',
      barriersTitle: 'नई तकनीक अपनाने में आने वाली दिक्कतें',
      barriers: [
        'सेंसर और ड्रिप पाइप में शुरुआत में ज्यादा पैसे लगते हैं',
        'हिंदी या मराठी में किसी ने ऐप चलाकर नहीं दिखाया था',
        'खेतों में इंटरनेट ठीक से नहीं चलता',
        'अंदाजे से खेती करने की पुरानी आदत',
      ],
      impactTitle: 'लाइव डेमो के बाद क्या बदलाव आया',
      impacts: [
        'किसानों ने समझा कि फोन सिर्फ बात करने के लिए नहीं, पानी और पैसा बचाने के लिए भी है।',
        'खुले पानी के मुकाबले ड्रिप से आधा पानी कैसे बचता है, यह आसानी से समझ आया।',
        'दवा छिड़कने से पहले बारिश की जानकारी देखने की आदत शुरू हुई।',
        'घर के युवाओं ने बड़ों को फोन के बटन चलाने में मदद की।',
      ],
      futureTitle: 'गांवों के लिए अगले आसान कदम',
      futureItems: [
        {
          title: 'बोलने वाले देसी भाषा ऐप्स',
          desc: 'ऐसे ऐप्स जो हिंदी और मराठी में बोलकर सलाह दें ताकि पढ़ना जरूरी न हो।',
        },
        {
          title: 'गांव में साझा उपकरण',
          desc: 'किसान समूह मिलकर मिट्टी मीटर और ड्रोन इस्तेमाल करें ताकि खर्च कम हो।',
        },
        {
          title: 'गांव के युवा मददगार',
          desc: 'गांव के युवा किसानों को मौसम और मंडी भाव देखने में मदद करें।',
        },
        {
          title: 'सरकारी सब्सिडी मदद',
          desc: 'ड्रिप सिंचाई और सोलर पंप पर सरकारी मदद की आसान जानकारी।',
        },
      ],
    },
    soil: {
      heading: 'आसान मिट्टी और फसल सहायक',
      subheading:
        'अपने खेत से मिलते-जुलते बटन दबाएं। फिर आसान सलाह सुनने के लिए "सुनें" बटन दबाएं।',
      step1Title: '1. अपनी मिट्टी का प्रकार चुनें',
      step2Title: '2. मिट्टी का रंग चुनें',
      step3Title: '3. अभी मिट्टी छूने में कैसी लग रही है?',
      step4Title: '4. आप कौन सी फसल उगा रहे हैं?',
      step5Title: '5. फसल को पानी कैसे देते हैं?',
      profileTitle: 'आपकी मिट्टी की स्थिति',
      drainageLabel: 'पानी निकलना',
      retentionLabel: 'नमी रोकना',
      advisoryTitle: 'आपके खेत के लिए आसान सलाह',
      protectionTitle: 'मिट्टी को मजबूत कैसे रखें',
      suitableCropsTitle: 'कौन सी फसलें अच्छी होंगी',
      waterSavingTitle: 'पानी और बिजली कैसे बचाएं',
      fertilizerTitle: 'खाद की आसान सलाह',
      disclaimerTitle: 'सिर्फ जानकारी के लिए',
      disclaimerText:
        'यह रोज़मर्रा की आसान सलाह है। पक्की मिट्टी जांच के लिए नजदीकी कृषि केंद्र में मिट्टी टेस्ट कराएं।',
      types: {
        black_cotton: 'काली चिकनी मिट्टी',
        loam: 'भुरभुरी भूरी मिट्टी',
        sandy: 'हल्की बलुई मिट्टी',
        clay_loam: 'मिली-जुली दोमट मिट्टी',
      },
      colors: {
        deep_black: 'गहरा काला',
        dark_brown: 'गहरा भूरा',
        reddish_brown: 'लाल-भूरा',
        light_gray: 'हल्का पीला / स्लेटी',
      },
      conditions: {
        cracked_dry: 'सूखी व दरार वाली',
        moist_crumbly: 'नम व नरम (बढ़िया)',
        waterlogged: 'ज्यादा गीली / पानी भरा',
        loose_powdery: 'सूखी धूल जैसी',
      },
      crops: {
        cotton: 'कपास',
        soybean: 'सोयाबीन',
        tur: 'अरहर (तूर)',
        wheat_gram: 'गेहूं / चना',
        vegetables: 'सब्जियां',
      },
      irrigations: {
        rainfed: 'सिर्फ बारिश',
        flood: 'खुला पानी (पाट)',
        drip: 'ड्रिप पाइप',
        sprinkler: 'फव्वारा (स्प्रिंकलर)',
      },
    },
    weather: {
      heading: 'आज का मौसम और पानी सहायक',
      subheading:
        'आज मौसम कैसा है चुनें और देखें हरा (कर सकते हैं), पीला (सावधान), या लाल (आज न करें)।',
      plannerTitle: 'मौसम और फसल की अवस्था चुनें',
      scenarioLabel: 'आज मौसम कैसा रहने वाला है?',
      stageLabel: 'फसल अभी किस अवस्था में है?',
      scenarios: {
        heavy_rain: 'तेज बारिश आने वाली है',
        high_wind_heat: 'तेज धूप और हवा है',
        dry_spell: 'बारिश नहीं / सूखे दिन',
        clear_calm: 'साफ आसमान व शांत हवा',
      },
      stages: {
        pre_sowing: 'बुवाई से पहले तैयारी',
        vegetative: 'पौधे बढ़ रहे हैं',
        flowering: 'फूल व फलियां आ रही हैं',
        harvest: 'कटाई व बेचने का समय',
      },
      statusLabels: {
        recommended: 'आज कर सकते हैं',
        caution: 'ध्यान से करें',
        avoid: 'आज न करें',
      },
      cards: {
        preSowing: 'बुवाई व खेत काम',
        irrigation: 'पानी देना',
        spraying: 'दवा छिड़काव',
        marketStorage: 'कटाई व मंडी',
      },
      comparatorTitle: 'ड्रिप से कितना पानी बचता है?',
      comparatorSub: 'अपने खेत के एकड़ चुनें और खुले पानी व ड्रिप पाइप की तुलना देखें।',
      acresLabel: 'आपकी जमीन (एकड़)',
      floodTitle: 'खुला पानी (पाट)',
      dripTitle: 'ड्रिप पाइप',
      waterUsageLabel: 'लगने वाला पानी',
      efficiencyLabel: 'जड़ों तक पहुंचता है',
      runoffRiskLabel: 'बेकार जाने वाला पानी',
      savingsLabel: 'हर बार बचने वाला पानी',
      directoryTitle: 'किसानों के लिए मुफ्त उपयोगी ऐप्स',
      directorySub: 'घर के युवाओं या कृषि केंद्र की मदद से ये मुफ्त ऐप्स फोन में डलवा सकते हैं।',
      filterAll: 'सभी ऐप्स',
      filterSoil: 'मिट्टी मदद',
      filterWeather: 'मौसम व फसल देखभाल',
      filterMarket: 'मंडी व सरकारी',
      openPlatform: 'लिंक खोलें',
      platformDescriptions: {
        'kisan-suvidha': 'मौसम, मंडी भाव और खेती मदद के लिए मुफ्त सरकारी ऐप।',
        enam: 'उपज बेचने जाने से पहले पास की मंडी के भाव फोन पर देखें।',
        meghdoot: 'आने वाले 5 दिनों की बारिश और मौसम जानकारी हिंदी में देखें।',
        nbsslup: 'सरकारी मिट्टी के नक्शे और जमीन की जानकारी।',
        icar: 'भारतीय कृषि वैज्ञानिकों की भरोसेमंद खेती गाइड।',
        agrostar: 'बीज जानकारी और विशेषज्ञों से फोन पर सलाह लें।',
        plantix: 'बीमार पत्ती की फोटो खींचकर तुरंत रोग की पहचान करें।',
      },
    },
    feedback: {
      heading: 'अपना अनुभव बताएं',
      subheading:
        'किसानों के लिए आसान फॉर्म—बस हाँ या नहीं दबाएं। सवाल सुनने के लिए "सुनें" बटन दबाएं।',
      formTitle: 'अपने जवाब चुनें',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'यहाँ अपना नाम लिखें',
      villageLabel: 'गाँव का नाम',
      landLabel: 'खेत कितने एकड़ है?',
      cropsLabel: 'कौन सी फसलें उगाते हैं?',
      cropsPlaceholder: 'जैसे: सोयाबीन, कपास',
      smartphoneLabel: 'क्या आपके पास टचस्क्रीन फोन है?',
      q1: '1. क्या आज से पहले आपको खेती ऐप्स की जानकारी थी?',
      q2: '2. क्या हमने जो दिखाया वह समझने में आसान था?',
      q3: '3. क्या मिट्टी और मौसम ऐप आपके लिए काम का है?',
      q4: '4. क्या आप अपनी खेती में इन साधनों का उपयोग करेंगे?',
      q5: '5. मोबाइल ऐप चलाने में सबसे बड़ी दिक्कत क्या है?',
      q6: '6. क्या आप अपने गांव में और प्रशिक्षण चाहते हैं?',
      ratingLabel: 'आज का सत्र कैसा लगा?',
      suggestionsLabel: 'कोई और बात? (वैकल्पिक)',
      suggestionsPlaceholder: 'अपनी बात या सवाल लिखें...',
      submitBtn: 'मेरी राय सेव करें',
      submittedBanner: 'धन्यवाद! आपकी राय सेव हो गई है।',
      options: {
        yes: 'हाँ',
        no: 'नहीं',
        somewhat: 'थोड़ा सा',
        maybe: 'शायद',
        cost: 'ज्यादा खर्च',
        training: 'सीखना है',
        internet: 'नेटवर्क कम',
        other: 'अन्य',
        excellent: 'बहुत अच्छा',
        good: 'अच्छा',
        average: 'ठीक है',
        poor: 'सुधार चाहिए',
      },
      trackerTitle: 'किसानों के जवाब',
      totalResponses: 'कुल किसान',
      smartphoneRate: 'फोन वाले किसान',
      willingRate: 'चलाने को तैयार',
      topBarrier: 'मुख्य दिक्कत',
      exportCsvBtn: 'लिस्ट डाउनलोड',
      resetSampleBtn: 'नमूना जवाब देखें',
      clearAllBtn: 'लिस्ट साफ करें',
      confirmClearText: 'क्या सभी सेव जवाब हटाएं?',
      confirmBtn: 'हाँ, हटाएं',
      cancelBtn: 'रद्द करें',
      searchPlaceholder: 'नाम या फसल से खोजें...',
      emptyStateTitle: 'अभी कोई जवाब सेव नहीं है',
      emptyStateDesc: 'बाईं ओर आसान फॉर्म भरें या नमूना जवाब लोड करें।',
      tableHeaders: {
        farmer: 'किसान',
        crops: 'फसलें',
        willing: 'उपयोग करेंगे?',
        barrier: 'दिक्कत',
        rating: 'राय',
      },
    },
    footer: {
      caption: 'किसान स्मार्ट गाइड · चिखली ग्रामीण क्षेत्रीय अध्ययन',
      subcaption: 'मिट्टी, मौसम, पानी और खेती की आसान जानकारी हिंदी, मराठी और अंग्रेजी में',
    },
  },
};
