import React from 'react';
import { GOVERNANCE_PILLARS } from '../../services/simulatorEngine';
import { Factory, Flame, Trees, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const GovernanceInsight: React.FC = () => {
  const getIcon = (icon: string) => {
    switch (icon) {
      case 'Factory': return <Factory className="w-5 h-5 text-forest-deep" />;
      case 'Flame': return <Flame className="w-5 h-5 text-coral-soft" />;
      case 'Trees': return <Trees className="w-5 h-5 text-emerald-700" />;
      case 'ShieldCheck':
      default:
        return <ShieldCheck className="w-5 h-5 text-mint-accent" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
          Structural Architecture
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
          Why Systemic Action Matters
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Air is a shared fluid commons. Individual air purifiers only clean private rooms; structural governance cleans the air for everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GOVERNANCE_PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="rounded-3xl bg-white border border-mint-border/80 shadow-subtle hover-lift p-6 flex flex-col justify-between transition-all"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-surface-muted flex items-center justify-center mb-4">
                {getIcon(pillar.icon)}
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block mb-1">
                {pillar.subtitle}
              </span>
              <h4 className="font-bold text-base text-forest-deep leading-snug mb-3">
                {pillar.title}
              </h4>

              <div className="space-y-2 mb-4 text-xs">
                <div className="p-2.5 rounded-xl bg-surface-offwhite border border-slate-100">
                  <strong className="text-forest-deep font-semibold block text-[11px] mb-0.5">
                    The Governance Bottleneck:
                  </strong>
                  <p className="text-text-muted leading-relaxed">
                    {pillar.problem}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-mint-light/50 border border-mint-border">
                  <strong className="text-forest-deep font-semibold block text-[11px] mb-0.5">
                    The Systemic Lever:
                  </strong>
                  <p className="text-forest-deep font-medium leading-relaxed">
                    {pillar.systemicSolution}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-[11px] text-text-dim flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-mint-accent shrink-0" />
              <span className="font-medium">Target: {pillar.measurableMetric}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
