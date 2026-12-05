import { CropStageKey, Language, ReadinessStatus, WeatherScenarioKey } from '../types';

export interface ActivityReadiness {
  status: ReadinessStatus;
  summary: string;
}

export interface WeatherPlanOutput {
  preSowing: ActivityReadiness;
  irrigation: ActivityReadiness;
  spraying: ActivityReadiness;
  marketStorage: ActivityReadiness;
}

export function getWeatherReadiness(
  lang: Language,
  scenario: WeatherScenarioKey,
  stage: CropStageKey
): WeatherPlanOutput {
  if (lang === 'mr') {
    const byScenario: Record<WeatherScenarioKey, WeatherPlanOutput> = {
      heavy_rain: {
        preSowing: {
          status: 'avoid',
          summary:
            stage === 'pre_sowing'
              ? 'पाऊस येणार असल्याने आज पेरणी करू नका; बी वाहून जाऊ शकते.'
              : 'शेतातील पाण्याची चारी साफ ठेवा म्हणजे पाणी साचणार नाही.',
        },
        irrigation: {
          status: 'avoid',
          summary: 'पाऊस पडणार आहे, त्यामुळे पंप बंद ठेवा. पाणी आणि वीज वाचवा.',
        },
        spraying: {
          status: 'avoid',
          summary: 'पावसात फवारणी करू नका; औषध धुऊन जाईल आणि पैसे वाया जातील.',
        },
        marketStorage: {
          status: stage === 'harvest' ? 'caution' : 'recommended',
          summary: 'काढलेला माल ताडपत्रीने झाकून कोरड्या जागी ठेवा.',
        },
      },
      high_wind_heat: {
        preSowing: {
          status: 'caution',
          summary: 'दुपारच्या कडक उन्हात काम टाळा; सकाळी लवकर किंवा संध्याकाळी मशागत करा.',
        },
        irrigation: {
          status: 'recommended',
          summary: 'दुपारी पाणी देऊ नका. फक्त पहाटे किंवा संध्याकाळी ठिबकने पाणी द्या.',
        },
        spraying: {
          status: 'avoid',
          summary: 'जोरात वाऱ्यात फवारणी करू नका; औषध उडून जाते आणि उन्हाने पाने जळतात.',
        },
        marketStorage: {
          status: 'recommended',
          summary: 'धान्य वाळवण्यासाठी चांगली वेळ आहे. गाडी सकाळी थंड वेळी बाजारात न्या.',
        },
      },
      dry_spell: {
        preSowing: {
          status: stage === 'pre_sowing' ? 'avoid' : 'caution',
          summary: 'जमिनीत ओलावा नसेल तर कोरडी पेरणी करू नका. पालापाचोळ्याचे आच्छादन करा.',
        },
        irrigation: {
          status: 'recommended',
          summary:
            stage === 'flowering'
              ? 'फुले व शेंगा येताना पिकाला पाणी हवे असते; ठिबकने थोडे पाणी द्या.'
              : 'जमिनीत हात घालून ओल तपासा आणि गरज असेल तरच पाणी द्या.',
        },
        spraying: {
          status: 'caution',
          summary: 'दुपारी औषध फवारू नका. अगदी गरज असेल तरच सकाळी लवकर फवारणी करा.',
        },
        marketStorage: {
          status: 'recommended',
          summary: 'ऊन असल्यामुळे माल काढणे आणि मंडीला नेणे सुरक्षित आहे.',
        },
      },
      clear_calm: {
        preSowing: {
          status: 'recommended',
          summary: 'हवामान साफ आहे. नांगरणी आणि पेरणीसाठी आजचा दिवस खूप चांगला आहे.',
        },
        irrigation: {
          status: 'recommended',
          summary: 'ठिबक किंवा तुषारने नेहमीप्रमाणे मोजून पाणी द्या.',
        },
        spraying: {
          status: 'recommended',
          summary: 'वारा शांत आहे. सकाळी ६ ते १० या वेळेत फवारणी करणे सर्वात चांगले.',
        },
        marketStorage: {
          status: 'recommended',
          summary: 'काढणी करून माल साठवण्यासाठी व बाजारात भाव पाहून विकण्यासाठी योग्य वेळ.',
        },
      },
    };
    return byScenario[scenario];
  }

  if (lang === 'hi') {
    const byScenario: Record<WeatherScenarioKey, WeatherPlanOutput> = {
      heavy_rain: {
        preSowing: {
          status: 'avoid',
          summary:
            stage === 'pre_sowing'
              ? 'तेज बारिश आने वाली है, आज बुवाई न करें; बीज बह सकता है।'
              : 'खेत से पानी निकलने की नाली साफ रखें ताकि पानी न भरे।',
        },
        irrigation: {
          status: 'avoid',
          summary: 'बारिश होने वाली है, इसलिए पंप बंद रखें। पानी और बिजली बचाएं।',
        },
        spraying: {
          status: 'avoid',
          summary: 'बारिश में छिड़काव न करें; दवा धुल जाएगी और पैसा बर्बाद होगा।',
        },
        marketStorage: {
          status: stage === 'harvest' ? 'caution' : 'recommended',
          summary: 'कटी हुई फसल को तिरपाल से ढककर सूखी जगह पर रखें।',
        },
      },
      high_wind_heat: {
        preSowing: {
          status: 'caution',
          summary: 'तेज धूप में खेत की जुताई न करें; सुबह या शाम को काम करें।',
        },
        irrigation: {
          status: 'recommended',
          summary: 'दोपहर में पानी न दें। केवल सुबह या शाम को ड्रिप से सिंचाई करें।',
        },
        spraying: {
          status: 'avoid',
          summary: 'तेज हवा में छिड़काव न करें; दवा उड़ जाती है और गर्मी से पत्ते झुलसते हैं।',
        },
        marketStorage: {
          status: 'recommended',
          summary: 'फसल सुखाने का अच्छा समय है। मंडी सुबह ठंडे समय में ले जाएं।',
        },
      },
      dry_spell: {
        preSowing: {
          status: stage === 'pre_sowing' ? 'avoid' : 'caution',
          summary: 'जमीन सूखी हो तो बुवाई रोकें। नमी बचाने के लिए मिट्टी पर सूखा भूसा डालें।',
        },
        irrigation: {
          status: 'recommended',
          summary:
            stage === 'flowering'
              ? 'फूल व फली बनते समय नमी जरूरी है; ड्रिप से थोड़ा-थोड़ा पानी दें।'
              : 'हाथ से मिट्टी की नमी देखें और जरूरत होने पर ही पानी दें।',
        },
        spraying: {
          status: 'caution',
          summary: 'दोपहर में दवा न छिड़कें। बहुत जरूरी हो तो सुबह जल्दी छिड़काव करें।',
        },
        marketStorage: {
          status: 'recommended',
          summary: 'सूखा मौसम फसल कटाई और मंडी ले जाने के लिए सुरक्षित है।',
        },
      },
      clear_calm: {
        preSowing: {
          status: 'recommended',
          summary: 'मौसम साफ है। खेत तैयारी और बुवाई के लिए आज का दिन बहुत बढ़िया है।',
        },
        irrigation: {
          status: 'recommended',
          summary: 'ड्रिप या फव्वारे से जरूरत के अनुसार पानी दें।',
        },
        spraying: {
          status: 'recommended',
          summary: 'हवा शांत है। सुबह 6 से 10 बजे के बीच छिड़काव करना सबसे अच्छा है।',
        },
        marketStorage: {
          status: 'recommended',
          summary: 'फसल काटने, रखने और मंडी में सही भाव देखकर बेचने का बढ़िया समय है।',
        },
      },
    };
    return byScenario[scenario];
  }

  // Simple everyday English
  const byScenario: Record<WeatherScenarioKey, WeatherPlanOutput> = {
    heavy_rain: {
      preSowing: {
        status: 'avoid',
        summary:
          stage === 'pre_sowing'
            ? 'Do not sow seeds today—heavy rain can wash seeds away.'
            : 'Keep water drain lines open along your field border.',
      },
      irrigation: {
        status: 'avoid',
        summary: 'Turn off your water pump! Rain is coming—save water and electricity.',
      },
      spraying: {
        status: 'avoid',
        summary: 'Do not spray medicine today. Rain will wash it off and waste your money.',
      },
      marketStorage: {
        status: stage === 'harvest' ? 'caution' : 'recommended',
        summary: 'Cover harvested crops with a waterproof sheet and keep bags dry.',
      },
    },
    high_wind_heat: {
      preSowing: {
        status: 'caution',
        summary: 'Avoid working in hot afternoon sun. Work early morning or evening.',
      },
      irrigation: {
        status: 'recommended',
        summary: 'Water only in early morning or evening so sun does not dry it up.',
      },
      spraying: {
        status: 'avoid',
        summary: 'Do not spray in strong wind—spray blows away and hot sun burns leaves.',
      },
      marketStorage: {
        status: 'recommended',
        summary: 'Good sunny weather to dry grain. Take crops to market in the cool morning.',
      },
    },
    dry_spell: {
      preSowing: {
        status: stage === 'pre_sowing' ? 'avoid' : 'caution',
        summary: 'Do not sow in completely dry soil. Cover soil with dry straw to hold moisture.',
      },
      irrigation: {
        status: 'recommended',
        summary:
          stage === 'flowering'
            ? 'Flowers and pods need water now. Give light drip watering to protect yield.'
            : 'Check soil wetness with your hand and water lightly only when needed.',
      },
      spraying: {
        status: 'caution',
        summary: 'Avoid spraying in midday heat. Only spray early in the morning if needed.',
      },
      marketStorage: {
        status: 'recommended',
        summary: 'Dry weather is safe for harvesting and taking clean crops to the mandi.',
      },
    },
    clear_calm: {
      preSowing: {
        status: 'recommended',
        summary: 'Clear sky! Very good day for preparing land and sowing seeds.',
      },
      irrigation: {
        status: 'recommended',
        summary: 'Give normal scheduled drip or sprinkler water.',
      },
      spraying: {
        status: 'recommended',
        summary: 'Calm wind and clear sky—best time to spray is 6 AM to 10 AM.',
      },
      marketStorage: {
        status: 'recommended',
        summary: 'Great weather to harvest, store safely, and check mandi prices before selling.',
      },
    },
  };

  return byScenario[scenario];
}
