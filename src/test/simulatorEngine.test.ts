import { describe, it, expect } from 'vitest';
import { calculateSimulation, DEFAULT_POLICY_INTERVENTIONS, generatePolicyBrief } from '../services/simulatorEngine';

describe('simulatorEngine - Environmental Source Apportionment Modeling', () => {
  const baselineAqi = 280;

  it('reduces projected AQI as policy levers increase', () => {
    const lowInterventions = {
      ...DEFAULT_POLICY_INTERVENTIONS,
      industrialScrubbers: 10,
      zeroWasteBurning: 10,
    };
    const highInterventions = {
      ...DEFAULT_POLICY_INTERVENTIONS,
      industrialScrubbers: 90,
      zeroWasteBurning: 90,
    };

    const lowResult = calculateSimulation(baselineAqi, lowInterventions);
    const highResult = calculateSimulation(baselineAqi, highInterventions);

    expect(highResult.projectedAqi).toBeLessThan(lowResult.projectedAqi);
    expect(highResult.aqiDelta).toBeGreaterThan(lowResult.aqiDelta);
  });

  it('demonstrates significant governance multiplier impact', () => {
    const corruptGov = {
      industrialScrubbers: 80,
      zeroWasteBurning: 80,
      urbanForestBuffer: 50,
      transparentGovernance: false,
    };
    const transparentGov = {
      ...corruptGov,
      transparentGovernance: true,
    };

    const weakResult = calculateSimulation(baselineAqi, corruptGov);
    const cleanResult = calculateSimulation(baselineAqi, transparentGov);

    // Clean governance should realize higher AQI reduction due to zero leakage/evasion
    expect(cleanResult.aqiDelta).toBeGreaterThan(weakResult.aqiDelta);
    expect(cleanResult.governanceMultiplier).toBe(1.0);
    expect(weakResult.governanceMultiplier).toBe(0.55);
  });

  it('handles extreme intervention boundaries gracefully', () => {
    const zeroInterventions = {
      industrialScrubbers: 0,
      zeroWasteBurning: 0,
      urbanForestBuffer: 0,
      transparentGovernance: false,
    };
    const maxInterventions = {
      industrialScrubbers: 100,
      zeroWasteBurning: 100,
      urbanForestBuffer: 100,
      transparentGovernance: true,
    };

    const zeroResult = calculateSimulation(baselineAqi, zeroInterventions);
    expect(zeroResult.aqiDelta).toBe(0);
    expect(zeroResult.projectedAqi).toBe(baselineAqi);
    expect(zeroResult.policyScore).toBe(0);

    const maxResult = calculateSimulation(baselineAqi, maxInterventions);
    expect(maxResult.projectedAqi).toBeLessThan(baselineAqi);
    expect(maxResult.policyScore).toBe(100);
    expect(maxResult.isIllustrativeScenario).toBe(true);
    expect(maxResult.scientificMethodologyNote).toContain('Illustrative Parametric');
  });

  it('generates a valid structured AI policy brief', () => {
    const sim = calculateSimulation(baselineAqi, DEFAULT_POLICY_INTERVENTIONS);
    const brief = generatePolicyBrief('Delhi NCR', sim, DEFAULT_POLICY_INTERVENTIONS);

    expect(brief.title).toContain('Delhi NCR');
    expect(brief.selectedScenarioSummary).toBeDefined();
    expect(brief.strategicPriorities90Days.length).toBeGreaterThan(0);
  });

  it('preserves zero baseline AQI without artificial increase', () => {
    const result = calculateSimulation(0, {
      industrialScrubbers: 100,
      zeroWasteBurning: 100,
      urbanForestBuffer: 100,
      transparentGovernance: true,
    });

    expect(result.baselineAqi).toBe(0);
    expect(result.projectedAqi).toBe(0);
    expect(result.aqiDelta).toBe(0);
    expect(result.percentageReduction).toBe(0);
  });
  it('preserves baseline AQI values below the projection floor', () => {
    [10, 15, 29].forEach(baseline => {
      const result = calculateSimulation(baseline, {
        industrialScrubbers: 100,
        zeroWasteBurning: 100,
        urbanForestBuffer: 100,
        transparentGovernance: true,
      });

      expect(result.baselineAqi).toBe(baseline);
      expect(result.projectedAqi).toBe(baseline);
      expect(result.aqiDelta).toBe(0);
      expect(result.percentageReduction).toBe(0);
    });
  });
  it('normalizes invalid and out-of-range intervention inputs', () => {
    const result = calculateSimulation(280, {
      industrialScrubbers: 150,
      zeroWasteBurning: -20,
      urbanForestBuffer: NaN,
      transparentGovernance: true,
    });

    expect(result.interventions.industrialScrubbers.currentSetting).toBe(100);
    expect(result.interventions.zeroWasteBurning.currentSetting).toBe(0);
    expect(result.interventions.urbanForestBuffer.currentSetting).toBe(0);
    expect(Number.isFinite(result.projectedAqi)).toBe(true);
    expect(Number.isFinite(result.aqiDelta)).toBe(true);
  });

  it('handles non-finite intervention values safely', () => {
    const result = calculateSimulation(280, {
      industrialScrubbers: Infinity,
      zeroWasteBurning: -Infinity,
      urbanForestBuffer: NaN,
      transparentGovernance: false,
    });

    expect(result.interventions.industrialScrubbers.currentSetting).toBe(0);
    expect(result.interventions.zeroWasteBurning.currentSetting).toBe(0);
    expect(result.interventions.urbanForestBuffer.currentSetting).toBe(0);
    expect(Number.isFinite(result.projectedAqi)).toBe(true);
    expect(Number.isFinite(result.percentageReduction)).toBe(true);
  });

  it('produces safe outputs for negative baseline input', () => {
    const result = calculateSimulation(-100, DEFAULT_POLICY_INTERVENTIONS);

    expect(Number.isFinite(result.percentageReduction)).toBe(true);
    expect(Number.isFinite(result.projectedAqi)).toBe(true);
    expect(result.baselineAqi).toBe(0);
  });

  it('produces safe outputs for NaN and Infinity inputs', () => {
    const nanResult = calculateSimulation(NaN, DEFAULT_POLICY_INTERVENTIONS);
    expect(Number.isFinite(nanResult.percentageReduction)).toBe(true);
    expect(Number.isFinite(nanResult.projectedAqi)).toBe(true);
    expect(nanResult.baselineAqi).toBe(0);

    const infResult = calculateSimulation(Infinity, DEFAULT_POLICY_INTERVENTIONS);
    expect(Number.isFinite(infResult.percentageReduction)).toBe(true);
    expect(Number.isFinite(infResult.projectedAqi)).toBe(true);
    expect(infResult.baselineAqi).toBe(0);
  });
});
