import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock global fetch in tests so tests run instantaneously without network latency
globalThis.fetch = vi.fn().mockImplementation(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({
      current: {
        pm2_5: 142.5,
        pm10: 238.0,
        nitrogen_dioxide: 64.2,
        sulphur_dioxide: 18.5,
        carbon_monoxide: 2100,
        ozone: 42.0,
        temperature_2m: 26.4,
        relative_humidity_2m: 68,
        wind_speed_10m: 7.2,
        surface_pressure: 1012,
      },
      hourly: {
        time: Array.from({ length: 24 }, (_, i) => `2026-11-26T${i.toString().padStart(2, '0')}:00`),
        pm2_5: Array.from({ length: 24 }, () => 140),
        pm10: Array.from({ length: 24 }, () => 230),
        nitrogen_dioxide: Array.from({ length: 24 }, () => 60),
      }
    }),
  })
);
