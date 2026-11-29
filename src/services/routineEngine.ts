import { GeneratedAirPlan, RoutineTimelineItem, UserContextProfile } from '../types/plan';
import { AirQualityData } from '../types/airQuality';
import { getFilteredSwaps } from '../data/sustainableSwaps';

export function generateDeterministicRoutine(
  profile: UserContextProfile,
  airData: AirQualityData
): GeneratedAirPlan {
  const aqi = airData.aqi;
  const dominant = airData.dominantPollutant;
  const pm25 = airData.pollutants.pm2_5?.value ?? 50;
  const isSevere = aqi > 300;
  const isPoor = aqi > 200;
  const isModerate = aqi > 100;

  const timeline: RoutineTimelineItem[] = [];

  // 1. MORNING (06:00 - 10:00)
  let morningTitle = '';
  let morningSummary = '';
  const morningActions: string[] = [];
  let morningPriority: 'Essential' | 'Recommended' | 'Cautionary' = 'Recommended';

  if (profile.householdType === 'family_kids') {
    if (isPoor || isSevere) {
      morningTitle = 'School Commute Exposure Defense & Sealed Indoor Play';
      morningSummary = 'Heuristic guidance: Early morning atmospheric conditions and thermal inversion tendencies frequently limit particulate dispersion near breathing height. Restrict outdoor morning physical education (PE) classes.';
      morningActions.push('Ensure children wear pediatric-sized N95 masks during open-air auto/bus commutes.');
      morningActions.push('Advise school administration to shift morning assemblies from courtyard to ventilated auditoriums.');
      morningActions.push('Keep residential bedroom windows sealed shut until midday sun establishes convective dispersion.');
      morningPriority = 'Essential';
    } else {
      morningTitle = 'Moderate Morning Activity & Monitored Exercise';
      morningSummary = 'Particulate levels are within acceptable bounds for children, though light haze remains in early hours.';
      morningActions.push('Outdoor playtime safe after 7:30 AM once ambient fog dissipates.');
      morningActions.push('Hydrate children with warm fluids to maintain airway mucous clearance.');
      morningPriority = 'Recommended';
    }
  } else if (profile.householdType === 'elderly_respiratory') {
    if (isModerate || isPoor || isSevere) {
      morningTitle = 'Suspend Outdoor Morning Walks; Switch to Indoor Mobility';
      morningSummary = 'Heuristic guidance: Cool morning air combined with elevated ambient PM2.5 can aggravate pre-existing bronchial and cardiovascular sensitivity.';
      morningActions.push('Substitute park walks with indoor balcony stretching or hallway walking between 6:00 AM – 9:00 AM.');
      morningActions.push('Keep emergency bronchodilator / inhaler within reach before any physical movement.');
      morningActions.push('Maintain clean room HEPA purifier on medium flow mode.');
      morningPriority = 'Essential';
    } else {
      morningTitle = 'Gentle Outdoor Stroll with Sun Warmth';
      morningSummary = 'Favorable air quality supports gentle morning walk once sun has risen.';
      morningActions.push('Brisk walking recommended in tree-lined parks between 7:30 AM – 9:00 AM.');
      morningPriority = 'Recommended';
    }
  } else if (profile.householdType === 'daily_commuter') {
    if (profile.transportMode === 'two_wheeler') {
      morningTitle = 'Commute Protection Protocol: Sealed Respirator & Eye Shield';
      morningSummary = `Riding behind vehicular exhaust exposes riders to elevated road-level gases and particulate friction.`;
      morningActions.push('Don a snug-fitting N95/FFP2 respirator before strapping helmet. Simple cloth masks filter under 15% of ultrafine particulates.');
      morningActions.push('Keep helmet visor closed to shield cornea from acidic sulfate and fly ash dust.');
      morningPriority = 'Essential';
    } else if (profile.transportMode === 'four_wheeler') {
      morningTitle = 'Vehicle Cabin Recirculation Protocol';
      morningSummary = 'Highway stop-and-go idling concentrates exhaust fumes directly into car intake vents.';
      morningActions.push('Set cabin ventilation strictly to "Recirculation Mode" (not external air intake) in highway traffic.');
      morningActions.push('Ensure car cabin pollen/carbon filter is inspected or upgraded to HEPA grade.');
      morningPriority = 'Recommended';
    } else {
      morningTitle = 'Optimized Transit Commute Window';
      morningSummary = 'Mass transit minimizes direct street-level inhalation of road dust and tire wear.';
      morningActions.push('Prefer underground metro stations or air-conditioned CNG buses over open auto-rickshaws.');
      morningPriority = 'Recommended';
    }
  } else {
    // Work from home
    morningTitle = 'Home Office Microclimate Stabilization';
    morningSummary = 'Avoid early morning ventilation; preserve nighttime indoor air quality.';
    morningActions.push('Keep doors and balcony sliders latched to block nocturnal smog settling.');
    morningActions.push('Run air purifier on auto sensor in work room.');
    morningPriority = 'Recommended';
  }

  timeline.push({
    period: 'Morning',
    timeWindow: '06:00 AM – 10:30 AM',
    title: morningTitle,
    summary: morningSummary,
    actions: morningActions,
    dataBasis: `Heuristic Diurnal Window | Measured PM2.5: ${pm25.toFixed(1)} µg/m³ | Temperature: ${airData.weather.temperature}°C`,
    priority: morningPriority,
    indoorOutdoor: profile.householdType === 'daily_commuter' ? 'Outdoor' : 'Indoor',
    icon: 'Sun'
  });

  // 2. AFTERNOON (11:00 - 16:30)
  let afternoonTitle = '';
  let afternoonSummary = '';
  const afternoonActions: string[] = [];
  let afternoonPriority: 'Essential' | 'Recommended' | 'Cautionary' = 'Recommended';

  if (isSevere) {
    afternoonTitle = 'Micro-Airing Window (15 Min Only) & Sustained HEPA Sealing';
    afternoonSummary = 'Even at midday solar peak, background particulates remain hazardous. Limit ventilation to quick 15-minute cross-ventilation to flush CO2.';
    afternoonActions.push('Crack opposing windows for 15 minutes between 1:00 PM – 2:30 PM to exchange stale indoor CO2.');
    afternoonActions.push('Reseal and power purifiers to maximum flow for 30 minutes post-airing.');
    afternoonActions.push('Perform wet-mop of floors with damp microfiber cloth to pick up settled dust.');
    afternoonPriority = 'Cautionary';
  } else if (isPoor) {
    afternoonTitle = 'Optimal Solar Convective Ventilation Window';
    afternoonSummary = 'Heuristic guidance: Solar heating typically enhances vertical atmospheric mixing during midday, often resulting in comparatively lower ground-level particulate concentrations.';
    afternoonActions.push('Open windows for 30–45 minutes between 12:30 PM and 3:30 PM to refresh indoor air.');
    afternoonActions.push('Schedule any necessary outdoor neighborhood walks or errands during this window.');
    afternoonPriority = 'Recommended';
  } else {
    afternoonTitle = 'Full Natural Aeration & Active Outdoor Hours';
    afternoonSummary = 'Atmospheric mixing has swept away stagnant air. Excellent conditions for natural ventilation.';
    afternoonActions.push('Open cross-ventilating windows to flush indoor VOCs and moisture.');
    afternoonActions.push('Safe for outdoor errands, cycling, and park recreation.');
    afternoonPriority = 'Recommended';
  }

  // Cooking precautions based on fuel
  if (profile.cookingFuel === 'biomass_wood' || profile.cookingFuel === 'kerosene') {
    afternoonActions.push('Critical: Cook only in open, well-ventilated outhouse or near open doorway. Keep children away from chulha smoke plumes.');
    afternoonPriority = 'Essential';
  } else {
    afternoonActions.push('Operate kitchen exhaust fan throughout lunch preparation; keep kitchen partition door closed.');
  }

  timeline.push({
    period: 'Afternoon',
    timeWindow: '11:00 AM – 04:30 PM',
    title: afternoonTitle,
    summary: afternoonSummary,
    actions: afternoonActions,
    dataBasis: `Midday Convective Tendency | Measured Wind: ${airData.weather.windSpeed} km/h | AQI: ${aqi}`,
    priority: afternoonPriority,
    indoorOutdoor: 'Both',
    icon: 'CloudSun'
  });

  // 3. EVENING (17:30 - 22:30)
  let eveningTitle = '';
  let eveningSummary = '';
  const eveningActions: string[] = [];
  let eveningPriority: 'Essential' | 'Recommended' | 'Cautionary' = 'Recommended';

  if (isPoor || isSevere) {
    eveningTitle = 'Nocturnal Sealing Protocol & Clean Sleeping Sanctuary';
    eveningSummary = 'Heuristic guidance: Decreasing evening temperatures and sunset cooling typically reduce vertical atmospheric mixing, while evening commute traffic can cause particulate build-up near the ground.';
    eveningActions.push('Seal all exterior doors and windows firmly before 6:00 PM.');
    eveningActions.push('Operate bedroom purifier in low/sleep mode 30 minutes before bedtime.');
    eveningActions.push('Strictly avoid incense (agarbatti), dhoop, mosquito coils, or unvented flame burners in bedrooms.');
    eveningActions.push('Wipe face, nasal vestibule, and exposed skin with warm water to clear particulate soot.');
    eveningPriority = 'Essential';
  } else {
    eveningTitle = 'Evening Wind-Down & Nighttime Air Quality Management';
    eveningSummary = 'Moderate air quality prevailing. Preserve clean sleeping air by preventing indoor smoke generation.';
    eveningActions.push('Close street-facing windows to avoid evening rush hour exhaust fumes.');
    eveningActions.push('Keep indoor humidity comfortable (45–55%) to soothe nocturnal airways.');
    eveningPriority = 'Recommended';
  }

  // Next-day prep
  eveningActions.push('Review AirPure morning forecast at 9:00 PM to schedule the next day’s commute and exercise.');

  timeline.push({
    period: 'Evening',
    timeWindow: '05:30 PM – 10:30 PM',
    title: eveningTitle,
    summary: eveningSummary,
    actions: eveningActions,
    dataBasis: `Evening Cooling & Commute Window | Dominant Pollutant: ${dominant.toUpperCase()}`,
    priority: eveningPriority,
    indoorOutdoor: 'Indoor',
    icon: 'Moon'
  });

  const tailoredTips = [
    'Place damp towels or door sweeps under front doors to prevent hallway dust infiltration.',
    profile.hasPurifier 
      ? 'Position your HEPA purifier at least 1 foot away from walls in the center of your primary living zone for 360° intake.'
      : 'Consider assembling an inexpensive Corsi-Rosenthal box using 4 MERV-13 filters and a box fan with thermal fuse protection.',
    'Hydrate regularly: Mucociliary clearance requires adequate hydration to sweep inhaled microparticles out of the trachea.',
  ];

  return {
    profile,
    aqiSnapshot: aqi,
    cityName: airData.city.name,
    generatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
    isAiGenerated: false,
    timeline,
    swaps: getFilteredSwaps(profile.transportMode, profile.cookingFuel),
    tailoredIndoorTips: tailoredTips
  };
}
