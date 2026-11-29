import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchLiveAirQuality, buildFallbackAirQuality } from '../services/airQualityApi';
import { DEFAULT_CITY } from '../data/cities';

describe('airQualityApi - Live Atmospheric Telemetry & Resilient Fallback', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('gracefully returns simulated calibrated baseline when network fetch rejects', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network connection timeout'));

    const result = await fetchLiveAirQuality(DEFAULT_CITY);

    expect(result).toBeDefined();
    expect(result.city.id).toBe(DEFAULT_CITY.id);
    expect(result.isSimulatedFallback).toBe(true);
    expect(result.aqi).toBeGreaterThan(0);
    expect(result.hourlyForecast.length).toBe(24);
  });

  it('gracefully returns simulated baseline when API returns HTTP 500 status', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Internal Server Error' }),
    });

    const result = await fetchLiveAirQuality(DEFAULT_CITY);

    expect(result).toBeDefined();
    expect(result.isSimulatedFallback).toBe(true);
    expect(result.dataSource).toContain('Illustrative Urban Baseline');
    expect(result.dataSource).not.toContain('Station Synced');
  });

  it('triggers fallback when API returns payload with missing PM2.5 or PM10', async () => {
    const invalidAqResponse = {
      current: {
        // missing pm2_5 and pm10
        nitrogen_dioxide: 25,
      },
      hourly: { time: [] },
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => invalidAqResponse,
    });

    const result = await fetchLiveAirQuality(DEFAULT_CITY);

    expect(result).toBeDefined();
    expect(result.isSimulatedFallback).toBe(true);
  });

  it('parses live Open-Meteo payload correctly when API returns valid data', async () => {
    const mockAqResponse = {
      current: {
        pm2_5: 55.4,
        pm10: 95.0,
        nitrogen_dioxide: 42.1,
        sulphur_dioxide: 14.5,
        carbon_monoxide: 850,
        ozone: 32.0,
      },
      hourly: {
        time: ['2026-11-28T08:00', '2026-11-28T09:00', '2026-11-28T10:00'],
        pm2_5: [50, 55, 60],
        pm10: [90, 95, 100],
        nitrogen_dioxide: [40, 42, 45],
      },
    };

    const mockWeatherResponse = {
      current: {
        temperature_2m: 24.5,
        relative_humidity_2m: 62,
        surface_pressure: 1011,
        wind_speed_10m: 7.2,
        wind_direction_10m: 160,
      },
    };

    globalThis.fetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('air-quality')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: async () => mockAqResponse,
        });
      }
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockWeatherResponse,
      });
    });

    const result = await fetchLiveAirQuality(DEFAULT_CITY);

    expect(result).toBeDefined();
    expect(result.isSimulatedFallback).toBe(false);
    expect(result.pollutants.pm2_5.value).toBe(55.4);
    expect(result.weather.temperature).toBe(24.5);
    expect(result.weather.humidity).toBe(62);
  });

  it('buildFallbackAirQuality produces valid standard-compliant structures', () => {
    const fallback = buildFallbackAirQuality(DEFAULT_CITY);
    expect(fallback.standard).toBe('NAQI');
    expect(fallback.pollutants.pm2_5.unit).toBe('µg/m³');
    expect(fallback.pollutants.co.unit).toBe('mg/m³');
    expect(fallback.hourlyForecast).toHaveLength(24);
  });

  it('buildFallbackAirQuality hourly timestamps are all valid numbers', () => {
    const fallback = buildFallbackAirQuality(DEFAULT_CITY);
    for (const point of fallback.hourlyForecast) {
      expect(Number.isFinite(point.timestamp)).toBe(true);
      expect(point.timestamp).toBeGreaterThan(0);
      expect(point.time).toMatch(/^\d{2}:00$/);
      expect(point.aqi).toBeGreaterThanOrEqual(25);
      expect(point.aqi).toBeLessThanOrEqual(500);
    }
  });

  it('buildFallbackAirQuality marks data as simulated with correct source label', () => {
    const fallback = buildFallbackAirQuality(DEFAULT_CITY);
    expect(fallback.isSimulatedFallback).toBe(true);
    expect(fallback.dataSource).toContain('Illustrative');
    expect(fallback.dataSource).toContain('Simulated');
    expect(fallback.dataSource).not.toContain('CPCB');
    expect(fallback.dataSource).not.toContain('Station Synced');
  });
});
