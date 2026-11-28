/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { AirQualityData, CityLocation } from '../types/airQuality';
import { DEFAULT_CITY } from '../data/cities';
import { buildFallbackAirQuality, fetchLiveAirQuality } from '../services/airQualityApi';
import { PolicyInterventions, SimulationResult } from '../types/simulation';
import { calculateSimulation, DEFAULT_POLICY_INTERVENTIONS } from '../services/simulatorEngine';
import { GeneratedAirPlan, UserContextProfile } from '../types/plan';
import { generateDeterministicRoutine } from '../services/routineEngine';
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

export const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_PROFILE: UserContextProfile = {
  householdType: 'family_kids',
  transportMode: 'four_wheeler',
  cookingFuel: 'lpg_induction',
  roomCount: 3,
  hasPurifier: true,
  hasAirConditioner: true,
};

const DEFAULT_CIVIC_FORM: CivicReportFormData = {
  incidentType: 'industrial_smoke',
  city: 'Delhi NCR',
  locality: 'Anand Vihar Industrial Area',
  landmark: 'Near ISBT Flyover & Metro Pillar 42',
  dateObserved: new Date().toISOString().split('T')[0],
  timeObserved: '07:30',
  detailedDescription: 'Persistent thick black and grey smoke discharge emerging from factory stack without functional wet scrubber scrubbing. Heavy noxious sulfurous stench noticed in neighboring residential colony.',
  evidenceNotes: 'Geotagged photographs and 15-second timestamped video recorded on mobile showing continuous black plume from 7:15 AM to 8:00 AM.',
  authority: 'SPCB',
  requestType: 'URGENT_INSPECTION',
  citizenName: '',
  citizenContact: '',
  citizenAddress: '',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [selectedCity, setSelectedCity] = useState<CityLocation>(DEFAULT_CITY);
  const [airData, setAirData] = useState<AirQualityData | null>(() => buildFallbackAirQuality(DEFAULT_CITY));
  const [isLoadingAirData, setIsLoadingAirData] = useState<boolean>(false);

  // Household Plan derived state
  const [userProfile, setUserProfile] = useState<UserContextProfile>(DEFAULT_PROFILE);
  const [planRefreshCount, setPlanRefreshCount] = useState<number>(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const currentPlan = useMemo(() => {
    if (!airData) return null;
    return generateDeterministicRoutine(userProfile, airData);
  // planRefreshCount is intentional: forces re-generation when user clicks "Recalculate"
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [airData, userProfile, planRefreshCount]);

  // Simulator state
  const [policyControls, setPolicyControls] = useState<PolicyInterventions>(DEFAULT_POLICY_INTERVENTIONS);
  
  const simulationResult = useMemo(() => {
    const baseAqi = airData ? airData.aqi : 240;
    return calculateSimulation(baseAqi, policyControls);
  }, [airData, policyControls]);

  // Civic
  const [civicFormData, setCivicFormData] = useState<CivicReportFormData>(DEFAULT_CIVIC_FORM);

  // AI Settings
  const [geminiApiKey, setGeminiApiKeyState] = useState<string>(() => {
    return localStorage.getItem('airpure_gemini_key') || '';
  });
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const setGeminiApiKey = (key: string) => {
    setGeminiApiKeyState(key);
    localStorage.setItem('airpure_gemini_key', key);
  };

  const loadCityData = useCallback(async (city: CityLocation) => {
    setIsLoadingAirData(true);
    try {
      const data = await fetchLiveAirQuality(city);
      setAirData(data);
      // Update civic form city
      setCivicFormData(prev => ({
        ...prev,
        city: city.name,
      }));
    } finally {
      setIsLoadingAirData(false);
    }
  }, []);

  useEffect(() => {
    let isCurrent = true;
    Promise.resolve().then(async () => {
      if (!isCurrent) return;
      setIsLoadingAirData(true);
      try {
        const data = await fetchLiveAirQuality(selectedCity);
        if (isCurrent) {
          setAirData(data);
          setCivicFormData(prev => ({
            ...prev,
            city: selectedCity.name,
          }));
        }
      } finally {
        if (isCurrent) {
          setIsLoadingAirData(false);
        }
      }
    });
    return () => {
      isCurrent = false;
    };
  }, [selectedCity]);

  const generateNewPlan = useCallback(() => {
    setPlanRefreshCount(c => c + 1);
    showToast('Daily Air Plan refreshed with latest exposure thresholds!', 'success');
  }, [showToast]);

  const resetSimulation = useCallback(() => {
    setPolicyControls(DEFAULT_POLICY_INTERVENTIONS);
    showToast('Simulation parameters restored to standard baseline.', 'info');
  }, [showToast]);

  const refreshAirData = async () => {
    await loadCityData(selectedCity);
    showToast(`Refreshed live monitoring sensors for ${selectedCity.name}.`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedCity,
        setSelectedCity,
        airData,
        isLoadingAirData,
        refreshAirData,
        userProfile,
        setUserProfile,
        currentPlan,
        generateNewPlan,
        policyControls,
        setPolicyControls,
        simulationResult,
        resetSimulation,
        civicFormData,
        setCivicFormData,
        geminiApiKey,
        setGeminiApiKey,
        isAiModalOpen,
        setIsAiModalOpen,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export { useApp } from './useApp';