// Civic Pollution Reporter Types

export type IncidentCategory =
  | 'industrial_smoke'
  | 'open_waste_burning'
  | 'illegal_tree_felling'
  | 'construction_dust'
  | 'vehicular_pollution'
  | 'other';

export type AuthorityType =
  | 'SPCB'            // State Pollution Control Board (e.g. DPCC, MPCB, KSPCB)
  | 'CPCB'            // Central Pollution Control Board
  | 'MUNICIPAL'       // Municipal Corporation (MCD, BMC, NMC, BBMP)
  | 'FOREST_DEPT'     // Tree Officer / Forest Department
  | 'TRAFFIC_POLICE'; // Traffic & Transport Department

export interface IncidentTypeDefinition {
  id: IncidentCategory;
  title: string;
  shortDesc: string;
  icon: string;
  defaultAuthority: AuthorityType;
  legalStatute: string;
  suggestedAction: string;
}

export type RequestType =
  | 'URGENT_INSPECTION'
  | 'PENALTY_NOTICE'
  | 'PUBLIC_DISCLOSURE'
  | 'RESTORATION_ORDER';

export interface CivicReportFormData {
  incidentType: IncidentCategory;
  city: string;
  locality: string;
  landmark: string;
  dateObserved: string;
  timeObserved: string;
  detailedDescription: string;
  evidenceNotes: string;
  authority: AuthorityType;
  requestType: RequestType;
  citizenName: string;
  citizenContact: string; // email or phone
  citizenAddress: string;
}

export interface GeneratedComplaintLetter {
  referenceNumber: string;
  date: string;
  recipientDesignation: string;
  recipientAuthority: string;
  recipientAddress: string;
  subject: string;
  legalStatutesCited: string[];
  salutation: string;
  bodySections: {
    heading?: string;
    text: string;
  }[];
  demandedActions: string[];
  statutoryDeadlineDays: number;
  signatoryPlaceholder: string;
}

export interface RtiTemplateData {
  referenceNumber: string;
  date: string;
  publicAuthority: string;
  subject: string;
  informationQuestions: string[];
  depositFeeNote: string;
  applicantPlaceholder: string;
}
