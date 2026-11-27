// City Impact Lab Simulation & Governance Types

export interface PolicyInterventions {
  industrialScrubbers: number;  // 0 to 100% CEMS audit & scrubber enforcement
  zeroWasteBurning: number;     // 0 to 100% compliance with door-to-door segregation & zero burning
  urbanForestBuffer: number;    // 0 to 100% canopy & green belt target
  transparentGovernance: boolean; // false = Weak / Corrupt, true = Strict / Transparent Anti-Corruption
}

export interface InterventionImpact {
  id: keyof PolicyInterventions;
  name: string;
  category: 'Industrial' | 'Municipal Waste' | 'Ecological Buffer' | 'Enforcement Integrity';
  currentSetting: number | boolean;
  absoluteAqiReduction: number;
  percentageContribution: number; // Share of the total reduction
  emissionsCutTonsPerYear: number;
  economicCoBenefitsCr: number; // in Crores INR (health savings + carbon offset)
  description: string;
}

export interface SimulationResult {
  baselineAqi: number;
  projectedAqi: number;
  aqiDelta: number;
  percentageReduction: number;
  projectedCategory: string;
  policyScore: number; // 0 - 100 composite index
  interventions: Record<keyof PolicyInterventions, InterventionImpact>;
  projectedPm2_5: number;
  baselinePm2_5: number;
  annualPrematureDeathsAverted: number;
  annualHospitalizationsAvoided: number;
  governanceMultiplier: number;
  scientificMethodologyNote: string;
}

export interface GovernancePillar {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  problem: string;
  systemicSolution: string;
  measurableMetric: string;
}

export interface AiPolicyBrief {
  title: string;
  cityContext: string;
  selectedScenarioSummary: string;
  highestImpactIntervention: string;
  criticalEnforcementVulnerabilities: string[];
  strategicPriorities90Days: string[];
  householdVsSystemicSynergy: string;
  timestamp: string;
}
