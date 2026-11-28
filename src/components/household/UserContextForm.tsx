import React from 'react';
import { useApp } from '../../context/AppContext';
import { SUPPORTED_CITIES } from '../../data/cities';
import { HouseholdType, TransportMode, CookingFuel } from '../../types/plan';
import { Users, Car, MapPin, Sparkles } from 'lucide-react';

export const UserContextForm: React.FC = () => {
  const { 
    selectedCity, 
    setSelectedCity, 
    userProfile, 
    setUserProfile, 
    generateNewPlan,
    airData 
  } = useApp();

  const handleHouseholdChange = (type: HouseholdType) => {
    setUserProfile(prev => ({ ...prev, householdType: type }));
  };

  const handleTransportChange = (mode: TransportMode) => {
    setUserProfile(prev => ({ ...prev, transportMode: mode }));
  };

  const handleFuelChange = (fuel: CookingFuel) => {
    setUserProfile(prev => ({ ...prev, cookingFuel: fuel }));
  };

  return (
    <div className="rounded-3xl bg-white border border-mint-border/80 shadow-card p-6 sm:p-8 transition-all">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-mint-soft">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Adaptive Personalization
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-forest-deep tracking-tight">
            Household Profile &amp; Exposure Context
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Routines adjust dynamically to your commuting style, cooking fuels, and vulnerable family members.
          </p>
        </div>

        <button
          onClick={generateNewPlan}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card focus:outline-none focus:ring-2 focus:ring-mint-accent"
        >
          <Sparkles className="w-4 h-4 text-mint-accent" />
          <span>Recalculate Routine</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        
        {/* 1. Airshed / Location Selection */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-deep mb-2.5">
            <MapPin className="w-3.5 h-3.5 text-mint-accent" />
            <span>Target Urban Airshed</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {SUPPORTED_CITIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCity(c)}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                  selectedCity.id === c.id
                    ? 'border-mint-accent bg-mint-soft text-forest-deep shadow-subtle'
                    : 'border-slate-100 bg-surface-offwhite text-text-muted hover:border-mint-border'
                }`}
              >
                <div>{c.name}</div>
                <div className="text-[10px] text-text-dim font-mono font-normal">
                  {selectedCity.id === c.id && airData ? `AQI ${airData.aqi}` : c.state}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Household Profile */}
        <div>
          <label htmlFor="household-sensitivity-select" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-deep mb-2.5">
            <Users className="w-3.5 h-3.5 text-mint-accent" />
            <span>Household Sensitivity</span>
          </label>
          <select
            id="household-sensitivity-select"
            value={userProfile.householdType}
            onChange={(e) => handleHouseholdChange(e.target.value as HouseholdType)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-xs font-medium text-forest-deep focus:outline-none focus:ring-2 focus:ring-mint-accent focus:bg-white transition-all"
            aria-label="Household Sensitivity Profile"
          >
            <option value="family_kids">Family with Young Children (High Sensitivity)</option>
            <option value="elderly_respiratory">Elderly or Respiratory-Sensitive Household</option>
            <option value="daily_commuter">Daily Active Commuter (High Transit Exposure)</option>
            <option value="work_from_home">Work-from-Home (Indoor Air Focus)</option>
          </select>
          <p className="text-[11px] text-text-dim mt-2">
            {userProfile.householdType === 'family_kids' && 'Prioritizes school transit masking & playground safety windows.'}
            {userProfile.householdType === 'elderly_respiratory' && 'Prioritizes early morning walk restrictions and bronchodilator preparedness.'}
            {userProfile.householdType === 'daily_commuter' && 'Optimizes vehicular cabin recirculation and rush-hour transit shields.'}
            {userProfile.householdType === 'work_from_home' && 'Optimizes home office solar ventilation windows and CO2 flush intervals.'}
          </p>
        </div>

        {/* 3. Transport & Cooking Fuel */}
        <div>
          <label htmlFor="transport-mode-select" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-deep mb-2.5">
            <Car className="w-3.5 h-3.5 text-mint-accent" />
            <span>Primary Commute &amp; Fuel</span>
          </label>
          <div className="space-y-2">
            <select
              id="transport-mode-select"
              value={userProfile.transportMode}
              onChange={(e) => handleTransportChange(e.target.value as TransportMode)}
              className="w-full px-3.5 py-2 rounded-xl border border-mint-border bg-surface-offwhite text-xs font-medium text-forest-deep focus:outline-none focus:ring-2 focus:ring-mint-accent focus:bg-white transition-all"
              aria-label="Transport Mode"
            >
              <option value="four_wheeler">Solo Petrol / Diesel Car</option>
              <option value="two_wheeler">Petrol Scooter / Motorcycle</option>
              <option value="public_transit">Metro / Electric Bus Transit</option>
              <option value="active_cycling">Walking / Cycling</option>
            </select>

            <label htmlFor="cooking-fuel-select" className="sr-only">
              Cooking Fuel Selection
            </label>
            <select
              id="cooking-fuel-select"
              value={userProfile.cookingFuel}
              onChange={(e) => handleFuelChange(e.target.value as CookingFuel)}
              className="w-full px-3.5 py-2 rounded-xl border border-mint-border bg-surface-offwhite text-xs font-medium text-forest-deep focus:outline-none focus:ring-2 focus:ring-mint-accent focus:bg-white transition-all"
              aria-label="Cooking Fuel"
            >
              <option value="lpg_induction">LPG Cylinder / Electric Induction</option>
              <option value="biomass_wood">Solid Biomass / Wood Chulha</option>
              <option value="kerosene">Kerosene Pressure Stove</option>
              <option value="electric">100% Clean Electric Cooking</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};
