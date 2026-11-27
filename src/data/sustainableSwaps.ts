import { SustainableSwapComparison, TransportMode, CookingFuel } from '../types/plan';

export const ALL_SUSTAINABLE_SWAPS: SustainableSwapComparison[] = [
  {
    id: 'swap-car-to-metro',
    category: 'Transport',
    title: 'Solo Petrol Car to Electric Metro / Bus Transit',
    currentPractice: 'Solo commuter driving a petrol hatchback/sedan (avg 25 km roundtrip daily, 5 days/week).',
    cleanAlternative: 'Urban electrified rail (Metro) or compressed natural gas / electric municipal bus.',
    weeklyCo2SavedKg: 19.8,
    weeklyPm25ReducedG: 14.5,
    weeklyCostDeltaInr: -1250, // saves ~₹1,250 weekly on fuel and parking
    unitBasis: 'Per Commuter / 125 km weekly transit',
    explicitAssumptions: [
      'Petrol car fuel efficiency assumed at 13.5 km/litre in urban stop-and-go traffic.',
      'Petrol tailpipe CO2 emission factor: 2.31 kg CO2/L (IPCC Guidelines).',
      'Exhaust & brake/tire wear PM2.5 factor: 0.116 g PM2.5 per vehicle-km for BS-VI passenger cars.',
      'Metro passenger electricity grid factor: 0.024 kg CO2 per passenger-km (CEA India Grid emission baseline).',
      'Fuel cost benchmarked at ₹96/L petrol + ₹50/day parking vs ₹60/day metro return fare.'
    ],
    environmentalRationale: 'Electrified mass transit drastically cuts direct street-level toxic NO2 and brake dust exposure along dense urban arterial corridors.'
  },
  {
    id: 'swap-car-to-cycling',
    category: 'Transport',
    title: 'Short Car Trips to Active Cycling or E-Bicycle',
    currentPractice: 'Using a personal 4-wheeler for short neighborhood errands & sub-5 km local commutes.',
    cleanAlternative: 'Bicycle, electric-assist bicycle (pedelec), or walking for trips under 4 km.',
    weeklyCo2SavedKg: 7.2,
    weeklyPm25ReducedG: 4.8,
    weeklyCostDeltaInr: -450,
    unitBasis: 'Per Commuter / 35 km weekly short trips',
    explicitAssumptions: [
      'Short cold-engine car journeys exhibit 30% higher fuel consumption (~10 km/L) due to incomplete combustion warmup.',
      'Zero tailpipe emissions and zero tire-friction brake dust from standard mechanical bicycles.',
      'Only recommended during favorable diurnal AQI windows (midday/early afternoon).'
    ],
    environmentalRationale: 'Eliminates cold-start emissions, which account for up to 40% of short-trip urban hydrocarbon and CO releases.'
  },
  {
    id: 'swap-twowheeler-to-electric',
    category: 'Transport',
    title: 'Petrol 2-Wheeler to Electric Scooter / Metro Hybrid',
    currentPractice: 'Riding a 110-125cc petrol scooter or motorcycle (20 km daily roundtrip).',
    cleanAlternative: 'Battery electric 2-wheeler (EV) charged during off-peak hours, or combined with metro feeder.',
    weeklyCo2SavedKg: 8.4,
    weeklyPm25ReducedG: 3.2,
    weeklyCostDeltaInr: -420,
    unitBasis: 'Per Commuter / 100 km weekly commute',
    explicitAssumptions: [
      'Petrol scooter mileage: 45 km/L. Running cost: ₹2.13/km.',
      'Electric 2-wheeler power consumption: 3.2 kWh per 100 km. Electricity cost: ₹7.5/kWh (₹0.24/km).',
      'EV power generation grid emission factor: 0.72 kg CO2/kWh; net lifecycle CO2 delta calculated against tailpipe + refining.'
    ],
    environmentalRationale: 'Directly removes harmful benzene, unburnt hydrocarbons, and ultrafine carbon nanoparticles emitted right at rider eye level in slow traffic.'
  },
  {
    id: 'swap-biomass-to-induction',
    category: 'Cooking',
    title: 'Biomass / Solid Chulha to Induction + LPG Clean Stoves',
    currentPractice: 'Traditional solid biomass cookstove using scrap wood, agricultural residue, or cow-dung cakes.',
    cleanAlternative: 'Clean electric induction cooktop backed by subsidized LPG cylinder burners.',
    weeklyCo2SavedKg: 34.0,
    weeklyPm25ReducedG: 185.0,
    weeklyCostDeltaInr: 210, // slight operational cost investment vs free biomass collection
    unitBasis: 'Per Household / 14 main meals weekly',
    explicitAssumptions: [
      'Traditional chulha thermal efficiency is ~12-15%, emitting ~15-20g of PM2.5 per kg of dried fuel wood (ICMR/WHO Air Guidelines).',
      'Induction cooktop thermal efficiency is 84-90%, with zero indoor particulate emissions.',
      'Health benefit: Dramatically lowers child and maternal exposure to household air pollution (HAP), reducing acute lower respiratory infections.'
    ],
    environmentalRationale: 'Household solid fuel combustion remains one of the largest non-exhaust contributors to ambient regional PM2.5 background haze in South Asia.'
  },
  {
    id: 'swap-solo-to-carpool',
    category: 'Transport',
    title: 'Solo Passenger Driving to Verified 3-Person Carpool',
    currentPractice: 'Driving single-occupant passenger vehicle in peak office commute hours.',
    cleanAlternative: 'Fixed route carpool with 2 neighborhood colleagues or verified corporate rideshare.',
    weeklyCo2SavedKg: 13.2,
    weeklyPm25ReducedG: 9.6,
    weeklyCostDeltaInr: -820,
    unitBasis: 'Per Commuter / 125 km shared commute',
    explicitAssumptions: [
      'Shared vehicular load split across 3 riders reduces per-capita trip emissions by 66.7%.',
      'Assumes identical route with under 10% detour variance.'
    ],
    environmentalRationale: 'Reduces peak hour bottleneck congestion, cutting idling times which produce up to 2x more ground-level CO and PM than free-flowing traffic.'
  }
];

export function getFilteredSwaps(transport: TransportMode, fuel: CookingFuel): SustainableSwapComparison[] {
  const result: SustainableSwapComparison[] = [];
  
  if (fuel === 'biomass_wood' || fuel === 'kerosene') {
    const fuelSwap = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-biomass-to-induction');
    if (fuelSwap) result.push(fuelSwap);
  }

  if (transport === 'four_wheeler') {
    const carToMetro = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-car-to-metro');
    const carpool = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-solo-to-carpool');
    if (carToMetro) result.push(carToMetro);
    if (carpool) result.push(carpool);
  } else if (transport === 'two_wheeler') {
    const evSwap = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-twowheeler-to-electric');
    const carToMetro = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-car-to-metro');
    if (evSwap) result.push(evSwap);
    if (carToMetro) result.push(carToMetro);
  } else {
    // For public transit or active commuters, show short trip cycling and shared transit
    const cycleSwap = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-car-to-cycling');
    const evSwap = ALL_SUSTAINABLE_SWAPS.find(s => s.id === 'swap-twowheeler-to-electric');
    if (cycleSwap) result.push(cycleSwap);
    if (evSwap) result.push(evSwap);
  }

  // Ensure at least 2 swaps are always visible
  if (result.length < 2) {
    const defaultSwap = ALL_SUSTAINABLE_SWAPS[0];
    if (!result.includes(defaultSwap)) result.push(defaultSwap);
  }

  return result;
}
