import React from 'react';
import { useApp } from '../../context/AppContext';
import { CalendarCheck, Building2, FileText, ArrowRight } from 'lucide-react';

export const FeatureEntryCards: React.FC = () => {
  const { setActiveTab } = useApp();

  const cards = [
    {
      id: 'plan' as const,
      title: 'Your Daily Air Plan',
      tag: 'Household Intelligence',
      description: 'Personalized exposure timelines, boundary-layer ventilation timing, safe DIY filtration, and quantitative sustainable swaps.',
      icon: CalendarCheck,
      badge: 'Personal Defense',
      color: 'border-mint-border hover:border-mint-accent',
      accentColor: 'text-mint-accent',
      bgGlow: 'bg-mint-soft/40',
      actionText: 'Customize Daily Schedule',
    },
    {
      id: 'simulation' as const,
      title: 'City Impact Lab',
      tag: 'Systemic Governance Simulator',
      description: 'Simulate the impact of industrial CEMS scrubbers, zero waste burning, green canopy buffers, and anti-corruption oversight.',
      icon: Building2,
      badge: 'Systemic Scale',
      color: 'border-mint-border hover:border-mint-accent',
      accentColor: 'text-forest-deep',
      bgGlow: 'bg-emerald-50',
      actionText: 'Launch Policy Simulator',
    },
    {
      id: 'civic' as const,
      title: 'Civic Pollution Reporter',
      tag: 'Accountable Action',
      description: 'Convert real-world pollution observations into formal legal complaints under Air Act 1981 and RTI Section 6(1) audit letters.',
      icon: FileText,
      badge: 'Civic Power',
      color: 'border-mint-border hover:border-mint-accent',
      accentColor: 'text-amber-warm',
      bgGlow: 'bg-amber-soft/40',
      actionText: 'Draft Formal Complaint',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.id}
            onClick={() => setActiveTab(c.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setActiveTab(c.id);
              }
            }}
            className={`group relative overflow-hidden rounded-3xl bg-white border ${c.color} shadow-card hover-lift p-6 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-mint-accent transition-all`}
          >
            {/* Background subtle tint */}
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full ${c.bgGlow} blur-2xl -mr-10 -mt-10 pointer-events-none group-hover:scale-125 transition-transform`} />

            <div>
              {/* Header: Icon & Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-forest-deep flex items-center justify-center text-mint-accent shadow-card group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface-muted text-forest-deep border border-mint-border/50">
                  {c.badge}
                </span>
              </div>

              {/* Title & Tag */}
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block mb-1">
                {c.tag}
              </span>
              <h3 className="text-lg font-bold text-forest-deep tracking-tight mb-2 group-hover:text-mint-accent transition-colors">
                {c.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-text-muted leading-relaxed mb-6">
                {c.description}
              </p>
            </div>

            {/* Action Link */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-forest-deep group-hover:text-mint-accent transition-colors">
              <span>{c.actionText}</span>
              <ArrowRight className="w-4 h-4 text-mint-accent group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
