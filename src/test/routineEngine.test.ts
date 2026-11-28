import { describe, it, expect } from 'vitest';
import { generateDeterministicRoutine } from '../services/routineEngine';
import { UserContextProfile } from '../types/plan';
import { AirQualityData } from '../types/airQuality';
import { DEFAULT_CITY } from '../data/cities';
import { buildFallbackAirQuality } from '../services/airQualityApi';

describe('routineEngine - Deterministic Household Routine Generation', () => {
  const baseAirData: AirQualityData = buildFallbackAirQuality(DEFAULT_CITY);

  const severeAirData: AirQualityData = {
    ...baseAirData,
    aqi: 385,
    pollutants: {
      ...baseAirData.pollutants,
      pm2_5: {
        ...baseAirData.pollutants.pm2_5,
        value: 220,
      },
    },
  };

  const goodAirData: AirQualityData = {
    ...baseAirData,
    aqi: 45,
    pollutants: {
      ...baseAirData.pollutants,
      pm2_5: {
        ...baseAirData.pollutants.pm2_5,
        value: 12,
      },
    },
  };

  const householdProfiles: UserContextProfile['householdType'][] = [
    'family_kids',
    'elderly_respiratory',
    'daily_commuter',
    'work_from_home',
  ];

  it('generates a 3-period timeline for every household profile', () => {
    householdProfiles.forEach(householdType => {
      const profile: UserContextProfile = {
        householdType,
        transportMode: 'four_wheeler',
        cookingFuel: 'lpg_induction',
        roomCount: 3,
        hasPurifier: true,
        hasAirConditioner: true,
      };

      const plan = generateDeterministicRoutine(profile, baseAirData);
      expect(plan.timeline).toHaveLength(3);
      expect(plan.timeline[0].period).toBe('Morning');
      expect(plan.timeline[1].period).toBe('Afternoon');
      expect(plan.timeline[2].period).toBe('Evening');
      expect(plan.swaps.length).toBeGreaterThan(0);
      expect(plan.tailoredIndoorTips.length).toBeGreaterThan(0);
    });
  });

  it('escalates morning routine priority to Essential when AQI is severe for family_kids', () => {
    const profile: UserContextProfile = {
      householdType: 'family_kids',
      transportMode: 'four_wheeler',
      cookingFuel: 'lpg_induction',
      roomCount: 3,
      hasPurifier: true,
      hasAirConditioner: true,
    };

    const severePlan = generateDeterministicRoutine(profile, severeAirData);
    expect(severePlan.timeline[0].priority).toBe('Essential');
    expect(severePlan.timeline[0].summary).toContain('inversion');

    const cleanPlan = generateDeterministicRoutine(profile, goodAirData);
    expect(cleanPlan.timeline[0].priority).toBe('Recommended');
  });

  it('recommends respirator and eye shield for two-wheeler daily commuters', () => {
    const profile: UserContextProfile = {
      householdType: 'daily_commuter',
      transportMode: 'two_wheeler',
      cookingFuel: 'lpg_induction',
      roomCount: 2,
      hasPurifier: false,
      hasAirConditioner: false,
    };

    const plan = generateDeterministicRoutine(profile, severeAirData);
    const morningActions = plan.timeline[0].actions.join(' ');
    expect(morningActions).toMatch(/respirator|N95|mask/i);
    expect(plan.timeline[0].priority).toBe('Essential');
  });

  it('provides indoor mobility substitutes for elderly_respiratory households when AQI is elevated', () => {
    const profile: UserContextProfile = {
      householdType: 'elderly_respiratory',
      transportMode: 'public_transit',
      cookingFuel: 'lpg_induction',
      roomCount: 2,
      hasPurifier: true,
      hasAirConditioner: true,
    };

    const plan = generateDeterministicRoutine(profile, severeAirData);
    expect(plan.timeline[0].title).toMatch(/Suspend Outdoor|Indoor Mobility/i);
    expect(plan.timeline[0].priority).toBe('Essential');
  });
});
