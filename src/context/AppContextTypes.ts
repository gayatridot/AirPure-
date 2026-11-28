import React from 'react';
import { AirQualityData, CityLocation } from '../types/airQuality';
import { PolicyInterventions, SimulationResult } from '../types/simulation';
import { GeneratedAirPlan, UserContextProfile } from '../types/plan';
import { CivicReportFormData } from '../types/civic';

export type NavTab = 'overview' | 'plan' | 'simulation' | 'civic';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

export interface AppContextType {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  selectedCity: CityLocation;
  setSelectedCity: (city: CityLocation) => void;
  airData: AirQualityData | null;
  isLoadingAirData: boolean;
  refreshAirData: () => Promise<void>;
  
  // Household Plan state
  userProfile: UserContextProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserContextProfile>>;
  currentPlan: GeneratedAirPlan | null;
  generateNewPlan: () => void;

  // Simulator state
  policyControls: PolicyInterventions;
  setPolicyControls: React.Dispatch<React.SetStateAction<PolicyInterventions>>;
  simulationResult: SimulationResult | null;
  resetSimulation: () => void;

  // Civic state
  civicFormData: CivicReportFormData;
  setCivicFormData: React.Dispatch<React.SetStateAction<CivicReportFormData>>;

  // AI Configuration Modal & Key
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
  isAiModalOpen: boolean;
  setIsAiModalOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}
