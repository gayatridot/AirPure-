import { describe, it, expect } from 'vitest';
import { calculateSubIndex, calculateUsEpaAqi, getAqiCategory, determineNextBestAction } from '../services/aqiEngine';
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

  it('correctly calculates US EPA AQI for PM2.5', () => {
    expect(calculateUsEpaAqi(10)).toBeLessThanOrEqual(50);
    expect(calculateUsEpaAqi(35)).toBeGreaterThan(50);
    expect(calculateUsEpaAqi(160)).toBeGreaterThan(200);
  });

  it('assigns correct categorical labels to AQI brackets', () => {
    expect(getAqiCategory(40)).toBe('Good');
    expect(getAqiCategory(80)).toBe('Satisfactory');
    expect(getAqiCategory(160)).toBe('Moderate');
    expect(getAqiCategory(250)).toBe('Poor');
    expect(getAqiCategory(350)).toBe('Very Poor');
    expect(getAqiCategory(450)).toBe('Severe');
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
