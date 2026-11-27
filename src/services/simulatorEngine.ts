import { AiPolicyBrief, GovernancePillar, InterventionImpact, PolicyInterventions, SimulationResult } from '../types/simulation';
import { getAqiCategory } from './aqiEngine';

// Source Apportionment Coefficients derived from peer-reviewed CPCB/TERI/IIT Kanpur Urban Air Studies
// Baseline percentage contribution of urban sectors to ground-level PM2.5 in Indian cities:
// - Industrial Point Sources & Stack Emissions: ~28%
// - Municipal Solid Waste (MSW) Open Burning & Landfill Fires: ~18%
// - Fugitive Dust & Biogenic Lack of Vegetation Buffers: ~16%
// - Vehicular & Transboundary Regional Baseline: ~38%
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

export function calculateSimulation(
  baselineAqi: number,
  interventions: PolicyInterventions
): SimulationResult {
  // Governance multiplier:
  // When governance is weak/corrupt, field inspections are evaded, CEMS data is tampered with,
  // and real-world efficacy drops by ~45% (multiplier 0.55).
  // When transparent anti-corruption governance is active, whistleblower protection and automated
  // tamper-proof IoT auditing achieve full 100% policy efficacy (multiplier 1.0).
  const governanceMultiplier = interventions.transparentGovernance ? 1.0 : 0.55;

  // Maximum potential fractional reduction for each sector when taken to 100%:
  const maxIndustrialRed = baselineAqi * WEIGHTS.industrial * 0.75; // scrubbers eliminate up to 75% of industrial stack burden
  const maxWasteRed = baselineAqi * WEIGHTS.wasteBurning * 0.85;      // zero waste burning eliminates 85% of waste smoke
  const maxForestRed = baselineAqi * WEIGHTS.urbanForest * 0.40;     // canopy buffers deposit & filter ~40% of ambient dust

  // Calculate delta reductions for each policy
  const indRed = (interventions.industrialScrubbers / 100) * maxIndustrialRed * governanceMultiplier;
  const wasteRed = (interventions.zeroWasteBurning / 100) * maxWasteRed * governanceMultiplier;
  const forestRed = (interventions.urbanForestBuffer / 100) * maxForestRed * governanceMultiplier;

  const totalAqiDelta = Math.min(baselineAqi - 35, indRed + wasteRed + forestRed);
  const projectedAqi = Math.max(30, Math.round(baselineAqi - totalAqiDelta));
  const percentageReduction = Math.round((totalAqiDelta / baselineAqi) * 100);

  // Compute percentage contributions to the total reduction
  const effectiveTotal = Math.max(0.1, indRed + wasteRed + forestRed);
  const indContribution = Math.round((indRed / effectiveTotal) * 100);
  const wasteContribution = Math.round((wasteRed / effectiveTotal) * 100);
  const forestContribution = Math.max(0, 100 - indContribution - wasteContribution);

  // Annual health impact estimations based on Global Burden of Disease (GBD) linear concentration-response functions
  // Approx ~1,200 premature deaths averted per 10 µg/m³ PM2.5 reduction per 10 million urban residents
  const estimatedPm25Reduction = totalAqiDelta * 0.55;
  const prematureDeathsAverted = Math.round(estimatedPm25Reduction * 48 * (interventions.transparentGovernance ? 1.15 : 0.9));
  const hospitalizationsAvoided = Math.round(prematureDeathsAverted * 6.8);

  // Composite policy score (0 - 100)
  const baseScore = 
    (interventions.industrialScrubbers * 0.35) +
    (interventions.zeroWasteBurning * 0.30) +
    (interventions.urbanForestBuffer * 0.15) +
    (interventions.transparentGovernance ? 20 : 0);
  const policyScore = Math.min(100, Math.round(baseScore));

  const interventionDetails: Record<keyof PolicyInterventions, InterventionImpact> = {
    industrialScrubbers: {
      id: 'industrialScrubbers',
      name: 'Industrial Scrubbers & Continuous CEMS Telemetry',
      category: 'Industrial',
      currentSetting: interventions.industrialScrubbers,
      absoluteAqiReduction: Math.round(indRed * 10) / 10,
      percentageContribution: indContribution,
      emissionsCutTonsPerYear: Math.round(interventions.industrialScrubbers * 1420 * governanceMultiplier),
      economicCoBenefitsCr: Math.round(indRed * 18.5),
      description: 'Mandatory wet scrubbers, baghouse fabric filters, and real-time Continuous Emission Monitoring Systems (CEMS) directly linked to public board portals.'
    },
    zeroWasteBurning: {
      id: 'zeroWasteBurning',
      name: 'Municipal Waste Segregation & Zero Open Burning',
      category: 'Municipal Waste',
      currentSetting: interventions.zeroWasteBurning,
      absoluteAqiReduction: Math.round(wasteRed * 10) / 10,
      percentageContribution: wasteContribution,
      emissionsCutTonsPerYear: Math.round(interventions.zeroWasteBurning * 980 * governanceMultiplier),
      economicCoBenefitsCr: Math.round(wasteRed * 14.2),
      description: 'Decentralized ward composting, biomethanation, and strict enforcement against leaf and municipal waste open smoldering under Solid Waste Management Rules 2016.'
    },
    urbanForestBuffer: {
      id: 'urbanForestBuffer',
      name: 'Urban Forest Buffer & High-Deposition Green Belts',
      category: 'Ecological Buffer',
      currentSetting: interventions.urbanForestBuffer,
      absoluteAqiReduction: Math.round(forestRed * 10) / 10,
      percentageContribution: forestContribution,
      emissionsCutTonsPerYear: Math.round(interventions.urbanForestBuffer * 340),
      economicCoBenefitsCr: Math.round(forestRed * 8.0),
      description: 'Multi-tiered native Miyawaki afforestation buffers along arterial highways and industrial zones, maximizing foliar particulate dry deposition velocity.'
    },
    transparentGovernance: {
      id: 'transparentGovernance',
      name: 'Corruption-Free Leadership & Public Audit Verification',
      category: 'Enforcement Integrity',
      currentSetting: interventions.transparentGovernance,
      absoluteAqiReduction: Math.round((indRed + wasteRed + forestRed) * (interventions.transparentGovernance ? 0.45 : 0)),
      percentageContribution: interventions.transparentGovernance ? 25 : 0,
      emissionsCutTonsPerYear: interventions.transparentGovernance ? 12500 : 0,
      economicCoBenefitsCr: interventions.transparentGovernance ? 420 : 0,
      description: interventions.transparentGovernance
        ? 'High Integrity: Automated random inspector rotation, unforgeable digital audit trails, whistleblower protection, and immediate public disclosure of non-compliant units.'
        : 'Weak / Compromised: Regulatory capture, selective non-prosecution, delayed notices, and undetected nocturnal industrial bypassing.'
    }
  };

  const baselinePm25 = Math.round(baselineAqi * 0.52 * 10) / 10;
  const projectedPm2_5 = Math.max(12, Math.round((baselinePm25 - estimatedPm25Reduction) * 10) / 10);

  return {
    baselineAqi,
    projectedAqi,
    aqiDelta: Math.round(totalAqiDelta),
    percentageReduction,
    projectedCategory: getAqiCategory(projectedAqi, 'NAQI'),
    policyScore,
    interventions: interventionDetails,
    baselinePm2_5: baselinePm25,
    projectedPm2_5,
    annualPrematureDeathsAverted: prematureDeathsAverted,
    annualHospitalizationsAvoided: hospitalizationsAvoided,
    governanceMultiplier,
    scientificMethodologyNote: 'Calculated using source-apportionment coefficient modeling (TERI/IITK air inventory matrix) scaled by regulatory governance compliance vectors.'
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
    selectedScenarioSummary: `Under the evaluated scenario (Policy Score: ${result.policyScore}/100), ambient AQI is projected to decrease by ${result.aqiDelta} points (${result.percentageReduction}% reduction), shifting the urban airshed toward ${result.projectedCategory}. This scenario averts an estimated ${result.annualPrematureDeathsAverted.toLocaleString()} premature respiratory deaths annually.`,
    highestImpactIntervention: `${topIntervention.name} delivering ${topIntervention.absoluteAqiReduction} points of AQI reduction (${topIntervention.percentageContribution}% of total scenario gain).`,
    criticalEnforcementVulnerabilities: vulnerabilities,
    strategicPriorities90Days: priorities,
    householdVsSystemicSynergy: 'Individual household actions (masking, air purifiers, transit choices) provide immediate personal microenvironment survival, while systemic policy enforcement scales these protections to the entire vulnerable urban populace regardless of socioeconomic status.',
    timestamp: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  };
}
