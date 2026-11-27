import React, { useState } from 'react';
import { PollutantDetail } from '../../types/airQuality';
import { getCategoryBadgeClasses } from '../../services/aqiEngine';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';

interface PollutantCardProps {
  pollutant: PollutantDetail;
}

export const PollutantCard: React.FC<PollutantCardProps> = ({ pollutant }) => {
  const [expanded, setExpanded] = useState(false);
  const badgeStyle = getCategoryBadgeClasses(pollutant.category);

  // Ratio against CPCB safe limit benchmark
  const ratio = Math.min(2.5, pollutant.value / (pollutant.standardBenchmark || 1));
  const progressPercent = Math.min(100, (pollutant.value / (pollutant.standardBenchmark * 1.8)) * 100);

  return (
    <div className="rounded-2xl bg-white border border-mint-border/60 shadow-subtle hover-lift p-4 flex flex-col justify-between transition-all">
      <div>
        {/* Top Header: Code, Full Name, & Category Pill */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-sm text-forest-deep tracking-tight">
                {pollutant.name}
              </h4>
              <span className="text-[10px] text-text-dim font-medium hidden sm:inline">
                ({pollutant.fullName.split('(')[0]})
              </span>
            </div>
            <span className="text-[10px] text-text-dim block mt-0.5">
              CPCB Benchmark: {pollutant.standardBenchmark} {pollutant.unit}
            </span>
          </div>

          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0"
            style={{ 
              backgroundColor: `${badgeStyle.indicator}15`, 
              color: badgeStyle.indicator,
              border: `1px solid ${badgeStyle.indicator}40` 
            }}
          >
            {pollutant.category}
          </span>
        </div>

        {/* Current Metric Number & Sub-Index */}
        <div className="flex items-baseline justify-between mt-2 mb-3">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-forest-deep font-mono">
              {pollutant.value.toFixed(1)}
            </span>
            <span className="text-xs text-text-dim font-medium">
              {pollutant.unit}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-text-dim block">Sub-Index</span>
            <span className="text-xs font-mono font-bold text-forest-deep">
              {pollutant.subIndex} / 500
            </span>
          </div>
        </div>

        {/* Benchmark Visual Bar */}
        <div className="w-full bg-surface-muted rounded-full h-1.5 overflow-hidden mb-2">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: badgeStyle.indicator
            }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-text-dim mb-3">
          <span>0 {pollutant.unit}</span>
          <span className="font-semibold text-forest-deep">
            {ratio > 1 ? `${ratio.toFixed(1)}x Safe Limit` : 'Within Limit'}
          </span>
          <span>{pollutant.standardBenchmark} (Safe)</span>
        </div>
      </div>

      {/* Accessible Details Dropdown */}
      <div className="pt-2 border-t border-slate-100">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between text-[11px] font-semibold text-text-muted hover:text-forest-deep transition-colors py-1 focus:outline-none focus:ring-1 focus:ring-mint-accent rounded"
          aria-expanded={expanded}
        >
          <span className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-mint-accent" />
            <span>Source &amp; Health Toxicology</span>
          </span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {expanded && (
          <div className="mt-2 pt-2 text-[11px] space-y-2 border-t border-dashed border-mint-border/60 animate-in fade-in duration-200">
            <div>
              <strong className="text-forest-deep font-semibold block">Primary Urban Source:</strong>
              <p className="text-text-muted leading-relaxed">{pollutant.primarySource}</p>
            </div>
            <div>
              <strong className="text-forest-deep font-semibold block">Physiological Impact:</strong>
              <p className="text-text-muted leading-relaxed">{pollutant.healthImpact}</p>
            </div>
            <div className="text-[10px] text-text-dim bg-surface-offwhite p-1.5 rounded-lg border border-mint-border/40">
              WHO 2021 Guideline: <strong>{pollutant.whoBenchmark} {pollutant.unit}</strong> (24h mean)
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
