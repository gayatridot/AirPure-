import React from 'react';
import { useApp } from '../../context/AppContext';
import { determineNextBestAction } from '../../services/aqiEngine';
import { 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Layers, 
  Activity 
} from 'lucide-react';

export const NextBestAction: React.FC = () => {
  const { airData, setActiveTab } = useApp();

  if (!airData) return null;

  const recommendation = determineNextBestAction(
    airData.aqi,
    airData.dominantPollutant,
    airData.pollutants,
    airData.weather.humidity
  );

  return (
    <div className="rounded-3xl bg-gradient-to-br from-mint-light via-white to-surface-offwhite border border-mint-border shadow-card p-6 sm:p-8 transition-all">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-mint-soft">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-forest-deep flex items-center justify-center text-mint-accent shadow-card">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
              Deterministic Decision Engine
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-forest-deep tracking-tight">
              Your Next Best Action
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-mint-border text-forest-deep shadow-subtle">
            <Activity className="w-3.5 h-3.5 text-mint-accent" />
            <span>Vulnerability: <strong>{recommendation.outdoorVulnerabilityLevel}</strong></span>
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Core Headline & Action Description */}
        <div className="lg:col-span-8 space-y-3">
          <h4 className="text-base sm:text-lg font-bold text-forest-deep leading-snug">
            {recommendation.headline}
          </h4>
          <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
            {recommendation.primaryAdvice}
          </p>

          {/* Rationale pill box */}
          <div className="p-3 rounded-2xl bg-white border border-mint-border/60 text-xs text-text-muted flex items-start gap-2.5">
            <Layers className="w-4 h-4 text-mint-accent shrink-0 mt-0.5" />
            <div>
              <strong className="text-forest-deep font-semibold">Scientific Rationale: </strong>
              <span>{recommendation.rationale}</span>
            </div>
          </div>
        </div>

        {/* Influencing Data & Timing Box */}
        <div className="lg:col-span-4 flex flex-col gap-3 p-4 rounded-2xl bg-white border border-mint-border/80 shadow-subtle">
          
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
              Influencing Factor
            </span>
            <div className="text-xs font-bold text-forest-deep mt-0.5">
              {recommendation.influencingPollutant} ({recommendation.influencingMetricValue})
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
              Recommended Timing Window
            </span>
            <div className="text-xs font-semibold text-forest-deep flex items-center gap-1.5 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-mint-accent shrink-0" />
              <span>{recommendation.optimalTimeWindow}</span>
            </div>
          </div>

          {recommendation.maskRecommended && (
            <div className="pt-2 border-t border-slate-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-coral-soft block">
                Respiratory Mask Directive
              </span>
              <div className="text-xs text-text-dark font-medium mt-0.5">
                {recommendation.maskType || 'N95 / FFP2 mandatory for transit'}
              </div>
            </div>
          )}

          <button
            onClick={() => setActiveTab('plan')}
            className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card group"
          >
            <span>Open Detailed Daily Routine</span>
            <ArrowRight className="w-3.5 h-3.5 text-mint-accent group-hover:translate-x-1 transition-transform" />
          </button>

        </div>

      </div>
    </div>
  );
};
