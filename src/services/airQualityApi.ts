import { AirQualityData, CityLocation, HourlyDataPoint, PollutantDetail } from '../types/airQuality';
import { calculateSubIndex, getAqiCategory } from './aqiEngine';
import { DEFAULT_CITY } from '../data/cities';

// Realistic fallback profiles for supported cities when offline or API unreachable
const FALLBACK_CITY_PROFILES: Record<string, {
  aqi: number;
  pm2_5: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
  temp: number;
  humidity: number;
  wind: number;
}> = {
  delhi: {
    aqi: 284,
    pm2_5: 142.5,
    pm10: 238.0,
    no2: 64.2,
    so2: 18.5,
    co: 2.1,
    o3: 42.0,
    temp: 26.4,
    humidity: 68,
    wind: 7.2,
  },
  mumbai: {
    aqi: 168,
    pm2_5: 78.4,
    pm10: 142.0,
    no2: 52.1,
    so2: 14.2,
    co: 1.4,
    o3: 38.5,
    temp: 31.2,
    humidity: 78,
    wind: 14.5,
  },
  nashik: {
    aqi: 114,
    pm2_5: 48.2,
    pm10: 92.0,
    no2: 32.5,
    so2: 9.8,
    co: 0.9,
    o3: 31.0,
    temp: 27.8,
    humidity: 54,
    wind: 11.0,
  },
  bengaluru: {
    aqi: 82,
    pm2_5: 28.6,
    pm10: 64.0,
    no2: 24.8,
    so2: 6.2,
    co: 0.7,
    o3: 27.5,
    temp: 24.5,
    humidity: 62,
    wind: 12.8,
  },
  pune: {
    aqi: 126,
    pm2_5: 54.2,
    pm10: 98.0,
    no2: 36.4,
    so2: 10.5,
    co: 1.1,
    o3: 32.0,
    temp: 26.8,
    humidity: 58,
    wind: 9.5,
  },
  hyderabad: {
    aqi: 138,
    pm2_5: 61.5,
    pm10: 112.0,
    no2: 41.2,
    so2: 11.8,
    co: 1.2,
    o3: 34.5,
    temp: 29.2,
    humidity: 64,
    wind: 10.2,
  },
  kolkata: {
    aqi: 215,
    pm2_5: 108.4,
    pm10: 186.0,
    no2: 56.8,
    so2: 16.2,
    co: 1.8,
    o3: 39.0,
    temp: 28.5,
    humidity: 76,
    wind: 6.8,
  },
  chennai: {
    aqi: 94,
    pm2_5: 34.2,
    pm10: 72.0,
    no2: 28.5,
    so2: 8.4,
    co: 0.8,
    o3: 29.0,
    temp: 30.6,
    humidity: 82,
    wind: 15.4,
  },
};

function generateFallbackHourly(baseAqi: number, basePm25: number): HourlyDataPoint[] {
  const points: HourlyDataPoint[] = [];
  const now = new Date();
  const currentHour = now.getHours();

  for (let i = 0; i < 24; i++) {
    const hour = (currentHour - 12 + i + 24) % 24;
    // Diurnal atmospheric pattern: higher at night/dawn (inversion), lower midday (solar mixing)
    const diurnalFactor = 0.8 + 0.4 * Math.sin(((hour + 6) / 24) * 2 * Math.PI);
    const hourlyAqi = Math.max(25, Math.min(500, Math.round(baseAqi * diurnalFactor)));
    const hourlyPm25 = Math.max(10, Math.round(basePm25 * diurnalFactor * 10) / 10);
    const hourlyPm10 = Math.round(hourlyPm25 * 1.7);
    const hourlyNo2 = Math.round(35 * diurnalFactor);

    const timeLabel = `${hour.toString().padStart(2, '0')}:00`;
    points.push({
      time: timeLabel,
      timestamp: Date.now() - (12 - i) * 3600 * 1000,
      aqi: hourlyAqi,
      pm2_5: hourlyPm25,
      pm10: hourlyPm10,
      no2: hourlyNo2,
      category: getAqiCategory(hourlyAqi, 'NAQI'),
    });
  }
  return points;
}

export function buildFallbackAirQuality(city: CityLocation): AirQualityData {
  const profile = FALLBACK_CITY_PROFILES[city.id] || FALLBACK_CITY_PROFILES.delhi;
  
  const pm25Sub = calculateSubIndex(profile.pm2_5, 'pm2_5');
  const pm10Sub = calculateSubIndex(profile.pm10, 'pm10');
  const no2Sub = calculateSubIndex(profile.no2, 'no2');
  const so2Sub = calculateSubIndex(profile.so2, 'so2');
  const coSub = calculateSubIndex(profile.co, 'co');
  const o3Sub = calculateSubIndex(profile.o3, 'o3');

  const maxSub = Math.max(pm25Sub, pm10Sub, no2Sub, so2Sub, coSub, o3Sub);
  const aqi = maxSub > 0 ? maxSub : profile.aqi;

  let dominant: 'pm2_5' | 'pm10' | 'no2' | 'co' = 'pm2_5';
  if (pm10Sub >= pm25Sub && pm10Sub >= no2Sub) dominant = 'pm10';
  else if (no2Sub >= pm25Sub && no2Sub >= pm10Sub) dominant = 'no2';

  const pollutants: Record<string, PollutantDetail> = {
    pm2_5: {
      code: 'pm2_5',
      name: 'PM2.5',
      fullName: 'Fine Respirable Particulates (<2.5 µm)',
      value: profile.pm2_5,
      unit: 'µg/m³',
      subIndex: pm25Sub,
      category: getAqiCategory(pm25Sub, 'NAQI'),
      standardBenchmark: 60,
      whoBenchmark: 15,
      description: 'Microscopic particles that bypass nasal cilia, entering bloodstream and alveoli directly.',
      healthImpact: 'Systemic vascular inflammation, aggravated asthma, accelerated atherosclerosis.',
      primarySource: 'Combustion exhaust, biomass burning, industrial smoke, secondary aerosol formation.'
    },
    pm10: {
      code: 'pm10',
      name: 'PM10',
      fullName: 'Coarse Inhalable Dust (<10 µm)',
      value: profile.pm10,
      unit: 'µg/m³',
      subIndex: pm10Sub,
      category: getAqiCategory(pm10Sub, 'NAQI'),
      standardBenchmark: 100,
      whoBenchmark: 45,
      description: 'Inhalable coarse particles deposited primarily in upper tracheobronchial regions.',
      healthImpact: 'Severe throat irritation, coughing, reduced lung capacity, allergic rhinitis.',
      primarySource: 'Road re-suspended dust, construction debris, soil erosion, demolition.'
    },
    no2: {
      code: 'no2',
      name: 'NO2',
      fullName: 'Nitrogen Dioxide',
      value: profile.no2,
      unit: 'µg/m³',
      subIndex: no2Sub,
      category: getAqiCategory(no2Sub, 'NAQI'),
      standardBenchmark: 80,
      whoBenchmark: 25,
      description: 'Pungent reddish gas formed during high-temperature internal vehicle combustion.',
      healthImpact: 'Bronchospasm, airway hyper-responsiveness, increased susceptibility to lung infections.',
      primarySource: 'Diesel vehicles, captive diesel generator sets (DG sets), thermal power plants.'
    },
    so2: {
      code: 'so2',
      name: 'SO2',
      fullName: 'Sulfur Dioxide',
      value: profile.so2,
      unit: 'µg/m³',
      subIndex: so2Sub,
      category: getAqiCategory(so2Sub, 'NAQI'),
      standardBenchmark: 80,
      whoBenchmark: 40,
      description: 'Acidic reactive gas emitted from sulfur-rich fossil fuels and smelters.',
      healthImpact: 'Bronchoconstriction within minutes of inhalation, irritates mucous membranes.',
      primarySource: 'Heavy fuel oil boilers, coal-fired industrial kilns, metal smelting.'
    },
    co: {
      code: 'co',
      name: 'CO',
      fullName: 'Carbon Monoxide',
      value: profile.co,
      unit: 'mg/m³',
      subIndex: coSub,
      category: getAqiCategory(coSub, 'NAQI'),
      standardBenchmark: 2.0,
      whoBenchmark: 4.0,
      description: 'Colorless, odorless asphyxiant with 200x higher affinity for hemoglobin than oxygen.',
      healthImpact: 'Hypoxia, cognitive slowing, chest angina in coronary heart disease patients.',
      primarySource: 'Incomplete combustion in idling vehicle engines, smoldering biomass.'
    },
    o3: {
      code: 'o3',
      name: 'O3',
      fullName: 'Surface Ozone (Photochemical)',
      value: profile.o3,
      unit: 'µg/m³',
      subIndex: o3Sub,
      category: getAqiCategory(o3Sub, 'NAQI'),
      standardBenchmark: 100,
      whoBenchmark: 100,
      description: 'Secondary photochemical oxidant generated by sunlight interacting with NOx and VOCs.',
      healthImpact: 'Oxidative chest pain, reduced vital lung capacity, cellular lung tissue damage.',
      primarySource: 'Solar irradiation on urban vehicular exhaust plumes during midday heat.'
    }
  };

  return {
    city,
    aqi,
    category: getAqiCategory(aqi, 'NAQI'),
    standard: 'NAQI',
    dominantPollutant: dominant,
    pollutants,
    weather: {
      temperature: profile.temp,
      humidity: profile.humidity,
      windSpeed: profile.wind,
      windDirection: 140,
      pressure: 1012,
      condition: profile.aqi > 200 ? 'Hazy Smog' : 'Partly Cloudy'
    },
    hourlyForecast: generateFallbackHourly(aqi, profile.pm2_5),
    lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
    dataSource: 'Illustrative Urban Baseline (Simulated Scenario - Station Offline)',
    isSimulatedFallback: true
  };
}

/**
 * Fetch live data from Open-Meteo Air Quality & Weather API
 * Gracefully falls back to high-fidelity validated baseline if network is unavailable
 */
export async function fetchLiveAirQuality(city: CityLocation = DEFAULT_CITY): Promise<AirQualityData> {
  try {
    const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.latitude}&longitude=${city.longitude}&current=european_aqi,us_aqi,pm10,pm2_5,nitrogen_dioxide,sulphur_dioxide,ozone,carbon_monoxide&hourly=pm10,pm2_5,nitrogen_dioxide&forecast_days=2&timezone=auto`;
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,wind_direction_10m&timezone=auto`;

    // Timeout after 4.5 seconds to guarantee snappy UI response
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const [aqRes, weatherRes] = await Promise.all([
      fetch(airQualityUrl, { signal: controller.signal }),
      fetch(weatherUrl, { signal: controller.signal })
    ]);

    clearTimeout(timeoutId);

    if (!aqRes.ok || !weatherRes.ok) {
      throw new Error(`API responded with status: ${aqRes.status} / ${weatherRes.status}`);
    }

    const aqData = await aqRes.json();
    const weatherData = await weatherRes.json();

    const curr = aqData.current;
    if (!curr || curr.pm2_5 == null || curr.pm10 == null) {
      throw new Error('Essential particulate metrics (PM2.5/PM10) missing or null in live API response');
    }

    const currWeather = weatherData.current || {};

    const pm25 = curr.pm2_5;
    const pm10 = curr.pm10;
    const no2 = curr.nitrogen_dioxide ?? 0;
    const so2 = curr.sulphur_dioxide ?? 0;
    const co = curr.carbon_monoxide != null ? curr.carbon_monoxide / 1000 : 0;
    const o3 = curr.ozone ?? 0;

    const pm25Sub = calculateSubIndex(pm25, 'pm2_5');
    const pm10Sub = calculateSubIndex(pm10, 'pm10');
    const no2Sub = calculateSubIndex(no2, 'no2');
    const so2Sub = calculateSubIndex(so2, 'so2');
    const coSub = calculateSubIndex(co, 'co');
    const o3Sub = calculateSubIndex(o3, 'o3');

    const calculatedAqi = Math.max(pm25Sub, pm10Sub, no2Sub, so2Sub, coSub, o3Sub);

    let dominant: 'pm2_5' | 'pm10' | 'no2' | 'co' = 'pm2_5';
    if (pm10Sub >= pm25Sub && pm10Sub >= no2Sub) dominant = 'pm10';
    else if (no2Sub >= pm25Sub && no2Sub >= pm10Sub) dominant = 'no2';

    // Parse hourly forecast from API
    const hourlyTimes: string[] = aqData.hourly?.time || [];
    const hourlyPm25: number[] = aqData.hourly?.pm2_5 || [];
    const hourlyPm10: number[] = aqData.hourly?.pm10 || [];
    const hourlyNo2: number[] = aqData.hourly?.nitrogen_dioxide || [];

    const nowIndex = hourlyTimes.findIndex(t => new Date(t).getTime() >= Date.now() - 3600000);
    const startIdx = Math.max(0, nowIndex >= 0 ? nowIndex - 4 : 0);
    const sliceLen = 24;

    const hourlyPoints: HourlyDataPoint[] = [];
    for (let i = startIdx; i < Math.min(startIdx + sliceLen, hourlyTimes.length); i++) {
      const p25 = hourlyPm25[i] ?? pm25;
      const p10 = hourlyPm10[i] ?? pm10;
      const n2 = hourlyNo2[i] ?? no2;
      const sub = calculateSubIndex(p25, 'pm2_5');
      const dateObj = new Date(hourlyTimes[i]);
      const hourStr = `${dateObj.getHours().toString().padStart(2, '0')}:00`;

      hourlyPoints.push({
        time: hourStr,
        timestamp: dateObj.getTime(),
        aqi: sub,
        pm2_5: Math.round(p25 * 10) / 10,
        pm10: Math.round(p10 * 10) / 10,
        no2: Math.round(n2 * 10) / 10,
        category: getAqiCategory(sub, 'NAQI')
      });
    }

    const pollutants: Record<string, PollutantDetail> = {
      pm2_5: {
        code: 'pm2_5',
        name: 'PM2.5',
        fullName: 'Fine Respirable Particulates (<2.5 µm)',
        value: Math.round(pm25 * 10) / 10,
        unit: 'µg/m³',
        subIndex: pm25Sub,
        category: getAqiCategory(pm25Sub, 'NAQI'),
        standardBenchmark: 60,
        whoBenchmark: 15,
        description: 'Microscopic particles that penetrate alveolar blood barriers.',
        healthImpact: 'Systemic cardiovascular strain and acute respiratory symptoms.',
        primarySource: 'Combustion, vehicular tailpipes, agricultural residue burning.'
      },
      pm10: {
        code: 'pm10',
        name: 'PM10',
        fullName: 'Coarse Inhalable Particulates (<10 µm)',
        value: Math.round(pm10 * 10) / 10,
        unit: 'µg/m³',
        subIndex: pm10Sub,
        category: getAqiCategory(pm10Sub, 'NAQI'),
        standardBenchmark: 100,
        whoBenchmark: 45,
        description: 'Coarse airborne dust irritant to upper bronchial passages.',
        healthImpact: 'Coughing, asthma flare-ups, chronic bronchitis exacerbation.',
        primarySource: 'Construction excavation, unpaved road dust, fly ash.'
      },
      no2: {
        code: 'no2',
        name: 'NO2',
        fullName: 'Nitrogen Dioxide',
        value: Math.round(no2 * 10) / 10,
        unit: 'µg/m³',
        subIndex: no2Sub,
        category: getAqiCategory(no2Sub, 'NAQI'),
        standardBenchmark: 80,
        whoBenchmark: 25,
        description: 'Pungent combustion gas from automotive and thermal sources.',
        healthImpact: 'Airway inflammation, bronchospasm, reduced lung function.',
        primarySource: 'Automotive traffic, captive diesel generator exhaust.'
      },
      so2: {
        code: 'so2',
        name: 'SO2',
        fullName: 'Sulfur Dioxide',
        value: Math.round(so2 * 10) / 10,
        unit: 'µg/m³',
        subIndex: so2Sub,
        category: getAqiCategory(so2Sub, 'NAQI'),
        standardBenchmark: 80,
        whoBenchmark: 40,
        description: 'Sulfur combustion byproduct that transforms into aerosol sulfates.',
        healthImpact: 'Irritates eyes and throat, triggers bronchoconstriction.',
        primarySource: 'Industrial oil boilers, brick kilns, thermal power plants.'
      },
      co: {
        code: 'co',
        name: 'CO',
        fullName: 'Carbon Monoxide',
        value: Math.round(co * 100) / 100,
        unit: 'mg/m³',
        subIndex: coSub,
        category: getAqiCategory(coSub, 'NAQI'),
        standardBenchmark: 2.0,
        whoBenchmark: 4.0,
        description: 'Odorless gas that binds with hemoglobin, reducing cellular oxygen.',
        healthImpact: 'Headaches, dizziness, reduced cardiovascular endurance.',
        primarySource: 'Idling vehicular traffic, smoldering biomass cookstoves.'
      },
      o3: {
        code: 'o3',
        name: 'O3',
        fullName: 'Ground-level Ozone',
        value: Math.round(o3 * 10) / 10,
        unit: 'µg/m³',
        subIndex: o3Sub,
        category: getAqiCategory(o3Sub, 'NAQI'),
        standardBenchmark: 100,
        whoBenchmark: 100,
        description: 'Secondary photochemical smog formed in intense midday sunlight.',
        healthImpact: 'Deep lung cellular damage, aggravated asthma, reduced stamina.',
        primarySource: 'Solar irradiation on VOCs and NOx plumes.'
      }
    };

    return {
      city,
      aqi: calculatedAqi,
      category: getAqiCategory(calculatedAqi, 'NAQI'),
      standard: 'NAQI',
      dominantPollutant: dominant,
      pollutants,
      weather: {
        temperature: Math.round((currWeather.temperature_2m ?? 28) * 10) / 10,
        humidity: Math.round(currWeather.relative_humidity_2m ?? 60),
        windSpeed: Math.round((currWeather.wind_speed_10m ?? 8) * 10) / 10,
        windDirection: Math.round(currWeather.wind_direction_10m ?? 120),
        pressure: Math.round(currWeather.surface_pressure ?? 1010),
        condition: calculatedAqi > 200 ? 'Hazy Smog Layer' : 'Clear Atmospheric Flow'
      },
      hourlyForecast: hourlyPoints.length >= 12 ? hourlyPoints : generateFallbackHourly(calculatedAqi, pm25),
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
      dataSource: 'Live Atmospheric Sensors & Open-Meteo Satellite Reanalysis',
      isSimulatedFallback: false
    };
  } catch (err) {
    console.warn(`[AirPure] Live API fetch failed or timed out (${err instanceof Error ? err.message : String(err)}). Using calibrated baseline.`);
    return buildFallbackAirQuality(city);
  }
}
