import React from 'react';
import { useApp } from '../../context/AppContext';
import { INCIDENT_DEFINITIONS } from '../../services/complaintEngine';
import { IncidentCategory } from '../../types/civic';
import { Factory, Flame, Trees, HardHat, Truck, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const IncidentSelector: React.FC = () => {
  const { civicFormData, setCivicFormData } = useApp();

  const handleSelect = (category: IncidentCategory) => {
    const def = INCIDENT_DEFINITIONS.find(d => d.id === category);
    setCivicFormData(prev => ({
      ...prev,
      incidentType: category,
      authority: (def?.defaultAuthority as any) || prev.authority,
    }));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Factory': return <Factory className="w-5 h-5 text-forest-deep" />;
      case 'Flame': return <Flame className="w-5 h-5 text-coral-soft" />;
      case 'Trees': return <Trees className="w-5 h-5 text-emerald-700" />;
      case 'HardHat': return <HardHat className="w-5 h-5 text-amber-900" />;
      case 'Truck': return <Truck className="w-5 h-5 text-teal-dark" />;
      default: return <AlertTriangle className="w-5 h-5 text-coral-soft" />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
          Step 1: Incident Categorization
        </span>
        <h3 className="text-base sm:text-lg font-bold text-forest-deep tracking-tight">
          Select Observed Environmental Non-Compliance
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Selecting a category automatically attaches relevant legal statutes and sets the responsible statutory body.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {INCIDENT_DEFINITIONS.map((item) => {
          const isSelected = civicFormData.incidentType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-mint-accent ${
                isSelected
                  ? 'border-mint-accent bg-mint-light/80 shadow-subtle ring-1 ring-mint-accent'
                  : 'border-mint-border/70 bg-white hover:border-mint-border hover:bg-surface-offwhite'
              }`}
              aria-pressed={isSelected}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-xl bg-surface-muted">
                    {getIcon(item.icon)}
                  </div>
                  {isSelected && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-forest-deep bg-mint-soft px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-mint-accent" />
                      <span>Selected</span>
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-xs sm:text-sm text-forest-deep leading-snug mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  {item.shortDesc}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] text-text-dim font-mono truncate">
                {item.legalStatute.split('&')[0]}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
