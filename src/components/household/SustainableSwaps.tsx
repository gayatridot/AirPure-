import React, { useState } from 'react';
import { SustainableSwapComparison } from '../../types/plan';
import { 
  HelpCircle
} from 'lucide-react';

interface SustainableSwapsProps {
  swaps: SustainableSwapComparison[];
}

export const SustainableSwaps: React.FC<SustainableSwapsProps> = ({ swaps }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleAssumptions = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
          Carbon &amp; Aerosol Accounting
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
          Everyday Swaps. Measurable Impact.
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Quantified emissions reductions calculated against peer-reviewed IPCC and CPCB vehicle factors.
        </p>
      </div>

      {/* Grid of Swaps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {swaps.map((s) => {
          const isExpanded = expandedId === s.id;
          const isCostSaving = s.weeklyCostDeltaInr < 0;

          return (
            <div
              key={s.id}
              className="rounded-3xl bg-white border border-mint-border/80 shadow-card hover-lift p-6 flex flex-col justify-between transition-all"
            >
              <div>
                
                {/* Title & Category Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
                      {s.category} Transition
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-forest-deep leading-snug">
                      {s.title}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-surface-muted text-forest-deep font-semibold shrink-0">
                    {s.unitBasis}
                  </span>
                </div>

                {/* Before vs After Comparison Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="p-3.5 rounded-2xl bg-surface-offwhite border border-slate-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block mb-1">
                      Current Practice
                    </span>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {s.currentPractice}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-mint-light/60 border border-mint-border">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-forest-deep block mb-1">
                      Clean Alternative
                    </span>
                    <p className="text-xs text-forest-deep font-medium leading-relaxed">
                      {s.cleanAlternative}
                    </p>
                  </div>
                </div>

                {/* Quantified Metrics Box */}
                <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-forest-deep text-white mb-4">
                  
                  <div>
                    <span className="text-[10px] text-white/60 uppercase block font-semibold">CO2 Abated</span>
                    <div className="text-lg font-bold text-mint-accent font-mono mt-0.5">
                      -{s.weeklyCo2SavedKg} <span className="text-[10px] text-white/70 font-sans">kg/wk</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-white/60 uppercase block font-semibold">PM2.5 Averted</span>
                    <div className="text-lg font-bold text-mint-accent font-mono mt-0.5">
                      -{s.weeklyPm25ReducedG} <span className="text-[10px] text-white/70 font-sans">g/wk</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-white/60 uppercase block font-semibold">Weekly Cost</span>
                    <div className={`text-lg font-bold font-mono mt-0.5 ${isCostSaving ? 'text-amber-warm' : 'text-white'}`}>
                      {isCostSaving ? `-₹${Math.abs(s.weeklyCostDeltaInr)}` : `+₹${s.weeklyCostDeltaInr}`}
                    </div>
                  </div>

                </div>

                <p className="text-xs text-text-muted leading-relaxed mb-4">
                  {s.environmentalRationale}
                </p>

              </div>

              {/* Explicit Assumptions Toggle */}
              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => toggleAssumptions(s.id)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-text-muted hover:text-forest-deep transition-colors py-1 focus:outline-none"
                  aria-expanded={isExpanded}
                >
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-mint-accent" />
                    <span>View Explicit Mathematical Assumptions</span>
                  </span>
                  <span className="text-[10px] text-forest-deep font-bold">
                    {isExpanded ? 'Hide' : 'Inspect'}
                  </span>
                </button>

                {isExpanded && (
                  <div className="mt-3 p-3.5 rounded-2xl bg-surface-offwhite border border-mint-border/50 text-[11px] space-y-1.5 text-text-muted animate-in fade-in duration-200">
                    <strong className="text-forest-deep font-semibold block mb-1">
                      Scientific Calculation Parameters:
                    </strong>
                    {s.explicitAssumptions.map((assump, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <span className="text-mint-accent font-bold">•</span>
                        <span className="leading-relaxed">{assump}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
