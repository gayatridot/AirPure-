import { IndoorToolkitCard } from '../types/plan';

export const INDOOR_TOOLKIT_CARDS: IndoorToolkitCard[] = [
  {
    id: 'ventilation-timing',
    title: 'Precision Ventilation Timing',
    category: 'Ventilation',
    guideline: 'Open windows only during diurnal pollution dips (typically 12:00 PM – 4:00 PM when solar convective mixing lifts ground inversions).',
    effectivenessRating: 'High',
    safetyWarning: 'Never cross-ventilate during early mornings (5:00 AM – 9:00 AM) or late evenings when thermal ground inversion traps particulates.',
    practicalTips: [
      'Create cross-breeze for 15–20 minutes only when ambient AQI drops to daily low.',
      'Seal window crevices and under-door gaps with rubber sweep strips during peak smog hours.',
      'Check AirPure hourly forecast before opening exterior balconies.'
    ],
    evidenceCaveat: 'Ground inversion physics cause PM2.5 concentrations to be 2.5x higher at dawn compared to mid-afternoon solar heating peaks.'
  },
  {
    id: 'diy-filtration-safety',
    title: 'Low-Cost DIY Filtration & Fan Safety',
    category: 'Filtration',
    guideline: 'Construct a Corsi-Rosenthal box (MERV-13 / HEPA furnace filters taped to a box fan) as a cost-effective alternative to commercial purifiers.',
    effectivenessRating: 'High',
    safetyWarning: 'Important Safety Note: Always use a modern fan with an electronically protected motor (thermal fuse) to prevent motor overheating under static pressure.',
    practicalTips: [
      'Tape 4 MERV-13 filters into a cube with a cardboard shroud base and top-mounted fan.',
      'Never obstruct the fan blade shroud or place flammable fabrics nearby.',
      'Replace filters every 3–4 months during heavy smog seasons or when gray discoloration saturates pleats.'
    ],
    evidenceCaveat: 'Empirical studies (UC Davis, 2021) demonstrate Corsi-Rosenthal boxes achieve Clean Air Delivery Rates (CADR) equivalent to $400 commercial HEPA purifiers at ~20% of the cost.'
  },
  {
    id: 'cooking-exhaust',
    title: 'Kitchen Source Control & Cooking Practices',
    category: 'Source Control',
    guideline: 'Operate active exhaust vents before lighting stoves and maintain lid closures during high-temperature tempering (tadka/frying).',
    effectivenessRating: 'High',
    practicalTips: [
      'Turn on kitchen exhaust hoods 2 minutes before igniting burners and keep on for 5 minutes post-cooking.',
      'Isolate the kitchen from bedrooms by closing connecting doors during high-heat oil cooking.',
      'Switch from open frying to covered steaming or microwave pre-cooking when ambient AQI is severe.'
    ],
    evidenceCaveat: 'Unventilated high-heat oil tempering can generate indoor PM2.5 spikes exceeding 600 µg/m³ within 15 minutes, rivaling severe outdoor smog.'
  },
  {
    id: 'indoor-smoke-combustion',
    title: 'Zero Indoor Combustion & Incense Elimination',
    category: 'Source Control',
    guideline: 'Eliminate indoor burning of agarbatti (incense sticks), scented candles, dhoop, and chemical mosquito coils.',
    effectivenessRating: 'High',
    safetyWarning: 'One mosquito coil burned in a closed bedroom emits as much particulate matter as burning 75–100 cigarettes.',
    practicalTips: [
      'Replace chemical mosquito coils with bed nets, electrical vaporizers, or window mesh screens.',
      'Replace traditional aromatic incense with essential oil ultrasonic diffusers or smokeless alternatives.',
      'Never smoke tobacco or vape indoors, as ultrafine aerosol lingers on upholstery for days.'
    ],
    evidenceCaveat: 'Incense and mosquito coil combustion releases polycyclic aromatic hydrocarbons (PAHs), formaldehyde, and benzene directly into breathing zones.'
  },
  {
    id: 'humidity-mold',
    title: 'Relative Humidity & Dust Deposition Control',
    category: 'Humidity',
    guideline: 'Maintain indoor relative humidity strictly between 40% and 55% to minimize both airway irritation and fungal spore proliferation.',
    effectivenessRating: 'Medium',
    practicalTips: [
      'Use wet microfiber mopping instead of dry broom sweeping to avoid re-suspending settled settled dust into air.',
      'Wash bedding in hot water (60°C) weekly to neutralize dust mite allergens.',
      'If using an evaporative cooler in dry seasons, clean water sumps weekly with diluted hydrogen peroxide.'
    ],
    evidenceCaveat: 'Dry sweeping re-suspends coarse particles (PM10) that remain airborne for up to 2 hours; damp microfiber capture captures 94% of settled particulates.'
  },
  {
    id: 'indoor-plants-reality',
    title: 'Indoor Plants: Scientific Reality & Realistic Caveats',
    category: 'Indoor Plants',
    guideline: 'Potted plants (Snake plant, Areca palm, Spider plant) provide psychological well-being and trace VOC absorption, but do NOT replace mechanical filtration.',
    effectivenessRating: 'Supplementary',
    safetyWarning: 'Scientific Caveat: Houseplants cannot meaningfully clear PM2.5 or substitute for a HEPA air purifier in typical residential living rooms.',
    practicalTips: [
      'Enjoy plants for ambient biophilia, mental calm, and minor indoor humidity buffering.',
      'Avoid overwatering plant soil, which breeds damp mold spores and fungus gnats in closed rooms.',
      'Rely on mechanical HEPA filtration and source elimination as your primary defense against particulate smog.'
    ],
    evidenceCaveat: 'The famous 1989 NASA clean air study used sealed airtight 1-meter chambers without air exchange. In real homes with 0.5–2 air changes per hour (ACH), you would need 10–100 plants per square meter to match one standard HEPA purifier.'
  }
];
