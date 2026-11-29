import { 
  AuthorityType, 
  CivicReportFormData, 
  GeneratedComplaintLetter, 
  IncidentTypeDefinition, 
  RequestType, 
  RtiTemplateData 
} from '../types/civic';

export const INCIDENT_DEFINITIONS: IncidentTypeDefinition[] = [
  {
    id: 'industrial_smoke',
    title: 'Industrial Smoke / Stack Emissions',
    shortDesc: 'Dense black/colored plumes, chemical odor, nocturnal unscrubbed bypass.',
    icon: 'Factory',
    defaultAuthority: 'SPCB',
    legalStatute: 'Section 21 of the Air (Prevention and Control of Pollution) Act, 1981',
    suggestedAction: 'Immediate stack emission audit and verification of Continuous Emission Monitoring System (CEMS) data logs.'
  },
  {
    id: 'open_waste_burning',
    title: 'Open Garbage & Leaf Burning',
    shortDesc: 'Smoldering roadside litter, municipal dump burning, plastic combustion.',
    icon: 'Flame',
    defaultAuthority: 'MUNICIPAL',
    legalStatute: 'Rule 15(g) of Solid Waste Management Rules, 2016 & NGT Principal Bench orders',
    suggestedAction: 'Immediate dispatch of municipal sanitary squad, dousing of fire, and challan imposition on responsible entity.'
  },
  {
    id: 'illegal_tree_felling',
    title: 'Illegal Tree Felling / Canopy Destruction',
    shortDesc: 'Unauthorized cutting or destructive pruning of mature urban trees.',
    icon: 'Trees',
    defaultAuthority: 'FOREST_DEPT',
    legalStatute: 'State Tree Preservation Act & Forest Conservation Guidelines',
    suggestedAction: 'Immediate stay order, seizure of cutting equipment, and registration of formal offense with the Tree Officer.'
  },
  {
    id: 'construction_dust',
    title: 'Unenclosed Construction / Demolition Dust',
    shortDesc: 'Uncovered debris mounds, lack of green mesh barriers, dry cutting without water mist.',
    icon: 'HardHat',
    defaultAuthority: 'SPCB',
    legalStatute: 'Construction and Demolition (C&D) Waste Management Rules, 2016',
    suggestedAction: 'On-site compliance inspection, mandate of 10-meter wind-breaking perimeter mesh, and anti-smog gun deployment.'
  },
  {
    id: 'vehicular_pollution',
    title: 'Visible Exhaust & Heavy Idling Hotspot',
    shortDesc: 'Grossly polluting commercial diesel trucks, tampering with DPF/SCR, bottleneck idling.',
    icon: 'Truck',
    defaultAuthority: 'TRAFFIC_POLICE',
    legalStatute: 'Section 190(2) of the Motor Vehicles Act, 1988 & Central Motor Vehicle Rules',
    suggestedAction: 'Mobile smoke-opacity PUC testing check-post deployment and diversion of overloaded transit vehicles.'
  },
  {
    id: 'other',
    title: 'Other Ambient Environmental Nuisance',
    shortDesc: 'Unlicensed DG sets, paint/solvent fumes, hazardous chemical storage.',
    icon: 'AlertTriangle',
    defaultAuthority: 'SPCB',
    legalStatute: 'Environment (Protection) Act, 1986',
    suggestedAction: 'Site inspection and issuance of show-cause notice under relevant environmental protection directives.'
  }
];

export const AUTHORITY_DIRECTORY: Record<AuthorityType, {
  name: string;
  designation: string;
  office: string;
  jurisdiction: string;
}> = {
  SPCB: {
    name: 'State Pollution Control Board (SPCB / DPCC / MPCB / KSPCB)',
    designation: 'The Member Secretary / Regional Environmental Officer',
    office: 'Regional Environmental Surveillance Office',
    jurisdiction: 'Air Act 1981, Water Act 1974, Industrial CEMS and C&D Waste Rules'
  },
  CPCB: {
    name: 'Central Pollution Control Board (CPCB)',
    designation: 'The Chairman / Head of Air Quality Management Division',
    office: 'Parivesh Bhawan, East Arjun Nagar',
    jurisdiction: 'National Airshed Monitoring, Interstate Enforcement, NCAP Oversight'
  },
  MUNICIPAL: {
    name: 'Municipal Corporation (Sanitation & Solid Waste Division)',
    designation: 'The Municipal Commissioner / Deputy Commissioner (Sanitation)',
    office: 'Zonal Municipal Corporation Headquarters',
    jurisdiction: 'Solid Waste Management Rules 2016, Open Burning Prevention, Sweeping'
  },
  FOREST_DEPT: {
    name: 'Office of the Tree Officer & Deputy Conservator of Forests',
    designation: 'The Tree Officer / Deputy Conservator of Forests (DCF)',
    office: 'District Forest Office',
    jurisdiction: 'Preservation of Trees Act, Green Belt Enforcement'
  },
  TRAFFIC_POLICE: {
    name: 'Traffic Police & Department of Transport',
    designation: 'The Joint Commissioner of Police (Traffic) / Regional Transport Officer',
    office: 'Traffic Enforcement Headquarters',
    jurisdiction: 'Motor Vehicles Act 1988, Visible Exhaust PUC Violations'
  }
};

export const REQUEST_DESCRIPTIONS: Record<RequestType, { title: string; demandText: string; days: number }> = {
  URGENT_INSPECTION: {
    title: 'Urgent Site Inspection & Measurement',
    demandText: 'Conduct an immediate on-site physical inspection and ambient air quality measurement within 48 hours to document the ongoing non-compliance.',
    days: 3
  },
  PENALTY_NOTICE: {
    title: 'Show-Cause Notice & Environmental Compensation',
    demandText: 'Issue a formal Show-Cause Notice under relevant statutory powers and levy appropriate Environmental Compensation against the polluting entity as per NGT guidelines.',
    days: 7
  },
  PUBLIC_DISCLOSURE: {
    title: 'Public Action-Taken Report (ATR) Disclosure',
    demandText: 'Publicly publish the formal Action-Taken Report (ATR) and inspection findings on the public portal for citizen verification.',
    days: 15
  },
  RESTORATION_ORDER: {
    title: 'Restoration & Remediation Order',
    demandText: 'Direct the violator to immediately halt polluting operations, install statutory abatement equipment, and remediate the affected local environment.',
    days: 10
  }
};

// Simple input sanitization function to prevent XSS / malicious injection
export function sanitizeInput(str: string): string {
  return str
    .replace(/[<>]/g, '') // remove HTML tag markers
    .trim();
}

export function generateFormalComplaint(formData: CivicReportFormData): GeneratedComplaintLetter {
  const authorityInfo = AUTHORITY_DIRECTORY[formData.authority];
  const incidentDef = INCIDENT_DEFINITIONS.find(i => i.id === formData.incidentType) || INCIDENT_DEFINITIONS[0];
  const requestInfo = REQUEST_DESCRIPTIONS[formData.requestType];

  const sanitizedLocality = sanitizeInput(formData.locality || 'Reported Urban Sector');
  const sanitizedLandmark = sanitizeInput(formData.landmark);
  const sanitizedCity = sanitizeInput(formData.city);
  const sanitizedDesc = sanitizeInput(formData.detailedDescription);
  const sanitizedEvidence = sanitizeInput(formData.evidenceNotes);
  const citizenName = sanitizeInput(formData.citizenName) || '[Citizen Name / Resident Welfare Association]';
  const citizenContact = sanitizeInput(formData.citizenContact) || '[Phone / Email]';
  const citizenAddress = sanitizeInput(formData.citizenAddress) || `Resident of ${sanitizedCity}`;

  const dateStr = formData.dateObserved || new Date().toISOString().split('T')[0];
  const refCode = `AP-CIVIC-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  const statutes = [
    incidentDef.legalStatute,
    'Section 152 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (Removal of Public Nuisance; formerly Section 133 CrPC, where applicable)',
    'Article 21 of the Constitution of India (Judicially recognized right to a clean and healthy environment)'
  ];

  const fullLocation = sanitizedLandmark 
    ? `${sanitizedLocality} (Near Landmark: ${sanitizedLandmark}), ${sanitizedCity}`
    : `${sanitizedLocality}, ${sanitizedCity}`;

  const subject = `FORMAL COMPLAINT: Gross environmental violation regarding ${incidentDef.title.toLowerCase()} at ${sanitizedLocality}, ${sanitizedCity} — Request for ${requestInfo.title.toLowerCase()}`;

  const bodySections = [
    {
      heading: '1. Incident Observation & Context',
      text: `I am writing to draw your urgent attention to an ongoing, grave environmental violation observed on ${dateStr}${formData.timeObserved ? ` at approximately ${formData.timeObserved}` : ''} at the following location:\n${fullLocation}.\n\nThe nature of the incident pertains to: ${incidentDef.title}. Specifically:\n"${sanitizedDesc || incidentDef.shortDesc}"`
    },
    {
      heading: '2. Statutory Provisions & Legal Grounds',
      text: `The reported observations indicate potential non-compliance under ${incidentDef.legalStatute}, subject to official verification by the competent authority. The Hon'ble Supreme Court of India has affirmed that breathing wholesome air is an intrinsic facet of the Right to Life guaranteed under Article 21 of the Constitution of India.`
    },
    {
      heading: '3. Evidence & Documentation Available',
      text: sanitizedEvidence
        ? `The complainant has documented relevant verifiable evidence:\n"${sanitizedEvidence}"\nPhotographic and timestamped evidence records are retained and will be made available upon request by the inspecting officer.`
        : `Timestamped visual observations and local resident statements are documented and can be verified during an on-site field inspection.`
    },
    {
      heading: '4. Demanded Statutory Actions',
      text: `In light of the severe public health hazards posed to residents, elderly citizens, and children in the vicinity, you are respectfully requested to initiate the following actions:\n• ${requestInfo.demandText}\n• ${incidentDef.suggestedAction}\n• Issue a formal reference receipt and inspection confirmation to the complainant.`
    }
  ];

  return {
    referenceNumber: refCode,
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    recipientDesignation: authorityInfo.designation,
    recipientAuthority: authorityInfo.name,
    recipientAddress: `${authorityInfo.office}, ${sanitizedCity}`,
    subject,
    legalStatutesCited: statutes,
    salutation: 'Respected Sir / Madam,',
    bodySections,
    demandedActions: [
      requestInfo.demandText,
      incidentDef.suggestedAction,
      'Dispatch of inspection squad with calibrated monitoring equipment',
      'Communication of written Action-Taken Report (ATR)'
    ],
    statutoryDeadlineDays: requestInfo.days,
    signatoryPlaceholder: `${citizenName}\n${citizenContact}\n${citizenAddress}`
  };
}

export function generateRtiTemplate(formData: CivicReportFormData): RtiTemplateData {
  const authorityInfo = AUTHORITY_DIRECTORY[formData.authority];
  const sanitizedCity = sanitizeInput(formData.city);
  const sanitizedLocality = sanitizeInput(formData.locality);
  const citizenName = sanitizeInput(formData.citizenName) || '[Name of RTI Applicant]';
  const citizenAddress = sanitizeInput(formData.citizenAddress) || `[Address of Applicant, ${sanitizedCity}]`;

  const dateStr = formData.dateObserved || new Date().toISOString().split('T')[0];
  const refCode = `RTI-AIR-${Date.now().toString(36).toUpperCase()}`;

  const questions = [
    `Please provide certified copies of all inspection reports, site visit logs, or ambient monitoring records conducted at ${sanitizedLocality}, ${sanitizedCity} between ${dateStr} and the current date.`,
    `Please state whether the facility/source operating at ${sanitizedLocality} holds a valid Consent to Operate (CTO) under Section 21 of the Air (Prevention and Control of Pollution) Act, 1981, and provide the certified validity dates and permitted stack emission parameters.`,
    `Please provide the certified CEMS (Continuous Emission Monitoring System) hourly data logs for particulate matter (PM2.5/PM10) and SO2/NOx recorded for the last 30 operational days at the aforementioned industrial sector.`,
    `Please provide certified copies of all Show Cause Notices, Closure Orders, or Environmental Compensation notices issued against polluters in ${sanitizedLocality} during the preceding 12 months.`,
    `Please provide the designated name, official email, and contact number of the Public Information Officer (PIO) and First Appellate Authority (FAA) responsible for ambient air surveillance in this jurisdiction.`
  ];

  return {
    referenceNumber: refCode,
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    publicAuthority: `The Public Information Officer (PIO), ${authorityInfo.name}`,
    subject: `Application for Information under Section 6(1) of the Right to Information Act, 2005 concerning Air Quality Surveillance and Environmental Compliance at ${sanitizedLocality}, ${sanitizedCity}`,
    informationQuestions: questions,
    depositFeeNote: 'Application fee of ₹10 is enclosed herewith via Postal Order / Court Fee Stamp / Online Portal Payment Gateway as prescribed under Rule 3 of RTI Rules, 2012.',
    applicantPlaceholder: `${citizenName}\n${citizenAddress}\nEmail/Phone: ${formData.citizenContact || '[Applicant Contact]'}`
  };
}
