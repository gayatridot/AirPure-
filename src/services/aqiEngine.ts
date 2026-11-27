import { AqiCategory, AqiStandard, NextBestActionRecommendation, PollutantDetail } from '../types/airQuality';

interface Breakpoint {
  bLo: number;
  bHi: number;
  iLo: number;
  iHi: number;
}

// CPCB National Air Quality Index (NAQI) Breakpoints (24-hr avg in µg/m³, except CO in mg/m³)
const NAQI_BREAKPOINTS: Record<string, Breakpoint[]> = {
  pm2_5: [
    { bLo: 0, bHi: 30, iLo: 0, iHi: 50 },
    { bLo: 31, bHi: 60, iLo: 51, iHi: 100 },
    { bLo: 61, bHi: 90, iLo: 101, iHi: 200 },
    { bLo: 91, bHi: 120, iLo: 201, iHi: 300 },
    { bLo: 121, bHi: 250, iLo: 301, iHi: 400 },
    { bLo: 251, bHi: 500, iLo: 401, iHi: 500 },
  ],
  pm10: [
    { bLo: 0, bHi: 50, iLo: 0, iHi: 50 },
    { bLo: 51, bHi: 100, iLo: 51, iHi: 100 },
    { bLo: 101, bHi: 250, iLo: 101, iHi: 200 },
    { bLo: 251, bHi: 350, iLo: 201, iHi: 300 },
    { bLo: 351, bHi: 430, iLo: 301, iHi: 400 },
    { bLo: 431, bHi: 600, iLo: 401, iHi: 500 },
  ],
  no2: [
    { bLo: 0, bHi: 40, iLo: 0, iHi: 50 },
    { bLo: 41, bHi: 80, iLo: 51, iHi: 100 },
    { bLo: 81, bHi: 180, iLo: 101, iHi: 200 },
    { bLo: 181, bHi: 280, iLo: 201, iHi: 300 },
    { bLo: 281, bHi: 400, iLo: 301, iHi: 400 },
    { bLo: 401, bHi: 600, iLo: 401, iHi: 500 },
  ],
  so2: [
    { bLo: 0, bHi: 40, iLo: 0, iHi: 50 },
    { bLo: 41, bHi: 80, iLo: 51, iHi: 100 },
    { bLo: 81, bHi: 380, iLo: 101, iHi: 200 },
    { bLo: 381, bHi: 800, iLo: 201, iHi: 300 },
    { bLo: 801, bHi: 1600, iLo: 301, iHi: 400 },
    { bLo: 1601, bHi: 2400, iLo: 401, iHi: 500 },
  ],
  co: [
    { bLo: 0, bHi: 1.0, iLo: 0, iHi: 50 },
    { bLo: 1.1, bHi: 2.0, iLo: 51, iHi: 100 },
    { bLo: 2.1, bHi: 10.0, iLo: 101, iHi: 200 },
    { bLo: 10.1, bHi: 17.0, iLo: 201, iHi: 300 },
    { bLo: 17.1, bHi: 34.0, iLo: 301, iHi: 400 },
    { bLo: 34.1, bHi: 50.0, iLo: 401, iHi: 500 },
  ],
  o3: [
    { bLo: 0, bHi: 50, iLo: 0, iHi: 50 },
    { bLo: 51, bHi: 100, iLo: 51, iHi: 100 },
    { bLo: 101, bHi: 168, iLo: 101, iHi: 200 },
    { bLo: 169, bHi: 208, iLo: 201, iHi: 300 },
    { bLo: 209, bHi: 748, iLo: 301, iHi: 400 },
    { bLo: 749, bHi: 1000, iLo: 401, iHi: 500 },
  ]
};

// US EPA AQI Breakpoints for PM2.5 (µg/m³)
const US_EPA_PM25_BREAKPOINTS: Breakpoint[] = [
  { bLo: 0.0, bHi: 12.0, iLo: 0, iHi: 50 },
  { bLo: 12.1, bHi: 35.4, iLo: 51, iHi: 100 },
  { bLo: 35.5, bHi: 55.4, iLo: 101, iHi: 150 },
  { bLo: 55.5, bHi: 150.4, iLo: 151, iHi: 200 },
  { bLo: 150.5, bHi: 250.4, iLo: 201, iHi: 300 },
  { bLo: 250.5, bHi: 500.4, iLo: 301, iHi: 500 },
];

export function calculateSubIndex(concentration: number, pollutantKey: string): number {
  const table = NAQI_BREAKPOINTS[pollutantKey];
  if (!table) return Math.min(500, Math.round(concentration));

  for (const bp of table) {
    if (concentration >= bp.bLo && concentration <= bp.bHi) {
      const sub = ((bp.iHi - bp.iLo) / (bp.bHi - bp.bLo)) * (concentration - bp.bLo) + bp.iLo;
      return Math.round(sub);
    }
  }

  // If higher than highest bracket
  if (concentration > table[table.length - 1].bHi) {
    return 500;
  }
  return 0;
}

export function calculateUsEpaAqi(pm25: number): number {
  for (const bp of US_EPA_PM25_BREAKPOINTS) {
    if (pm25 >= bp.bLo && pm25 <= bp.bHi) {
      const aqi = ((bp.iHi - bp.iLo) / (bp.bHi - bp.bLo)) * (pm25 - bp.bLo) + bp.iLo;
      return Math.round(aqi);
    }
  }
  return pm25 > 500 ? 500 : Math.round(pm25);
}

export function getAqiCategory(aqi: number, standard: AqiStandard = 'NAQI'): AqiCategory {
  if (standard === 'US_EPA') {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Satisfactory'; // Moderate in US
    if (aqi <= 150) return 'Moderate';     // Unhealthy for Sensitive
    if (aqi <= 200) return 'Poor';         // Unhealthy
    if (aqi <= 300) return 'Very Poor';    // Very Unhealthy
    return 'Severe';                       // Hazardous
  }

  // CPCB NAQI Categories
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

export function getCategoryBadgeClasses(category: AqiCategory): {
  bg: string;
  text: string;
  border: string;
  accent: string;
  indicator: string;
} {
  switch (category) {
    case 'Good':
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-800',
        border: 'border-emerald-200',
        accent: 'bg-emerald-500',
        indicator: '#10B981',
      };
    case 'Satisfactory':
      return {
        bg: 'bg-mint-soft',
        text: 'text-forest-deep',
        border: 'border-mint-border',
        accent: 'bg-mint-accent',
        indicator: '#36C9A0',
      };
    case 'Moderate':
      return {
        bg: 'bg-amber-soft',
        text: 'text-amber-900',
        border: 'border-amber-200',
        accent: 'bg-amber-warm',
        indicator: '#F2B45B',
      };
    case 'Poor':
      return {
        bg: 'bg-orange-50',
        text: 'text-orange-900',
        border: 'border-orange-200',
        accent: 'bg-orange-500',
        indicator: '#F97316',
      };
    case 'Very Poor':
      return {
        bg: 'bg-coral-light',
        text: 'text-coral-soft font-semibold',
        border: 'border-coral-soft/30',
        accent: 'bg-coral-soft',
        indicator: '#E56B65',
      };
    case 'Severe':
    case 'Hazardous':
    default:
      return {
        bg: 'bg-red-100',
        text: 'text-red-950 font-bold',
        border: 'border-red-400',
        accent: 'bg-red-700',
        indicator: '#B91C1C',
      };
  }
}

/**
 * Deterministic Decision Engine for "Your Next Best Action"
 * Formulates specific advice based on real AQI, dominant pollutant, and exposure rules
 */
export function determineNextBestAction(
  aqi: number,
  dominantPollutant: 'pm2_5' | 'pm10' | 'no2' | 'co',
  pollutants: Record<string, PollutantDetail>,
  weatherHumidity: number
): NextBestActionRecommendation {
  const pm25Value = pollutants.pm2_5?.value ?? 0;

  if (aqi <= 50) {
    return {
      headline: 'Optimal Natural Ventilation & Outdoor Exercise Window',
      primaryAdvice: 'Air quality is within WHO and CPCB clean standards. Open cross-ventilation windows fully and schedule outdoor athletics or walks.',
      rationale: 'Low particulate levels with minimal combustion byproducts facilitate natural lung clearance.',
      influencingPollutant: 'PM2.5',
      influencingMetricValue: `${pm25Value.toFixed(1)} µg/m³ (WHO safe zone)`,
      optimalTimeWindow: 'Open window ventilation recommended all day until dusk',
      maskRecommended: false,
      airPurifierRecommended: false,
      outdoorVulnerabilityLevel: 'Low'
    };
  }

  if (aqi <= 100) {
    return {
      headline: 'Favorable Outdoor Conditions with Midday Ventilation',
      primaryAdvice: 'Safe for most individuals. Sensitive groups (asthma, children) should monitor exertion during early morning humidity peaks.',
      rationale: 'Minor elevated dust concentrations present, but safe for regular transit and indoor activities.',
      influencingPollutant: dominantPollutant === 'pm2_5' ? 'Fine Particulates (PM2.5)' : 'Inhalable Dust (PM10)',
      influencingMetricValue: `${pollutants[dominantPollutant]?.value.toFixed(1)} ${pollutants[dominantPollutant]?.unit}`,
      optimalTimeWindow: 'Best outdoor and ventilation hours: 11:00 AM – 4:30 PM',
      maskRecommended: false,
      airPurifierRecommended: false,
      outdoorVulnerabilityLevel: 'Low'
    };
  }

  if (aqi <= 200) {
    const isHumidityHigh = weatherHumidity > 70;
    return {
      headline: 'Restrict High-Intensity Outdoor Cardio; Seal Early Morning Air',
      primaryAdvice: 'Move rigorous cardio indoors. Keep windows closed during early morning temperature inversions. Ensure kitchen exhaust runs during cooking.',
      rationale: isHumidityHigh
        ? 'High humidity combined with moderate PM2.5 causes moisture-laden aerosols that penetrate deep into bronchial branches.'
        : 'Particulate sub-index is actively elevated; sustained deep breathing outdoors causes throat irritation.',
      influencingPollutant: 'PM2.5',
      influencingMetricValue: `${pm25Value.toFixed(1)} µg/m³ (2.4x CPCB safe limit)`,
      optimalTimeWindow: 'Limit prolonged outdoor workouts; vent rooms strictly between 1:00 PM – 3:30 PM',
      maskRecommended: true,
      maskType: 'N95 / FFP2 for 2-wheeler commutes or pedestrians',
      airPurifierRecommended: true,
      outdoorVulnerabilityLevel: 'Moderate'
    };
  }

  if (aqi <= 300) {
    return {
      headline: 'Activate HEPA Air Filtration; Mandate N95 on Commutes',
      primaryAdvice: 'Close all exterior doors and windows. Run HEPA filtration in primary living areas. Anyone traveling on two-wheelers or foot must wear an airtight N95/FFP2 respirator.',
      rationale: 'Prolonged exposure at this level causes acute airway inflammation, wheezing in children, and cardiac fatigue in vulnerable populations.',
      influencingPollutant: dominantPollutant === 'no2' ? 'Nitrogen Dioxide (Traffic)' : 'Fine Particulates (PM2.5)',
      influencingMetricValue: `${pm25Value.toFixed(1)} µg/m³ PM2.5 (Severe burden)`,
      optimalTimeWindow: 'Avoid all outdoor running and sports. Stay in sealed indoor microenvironments.',
      maskRecommended: true,
      maskType: 'Well-fitted N95 / KN95 / FFP2 without exhalation valve',
      airPurifierRecommended: true,
      outdoorVulnerabilityLevel: 'High'
    };
  }

  // Severe (AQI > 300)
  return {
    headline: 'Hazardous Exposure Alert: Create an Airtight Clean-Air Room',
    primaryAdvice: 'Eliminate all non-essential outdoor exposure. Designate one sealed room with a continuous HEPA purifier or Corsi-Rosenthal box. Wet-mop floors and seal external door drafts.',
    rationale: `Extreme PM2.5 (${pm25Value.toFixed(1)} µg/m³) and toxic precursors will breach normal nasal filters, precipitating systemic inflammation and acute respiratory distress.`,
    influencingPollutant: 'PM2.5 & NO2 Combustion Precursors',
    influencingMetricValue: `${pm25Value.toFixed(1)} µg/m³ (4.8x Safe Threshold)`,
    optimalTimeWindow: 'Zero outdoor exertion recommended. Keep homes sealed 24/7.',
    maskRecommended: true,
    maskType: 'Airtight N95 / FFP3 respirator with head-straps',
    airPurifierRecommended: true,
    outdoorVulnerabilityLevel: 'Critical'
  };
}
