import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PolicyBriefModal } from './PolicyBriefModal';
import { 
  Sparkles, 
  TrendingDown, 
  ShieldCheck, 
  Award,
  Info
} from 'lucide-react';

export const ScenarioChart: React.FC = () => {
  const { simulationResult, selectedCity } = useApp();
  const [isBriefOpen, setIsBriefOpen] = useState(false);

  if (!simulationResult) return null;

  const ind = simulationResult.interventions.industrialScrubbers;
  const waste = simulationResult.interventions.zeroWasteBurning;
  const forest = simulationResult.interventions.urbanForestBuffer;

  return (
    <div className="rounded-3xl bg-white border border-mint-border/80 shadow-card p-6 sm:p-8 space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-mint-soft">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Impact Analysis
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-forest-deep tracking-tight">
            Intervention Contribution &amp; Modeled Policy Scenarios
          </h3>
          <p className="text-xs text-text-dim mt-0.5">
            Illustrative sensitivity model exploring systemic levers for {selectedCity.name}.
          </p>
        </div>

        <button
          onClick={() => setIsBriefOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card"
        >
          <Sparkles className="w-4 h-4 text-mint-accent" />
          <span>Generate AI Policy Brief</span>
        </button>
      </div>

      {/* Illustrative Disclaimer Banner */}
      <div className="p-3.5 rounded-2xl bg-amber-soft/40 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          <strong>Illustrative Policy Exploration Scenario:</strong> Modeled AQI changes reflect parametric sensitivity analysis based on typical Indian urban source apportionment archetypes (CPCB/TERI), not calibrated epidemiological health predictions or meteorological dispersion forecasts.
        </p>
      </div>

      {/* Grid: Policy Score + Simulated AQI Delta + Governance Multiplier */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Composite Policy Score */}
        <div className="p-4 rounded-2xl bg-surface-offwhite border border-mint-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-forest-deep flex items-center justify-center text-mint-accent shrink-0 shadow-card">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
              Policy Rigor Score
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-3xl font-black font-mono text-forest-deep">
                {simulationResult.policyScore}
              </span>
              <span className="text-xs text-text-dim font-bold">/ 100</span>
            </div>
            <span className="text-[11px] text-text-dim">
              {simulationResult.policyScore >= 75 ? 'Optimal Reform Track' : 'Partial Intervention'}
            </span>
          </div>
        </div>

        {/* Modeled AQI Reduction */}
        <div className="p-4 rounded-2xl bg-mint-soft/50 border border-mint-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-mint-accent flex items-center justify-center text-forest-deep shrink-0 shadow-card">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
              Modeled Airshed Delta
            </span>
            <div className="text-2xl font-black font-mono text-forest-deep mt-0.5">
              -{simulationResult.aqiDelta} pts
            </div>
            <span className="text-[11px] text-text-dim">
              {simulationResult.percentageReduction}% relative scenario reduction
            </span>
          </div>
        </div>

        {/* Governance Multiplier */}
        <div className="p-4 rounded-2xl bg-surface-offwhite border border-mint-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-dark flex items-center justify-center text-mint-accent shrink-0 shadow-card">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
              Enforcement Realization
            </span>
            <div className="text-2xl font-black font-mono text-forest-deep mt-0.5">
              {(simulationResult.governanceMultiplier * 100).toFixed(0)}%
            </div>
            <span className="text-[11px] text-text-dim">
              {simulationResult.governanceMultiplier === 1.0 ? 'Full compliance integrity' : '45% regulatory leakage modeled'}
            </span>
          </div>
        </div>

      </div>

      {/* Contribution Breakdown Stacked Bar */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-bold text-forest-deep uppercase tracking-wider text-[11px]">
            Sectoral Contribution to AQI Reduction
          </span>
          <span className="text-text-dim font-mono text-[11px]">
            Total Projected Reduction: -{simulationResult.aqiDelta} AQI Points
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 rounded-full overflow-hidden flex bg-surface-muted shadow-inner">
          <div
            style={{ width: `${ind.percentageContribution}%` }}
            className="bg-forest-deep h-full transition-all duration-300"
            title={`Industrial CEMS: ${ind.percentageContribution}%`}
          />
          <div
            style={{ width: `${waste.percentageContribution}%` }}
            className="bg-amber-warm h-full transition-all duration-300"
            title={`Zero Waste Burning: ${waste.percentageContribution}%`}
          />
          <div
            style={{ width: `${forest.percentageContribution}%` }}
            className="bg-mint-accent h-full transition-all duration-300"
            title={`Urban Forest Buffer: ${forest.percentageContribution}%`}
          />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-forest-deep shrink-0" />
            <span className="text-text-dark font-medium">
              Industrial Scrubbers: <strong>{ind.percentageContribution}%</strong> (-{ind.absoluteAqiReduction} pts)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-warm shrink-0" />
            <span className="text-text-dark font-medium">
              Zero Waste Burning: <strong>{waste.percentageContribution}%</strong> (-{waste.absoluteAqiReduction} pts)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-mint-accent shrink-0" />
            <span className="text-text-dark font-medium">
              Urban Forest Buffer: <strong>{forest.percentageContribution}%</strong> (-{forest.absoluteAqiReduction} pts)
            </span>
          </div>
        </div>
      </div>

      {/* AI Policy Brief Modal */}
      {isBriefOpen && (
        <PolicyBriefModal
          isOpen={isBriefOpen}
          onClose={() => setIsBriefOpen(false)}
        />
      )}

    </div>
  );
};
