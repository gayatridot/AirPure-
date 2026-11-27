import React, { useState } from 'react';
import { INDOOR_TOOLKIT_CARDS } from '../../data/indoorToolkit';
import { 
  ShieldCheck, 
  Wind, 
  Filter, 
  Flame, 
  Droplets, 
  Leaf, 
  AlertTriangle, 
  Info,
  CheckCircle2
} from 'lucide-react';

export const IndoorToolkit: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Ventilation', 'Filtration', 'Source Control', 'Humidity', 'Indoor Plants'];

  const filteredCards = selectedCategory === 'All'
    ? INDOOR_TOOLKIT_CARDS
    : INDOOR_TOOLKIT_CARDS.filter(c => c.category === selectedCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Ventilation': return <Wind className="w-4 h-4 text-mint-accent" />;
      case 'Filtration': return <Filter className="w-4 h-4 text-forest-deep" />;
      case 'Source Control': return <Flame className="w-4 h-4 text-coral-soft" />;
      case 'Humidity': return <Droplets className="w-4 h-4 text-teal-dark" />;
      case 'Indoor Plants': return <Leaf className="w-4 h-4 text-emerald-600" />;
      default: return <ShieldCheck className="w-4 h-4 text-mint-accent" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Indoor Air Toolkit
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
            Make Your Home a Cleaner-Air Zone
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Practical, evidence-backed microenvironment interventions without pseudoscience.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-forest-deep text-white shadow-card'
                  : 'bg-white border border-mint-border text-text-muted hover:border-mint-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCards.map((card) => (
          <div
            key={card.id}
            className="rounded-3xl bg-white border border-mint-border/80 shadow-subtle hover-lift p-6 flex flex-col justify-between transition-all"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-surface-muted text-forest-deep">
                    {getCategoryIcon(card.category)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
                      {card.category}
                    </span>
                    <h4 className="font-bold text-sm sm:text-base text-forest-deep leading-tight">
                      {card.title}
                    </h4>
                  </div>
                </div>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  card.effectivenessRating === 'High'
                    ? 'bg-mint-soft text-forest-deep'
                    : card.effectivenessRating === 'Medium'
                    ? 'bg-amber-soft text-amber-900'
                    : 'bg-surface-muted text-text-dim'
                }`}>
                  {card.effectivenessRating} Impact
                </span>
              </div>

              {/* Core Guideline */}
              <p className="text-xs text-text-muted leading-relaxed mb-4">
                {card.guideline}
              </p>

              {/* Safety Warning (if present) */}
              {card.safetyWarning && (
                <div className="mb-4 p-3 rounded-2xl bg-coral-light border border-coral-soft/30 text-xs text-coral-soft flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="leading-snug font-medium">{card.safetyWarning}</span>
                </div>
              )}

              {/* Practical Tips */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block">
                  Practical Protocols
                </span>
                {card.practicalTips.map((tip, tipIdx) => (
                  <div key={tipIdx} className="flex items-start gap-2 text-xs text-text-dark">
                    <CheckCircle2 className="w-3.5 h-3.5 text-mint-accent shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scientific Caveat Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-start gap-1.5 text-[11px] text-text-dim bg-surface-offwhite -mx-6 -mb-6 p-4 rounded-b-3xl mt-4">
              <Info className="w-3.5 h-3.5 text-slate-muted shrink-0 mt-0.5" />
              <p className="leading-relaxed italic">
                {card.evidenceCaveat}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
