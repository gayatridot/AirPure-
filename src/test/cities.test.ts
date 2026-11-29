import { describe, it, expect } from 'vitest';
import { SUPPORTED_CITIES, PRESET_CITIES, DEFAULT_CITY } from '../data/cities';
import { buildFallbackAirQuality } from '../services/airQualityApi';

describe('cities and baseline data verification', () => {
  it('supports 8 prominent Indian cities with valid geographic coordinates', () => {
    expect(SUPPORTED_CITIES).toHaveLength(8);
    SUPPORTED_CITIES.forEach(city => {
      expect(city.id).toBeDefined();
      expect(city.name).toBeDefined();
      expect(city.state).toBeDefined();
      expect(city.latitude).toBeGreaterThan(5);
      expect(city.latitude).toBeLessThan(40);
      expect(city.longitude).toBeGreaterThan(65);
      expect(city.longitude).toBeLessThan(100);
      expect(city.cpcbStation).toBeDefined();
    });
  });

  it('exports 4 preset quick-pick cities with Delhi as default', () => {
    expect(PRESET_CITIES).toHaveLength(4);
    expect(DEFAULT_CITY.id).toBe('delhi');
    expect(PRESET_CITIES.map(c => c.id)).toEqual(['delhi', 'mumbai', 'nashik', 'bengaluru']);
  });

  it('builds comprehensive calibrated fallback profiles for all 8 cities', () => {
    SUPPORTED_CITIES.forEach(city => {
      const fallback = buildFallbackAirQuality(city);
      expect(fallback.city.id).toBe(city.id);
      expect(fallback.aqi).toBeGreaterThan(0);
      expect(fallback.pollutants.pm2_5).toBeDefined();
      expect(fallback.pollutants.pm10).toBeDefined();
      expect(fallback.pollutants.no2).toBeDefined();
      expect(fallback.pollutants.co).toBeDefined();
      expect(fallback.isSimulatedFallback).toBe(true);
      expect(fallback.dataSource).toContain('Illustrative Urban Baseline');
      expect(fallback.dataSource).not.toContain('Station Synced');
      expect(fallback.hourlyForecast).toHaveLength(24);
    });
  });
});
