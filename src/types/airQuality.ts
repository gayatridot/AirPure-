// Strict TypeScript definitions for Air Quality data & calculations

export type AqiStandard = 'NAQI' | 'US_EPA' | 'EUROPEAN';

export type AqiCategory = 
  | 'Good'
  | 'Satisfactory'
  | 'Moderate'
  | 'Poor'
  | 'Very Poor'
  | 'Severe'
  | 'Hazardous';

export interface PollutantDetail {
  code: 'pm2_5' | 'pm10' | 'no2' | 'so2' | 'co' | 'o3';
  name: string;
  fullName: string;
  value: number;
  unit: string;
  subIndex: number;
  category: AqiCategory;
  standardBenchmark: number; // e.g., CPCB 24h safe limit
  whoBenchmark: number;      // WHO 2021 air quality guideline
  description: string;
  healthImpact: string;
  primarySource: string;
}

export interface HourlyDataPoint {
  time: string;           // ISO or formatted "14:00"
  timestamp: number;
  aqi: number;
  pm2_5: number;
  pm10: number;
  no2: number;
  category: AqiCategory;
}

export interface WeatherContext {
  temperature: number;    // °C
  humidity: number;       // %
  windSpeed: number;      // km/h
  windDirection: number;  // degrees
  pressure: number;       // hPa
  condition: string;
}

export interface CityLocation {
  id: string;
  name: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  cpcbStation: string;
  populationTier: string;
  typicalAqiRange: [number, number];
}

export interface AirQualityData {
  city: CityLocation;
  aqi: number;
  category: AqiCategory;
  standard: AqiStandard;
  dominantPollutant: 'pm2_5' | 'pm10' | 'no2' | 'co';
  pollutants: Record<string, PollutantDetail>;
  weather: WeatherContext;
  hourlyForecast: HourlyDataPoint[];
  lastUpdated: string;
  dataSource: string;
  isSimulatedFallback: boolean;
}

export interface NextBestActionRecommendation {
  headline: string;
  primaryAdvice: string;
  rationale: string;
  influencingPollutant: string;
  influencingMetricValue: string;
  optimalTimeWindow: string;
  maskRecommended: boolean;
  maskType?: string;
  airPurifierRecommended: boolean;
  outdoorVulnerabilityLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
}
