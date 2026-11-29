import { AiPolicyBrief, GovernancePillar, InterventionImpact, PolicyInterventions, SimulationResult } from '../types/simulation';
import { getAqiCategory } from './aqiEngine';

// Source Apportionment Assumptions & Parametric Formula Documentation:
// Baseline sector weights derived from peer-reviewed CPCB / TERI / IIT Kanpur urban air archetypes:
// - Industrial Point Sources & Stack Emissions: ~28% of ground-level PM2.5 burden (max technical scrubber capture: ~75%)
// - Municipal Solid Waste (MSW) Open Burning: ~18% of ground-level PM2.5 burden (max zero-burn capture: ~85%)
// - Fugitive Dust & Biogenic Lack of Canopy: ~14% of ground-level PM2.5 burden (max foliar dry deposition: ~40%)
// - Vehicular & Regional Transboundary Background: ~40% (unmodelled background constant)
//
// Governance Multiplier:
// Strict/Transparent enforcement = 1.0 (full realized policy execution)
// Weak/Compromised governance = 0.55 (reflecting ~45% field evasion, delayed notices, and regulatory capture)
//
// NOTE: Outputs are illustrative scenario models for decision-support and policy exploration,
// not validated epidemiological forecasts, measured emissions inventories, or established economic credits.
const WEIGHTS = {
  industrial: 0.28,
  wasteBurning: 0.18,
  urbanForest: 0.14,
};

export const DEFAULT_POLICY_INTERVENTIONS: PolicyInterventions = {
  industrialScrubbers: 20,    // 20% baseline enforcement
  zeroWasteBurning: 25,       // 25% baseline municipal compliance
  urbanForestBuffer: 15,      // 15% existing canopy target
  transparentGovernance: false // Default baseline status
};

/** Clamp a numeric value to [min, max], treating non-finite values as the fallback. */
function clampFinite(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
}

export function calculateSimulation(
  baselineAqi: number,
  interventions: PolicyInterventions
): SimulationResult {
  // Guard against invalid, non-finite, or negative baseline inputs
  const safeBaseline = Number.isFinite(baselineAqi) && baselineAqi > 0 ? baselineAqi : 0;

  // Normalize intervention sliders to [0, 100]; non-finite values fall back to 0
  const safeIndustrial = clampFinite(interventions.industrialScrubbers, 0, 100, 0);
  const safeWaste = clampFinite(interventions.zeroWasteBurning, 0, 100, 0);
  const safeForest = clampFinite(interventions.urbanForestBuffer, 0, 100, 0);

  // Governance multiplier represents implementation fidelity
  const governanceMultiplier = interventions.transparentGovernance ? 1.0 : 0.55;

  // Maximum potential fractional reduction for each sector when taken to 100%:
  const maxIndustrialRed = safeBaseline * WEIGHTS.industrial * 0.75;
  const maxWasteRed = safeBaseline * WEIGHTS.wasteBurning * 0.85;
  const maxForestRed = safeBaseline * WEIGHTS.urbanForest * 0.40;

  // Calculate delta reductions for each policy lever (using normalized inputs)
  const indRed = (safeIndustrial / 100) * maxIndustrialRed * governanceMultiplier;
  const wasteRed = (safeWaste / 100) * maxWasteRed * governanceMultiplier;
  const forestRed = (safeForest / 100) * maxForestRed * governanceMultiplier;

  const rawReduction = indRed + wasteRed + forestRed;

  // Cap total reduction so projected AQI never drops below floor (30) and delta is never negative
  // Apply the projection floor only when the baseline is at or above 30.
  // For baselines below 30, no reduction is modeled and the baseline is preserved.
  const maxPossibleReduction = safeBaseline >= 30
    ? safeBaseline - 30
    : 0;

  const totalAqiDelta = Math.max(
    0,
    Math.min(maxPossibleReduction, rawReduction)
  );

  const projectedAqi = safeBaseline < 30
    ? safeBaseline
    : Math.max(30, Math.round(safeBaseline - totalAqiDelta));


  const percentageReduction = safeBaseline > 0
    ? Math.round((totalAqiDelta / safeBaseline) * 100)
    : 0;

  // Compute percentage contributions to the total reduction
  const effectiveTotal = Math.max(0.1, rawReduction);
  const indContribution = Math.round((indRed / effectiveTotal) * 100);
  const wasteContribution = Math.round((wasteRed / effectiveTotal) * 100);
  const forestContribution = Math.max(0, 100 - indContribution - wasteContribution);

  const estimatedPm25Reduction = totalAqiDelta * 0.55;

  // Composite policy score (0 - 100), using normalized inputs
  const baseScore =
    (safeIndustrial * 0.35) +
    (safeWaste * 0.30) +
    (safeForest * 0.15) +
    (interventions.transparentGovernance ? 20 : 0);
  const policyScore = Math.max(0, Math.min(100, Math.round(baseScore)));

  const interventionDetails: Record<keyof PolicyInterventions, InterventionImpact> = {
    industrialScrubbers: {
      id: 'industrialScrubbers',
      name: 'Industrial Scrubbers & Continuous CEMS Telemetry',
      category: 'Industrial',
      currentSetting: safeIndustrial,
      absoluteAqiReduction: Math.round(indRed * 10) / 10,
      percentageContribution: indContribution,
      description: 'Mandatory wet scrubbers, baghouse fabric filters, and real-time Continuous Emission Monitoring Systems (CEMS) directly linked to public board portals.'
    },
    zeroWasteBurning: {
      id: 'zeroWasteBurning',
      name: 'Municipal Waste Segregation & Zero Open Burning',
      category: 'Municipal Waste',
      currentSetting: safeWaste,
      absoluteAqiReduction: Math.round(wasteRed * 10) / 10,
      percentageContribution: wasteContribution,
      description: 'Decentralized ward composting, biomethanation, and strict enforcement against leaf and municipal waste open smoldering under Solid Waste Management Rules 2016.'
    },
    urbanForestBuffer: {
      id: 'urbanForestBuffer',
      name: 'Urban Forest Buffer & High-Deposition Green Belts',
      category: 'Ecological Buffer',
      currentSetting: safeForest,
      absoluteAqiReduction: Math.round(forestRed * 10) / 10,
      percentageContribution: forestContribution,
      description: 'Multi-tiered native Miyawaki afforestation buffers along arterial highways and industrial zones, maximizing foliar particulate dry deposition velocity.'
    },
    transparentGovernance: {
      id: 'transparentGovernance',
      name: 'Corruption-Free Leadership & Public Audit Verification',
      category: 'Enforcement Integrity',
      currentSetting: interventions.transparentGovernance,
      absoluteAqiReduction: Math.round(rawReduction * (interventions.transparentGovernance ? 0.45 : 0)),
      percentageContribution: interventions.transparentGovernance ? 25 : 0,
      description: interventions.transparentGovernance
        ? 'High Integrity: Automated random inspector rotation, unforgeable digital audit trails, whistleblower protection, and immediate public disclosure of non-compliant units.'
        : 'Weak / Compromised: Regulatory capture, selective non-prosecution, delayed notices, and undetected nocturnal industrial bypassing.'
    }
  };

  const baselinePm25 = Math.round(safeBaseline * 0.52 * 10) / 10;
  const projectedPm2_5 = Math.max(12, Math.round((baselinePm25 - estimatedPm25Reduction) * 10) / 10);

  return {
    baselineAqi: safeBaseline,
    projectedAqi,
    aqiDelta: Math.round(totalAqiDelta),
    percentageReduction,
    projectedCategory: getAqiCategory(projectedAqi, 'NAQI'),
    policyScore,
    interventions: interventionDetails,
    baselinePm2_5: baselinePm25,
    projectedPm2_5,
    governanceMultiplier,
    scientificMethodologyNote: 'Illustrative Parametric Sectoral Apportionment Scenario (CPCB/TERI Source Archetypes). Outputs represent sensitivity explorations, not validated clinical health forecasts.',
    isIllustrativeScenario: true
  };
}

export const GOVERNANCE_PILLARS: GovernancePillar[] = [
  {
    id: 'industrial-cems',
    title: 'Continuous Industrial Emission Telemetry',
    subtitle: 'From Paper NOCs to Real-Time Cloud Audits',
    icon: 'Factory',
    problem: 'Industrial boilers frequently power off electrostatic precipitators (ESPs) and wet scrubbers at night to cut electricity bills, releasing massive nocturnal emissions.',
    systemicSolution: 'Mandate cloud-connected Continuous Emission Monitoring Systems (CEMS) with cryptographic hash verification and automatic notice issuance upon threshold exceedance.',
    measurableMetric: '30-minute tamper-proof telemetry publicly visible on the state environmental dashboard.'
  },
  {
    id: 'waste-management',
    title: 'Zero Open Burning & Segregated Composting',
    subtitle: 'Transforming Waste from Smog to Soil Nutrients',
    icon: 'Flame',
    problem: 'Uncollected dry leaf litter and plastic municipal waste is burned openly on roadsides, producing carcinogenic dioxins, furans, and dense black carbon.',
    systemicSolution: 'Enforce ward-level door-to-door source segregation under Solid Waste Management Rules 2016 with decentralized composting pits and GPS-tracked sweeper clearing.',
    measurableMetric: '100% ward segregation compliance with zero open burn fires detected via satellite heat anomalies.'
  },
  {
    id: 'green-buffers',
    title: 'High-Deposition Urban Micro-Forests',
    subtitle: 'Bio-Shields Along High-Pollution Arteries',
    icon: 'Trees',
    problem: 'Wide asphalt roads without dense canopy buffers allow dust to re-suspend continuously under heavy vehicular friction.',
    systemicSolution: 'Plant multi-tier native Miyawaki forests (Peepal, Neem, Jamun, Sheesham) along highway verges; leaves feature micro-rough surfaces that capture particulate matter.',
    measurableMetric: 'Canopy density target of 35% along critical logistics corridors to absorb 2.8 tons of PM/km²/year.'
  },
  {
    id: 'transparent-governance',
    title: 'Anti-Corruption & Democratic Accountability',
    subtitle: 'The Multiplier That Makes All Laws Work',
    icon: 'ShieldCheck',
    problem: 'Even the strictest environmental standards fail when regulatory capture, bribery, and delayed prosecution allow repeat corporate polluters to operate with impunity.',
    systemicSolution: 'Implement automated random inspector allocation, protect citizen whistleblowers, and mandate open digital public hearings for environmental clearances.',
    measurableMetric: '90%+ prosecution rate of verified violations with transparent online RTI disclosures.'
  }
];

export function generatePolicyBrief(
  cityName: string,
  result: SimulationResult,
  interventions: PolicyInterventions
): AiPolicyBrief {
  const topIntervention = Object.values(result.interventions)
    .sort((a, b) => b.absoluteAqiReduction - a.absoluteAqiReduction)[0];

  const vulnerabilities: string[] = [];
  if (!interventions.transparentGovernance) {
    vulnerabilities.push('Critical Regulatory Capture Risk: Weak governance reduces real-world policy enforcement efficiency by ~45%, allowing nocturnal industrial bypassing.');
  }
  if (interventions.industrialScrubbers < 50) {
    vulnerabilities.push('Lagging Industrial Compliance: Over half of manufacturing kilns and boilers continue operating without verified baghouse or wet scrubbing systems.');
  }
  if (interventions.zeroWasteBurning < 60) {
    vulnerabilities.push('Municipal Solid Waste Leakage: Uncollected plastic and biomass open-burning continues to generate hyper-localized toxic hotspots.');
  }
  if (vulnerabilities.length === 0) {
    vulnerabilities.push('Sustained Transboundary Influx: Local measures are highly optimized; regional airshed coordination with neighboring agricultural belts is the next required tier.');
  }

  const priorities: string[] = [
    `Deploy tamper-proof CEMS telemetry to ${Math.min(100, interventions.industrialScrubbers + 25)}% of registered industrial units within 90 days.`,
    `Establish decentralized ward composting infrastructure to eliminate leaf burning and landfill smoldering.`,
    interventions.transparentGovernance
      ? 'Expand citizen RTI transparency dashboards to track industrial penalty collections in real time.'
      : 'Institutionalize random digital inspector allocation to eliminate local inspection corruption.'
  ];

  return {
    title: `City Environmental Policy Brief: ${cityName} airshed scenario`,
    cityContext: `Baseline AQI of ${result.baselineAqi} (${getAqiCategory(result.baselineAqi, 'NAQI')}) modeling systemic policy impacts across industrial, municipal, and governance levers.`,
    selectedScenarioSummary: `Under the evaluated scenario (Policy Score: ${result.policyScore}/100), ambient AQI is projected to decrease by ${result.aqiDelta} points (${result.percentageReduction}% relative scenario reduction), shifting the modeled urban airshed toward ${result.projectedCategory}.`,
    highestImpactIntervention: `${topIntervention.name} delivering ${topIntervention.absoluteAqiReduction} points of AQI reduction (${topIntervention.percentageContribution}% of total scenario gain).`,
    criticalEnforcementVulnerabilities: vulnerabilities,
    strategicPriorities90Days: priorities,
    householdVsSystemicSynergy: 'Individual household actions (masking, air purifiers, transit choices) provide immediate personal microenvironment survival, while systemic policy enforcement scales these protections to the entire vulnerable urban populace regardless of socioeconomic status.',
    timestamp: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  };
}
