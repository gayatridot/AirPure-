import React from 'react';
import { useApp } from '../../context/AppContext';
import { getAqiCategory, getCategoryBadgeClasses } from '../../services/aqiEngine';
import { ArrowDownRight, Layers, RotateCcw } from 'lucide-react';

export const BaselineCard: React.FC = () => {
  const { simulationResult, selectedCity, resetSimulation } = useApp();

  if (!simulationResult) return null;

  const baselineCategory = getAqiCategory(simulationResult.baselineAqi, 'NAQI');
  const projBadge = getCategoryBadgeClasses(simulationResult.projectedCategory);

  return (
    <div className="rounded-3xl bg-forest-deep text-white shadow-hero border border-forest-surface p-6 sm:p-8 transition-all">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-mint-accent block">
            Systemic Governance Simulator
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {selectedCity.name} Urban Airshed Model
          </h3>
          <p className="text-xs text-white/70 mt-0.5">
            Illustrative policy sensitivity simulation: explore the systemic impact of regulatory enforcement and anti-corruption integrity.
          </p>
        </div>

        <button
          onClick={resetSimulation}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-white/20 text-xs font-semibold text-white/90 hover:text-white hover:bg-white/10 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5 text-mint-accent" />
          <span>Reset to Baseline</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 items-center">
        
        {/* Baseline (Measured) */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-white/60 mb-1">
            <span className="uppercase font-bold tracking-wider">Current Baseline</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/10 text-white">
              Baseline Airshed
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-black font-mono text-white">
              {simulationResult.baselineAqi}
            </span>
            <span className="text-xs text-white/70 font-semibold uppercase">
              AQI ({baselineCategory})
            </span>
          </div>
          <span className="text-[11px] text-white/50 block mt-1">
            Ambient PM2.5: ~{simulationResult.baselinePm2_5} µg/m³
          </span>
        </div>

        {/* Arrow Delta Indicator */}
        <div className="flex flex-col items-center justify-center text-center py-2">
          <div className="w-12 h-12 rounded-full bg-mint-accent/20 border border-mint-accent/50 flex items-center justify-center text-mint-accent mb-2">
            <ArrowDownRight className="w-6 h-6" />
          </div>
          <div className="text-2xl font-extrabold text-mint-accent font-mono">
            -{simulationResult.aqiDelta} AQI Points
          </div>
          <span className="text-xs text-white/70 font-semibold">
            ({simulationResult.percentageReduction}% Modeled Reduction)
          </span>
        </div>

        {/* Projected Policy Scenario */}
        <div className="p-4 rounded-2xl bg-mint-soft/10 border border-mint-accent/30">
          <div className="flex items-center justify-between text-xs text-mint-accent mb-1">
            <span className="uppercase font-bold tracking-wider">Illustrative Scenario (Modeled)</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-mint-accent text-forest-deep">
              Scenario Output
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span 
              className="text-4xl sm:text-5xl font-black font-mono"
              style={{ color: projBadge.indicator }}
            >
              {simulationResult.projectedAqi}
            </span>
            <span className="text-xs text-white/90 font-semibold uppercase">
              AQI ({simulationResult.projectedCategory})
            </span>
          </div>
          <span className="text-[11px] text-white/70 block mt-1">
            Projected PM2.5: ~{simulationResult.projectedPm2_5} µg/m³
          </span>
        </div>

      </div>

      {/* Methodology Tag */}
      <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-white/60 flex items-center justify-between flex-wrap gap-2">
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-mint-accent" />
          <span>Model: {simulationResult.scientificMethodologyNote}</span>
        </span>
        <span className="text-mint-accent font-semibold">
          Governance Integrity Multiplier: {(simulationResult.governanceMultiplier * 100).toFixed(0)}%
        </span>
      </div>
    </div>
  );
};
