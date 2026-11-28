import { describe, it, expect } from 'vitest';
import { calculateSubIndex, calculateUsEpaAqi, getAqiCategory, getCategoryBadgeClasses, determineNextBestAction } from '../services/aqiEngine';
import { PollutantDetail } from '../types/airQuality';

describe('aqiEngine - CPCB NAQI & EPA calculations', () => {
  it('correctly calculates PM2.5 sub-index according to CPCB NAQI formula', () => {
    // 0 to 30 => 0 to 50
    expect(calculateSubIndex(15, 'pm2_5')).toBe(25);
    // 31 to 60 => 51 to 100
    expect(calculateSubIndex(60, 'pm2_5')).toBe(100);
    // 61 to 90 => 101 to 200
    expect(calculateSubIndex(90, 'pm2_5')).toBe(200);
    // 121 to 250 => 301 to 400
    expect(calculateSubIndex(150, 'pm2_5')).toBeGreaterThan(300);
  });

  it('correctly calculates sub-indices for PM10, NO2, SO2, CO and O3', () => {
    // PM10 (0-50 -> 0-50; 51-100 -> 51-100)
    expect(calculateSubIndex(50, 'pm10')).toBe(50);
    expect(calculateSubIndex(100, 'pm10')).toBe(100);

    // NO2 (0-40 -> 0-50)
    expect(calculateSubIndex(40, 'no2')).toBe(50);

    // SO2 (0-40 -> 0-50)
    expect(calculateSubIndex(40, 'so2')).toBe(50);

    // CO in mg/m3 (0-1.0 -> 0-50)
    expect(calculateSubIndex(1.0, 'co')).toBe(50);

    // O3 (0-50 -> 0-50)
    expect(calculateSubIndex(50, 'o3')).toBe(50);

    // Edge cases: 0 or negative concentration
    expect(calculateSubIndex(0, 'pm2_5')).toBe(0);
    expect(calculateSubIndex(-5, 'pm2_5')).toBe(0);
  });

  it('correctly calculates US EPA AQI for PM2.5', () => {
    expect(calculateUsEpaAqi(10)).toBeLessThanOrEqual(50);
    expect(calculateUsEpaAqi(35)).toBeGreaterThan(50);
    expect(calculateUsEpaAqi(160)).toBeGreaterThan(200);
  });

  it('assigns correct categorical labels to AQI brackets', () => {
    expect(getAqiCategory(40)).toBe('Good');
    expect(getAqiCategory(50)).toBe('Good');
    expect(getAqiCategory(51)).toBe('Satisfactory');
    expect(getAqiCategory(100)).toBe('Satisfactory');
    expect(getAqiCategory(101)).toBe('Moderate');
    expect(getAqiCategory(200)).toBe('Moderate');
    expect(getAqiCategory(201)).toBe('Poor');
    expect(getAqiCategory(300)).toBe('Poor');
    expect(getAqiCategory(301)).toBe('Very Poor');
    expect(getAqiCategory(400)).toBe('Very Poor');
    expect(getAqiCategory(401)).toBe('Severe');
    expect(getAqiCategory(500)).toBe('Severe');
  });

  it('provides matching badge styling classes across all AQI categories', () => {
    const categories = ['Good', 'Satisfactory', 'Moderate', 'Poor', 'Very Poor', 'Severe'] as const;
    categories.forEach(cat => {
      const classes = getCategoryBadgeClasses(cat);
      expect(classes.bg).toBeDefined();
      expect(classes.text).toBeDefined();
      expect(classes.border).toBeDefined();
      expect(classes.accent).toBeDefined();
      expect(classes.indicator).toBeDefined();
    });
  });

  it('generates high-vulnerability recommendations when AQI is severe', () => {
    const mockPollutants: Record<string, PollutantDetail> = {
      pm2_5: {
        code: 'pm2_5',
        name: 'PM2.5',
        fullName: 'Fine Particulates',
        value: 180,
        unit: 'µg/m³',
        subIndex: 350,
        category: 'Very Poor',
        standardBenchmark: 60,
        whoBenchmark: 15,
        description: '',
        healthImpact: '',
        primarySource: ''
      }
    };

    const action = determineNextBestAction(350, 'pm2_5', mockPollutants, 65);
    expect(action.outdoorVulnerabilityLevel).toBe('Critical');
    expect(action.maskRecommended).toBe(true);
    expect(action.airPurifierRecommended).toBe(true);
  });
});
