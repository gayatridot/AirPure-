// Household Profile & Routine Types

export type HouseholdType = 
  | 'family_kids'
  | 'elderly_respiratory'
  | 'daily_commuter'
  | 'work_from_home';

export type TransportMode =
  | 'public_transit' // Metro / Electric / CNG bus
  | 'two_wheeler'    // Petrol Scooter / Motorcycle
  | 'four_wheeler'   // Solo ICE Car
  | 'shared_cab'     // Shared cab / carpool
  | 'active_cycling';// Cycling / Walking

export type CookingFuel =
  | 'lpg_induction'
  | 'biomass_wood'
  | 'kerosene'
  | 'electric';

export interface UserContextProfile {
  householdType: HouseholdType;
  transportMode: TransportMode;
  cookingFuel: CookingFuel;
  roomCount: number;
  hasPurifier: boolean;
  hasAirConditioner: boolean;
}

export type TimePeriod = 'Morning' | 'Afternoon' | 'Evening';

export interface RoutineTimelineItem {
  period: TimePeriod;
  timeWindow: string;
  title: string;
  summary: string;
  actions: string[];
  dataBasis: string;
  priority: 'Essential' | 'Recommended' | 'Cautionary';
  indoorOutdoor: 'Indoor' | 'Outdoor' | 'Both';
  icon: string;
}

export interface IndoorToolkitCard {
  id: string;
  title: string;
  category: 'Ventilation' | 'Filtration' | 'Humidity' | 'Source Control' | 'Indoor Plants';
  guideline: string;
  effectivenessRating: 'High' | 'Medium' | 'Supplementary' | 'Contextual';
  safetyWarning?: string;
  practicalTips: string[];
  evidenceCaveat: string;
}

export interface SustainableSwapComparison {
  id: string;
  category: 'Transport' | 'Cooking' | 'Energy';
  title: string;
  currentPractice: string;
  cleanAlternative: string;
  weeklyCo2SavedKg: number;
  weeklyPm25ReducedG: number;
  weeklyCostDeltaInr: number; // negative means saving, positive means investment
  explicitAssumptions: string[];
  unitBasis: string;
  environmentalRationale: string;
}

export interface GeneratedAirPlan {
  profile: UserContextProfile;
  aqiSnapshot: number;
  cityName: string;
  generatedAt: string;
  isAiGenerated: boolean;
  timeline: RoutineTimelineItem[];
  swaps: SustainableSwapComparison[];
  tailoredIndoorTips: string[];
}
