import React, { useState } from 'react';
import { RoutineTimelineItem } from '../../types/plan';
import { Sun, CloudSun, Moon, CheckSquare, Square, Clock, Sparkles } from 'lucide-react';

interface RoutineTimelineProps {
  timeline: RoutineTimelineItem[];
  cityName: string;
  isAiGenerated?: boolean;
}

export const RoutineTimeline: React.FC<RoutineTimelineProps> = ({ timeline, cityName, isAiGenerated }) => {
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  const toggleAction = (key: string) => {
    setCompletedActions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getPeriodIcon = (period: string) => {
    switch (period) {
      case 'Morning':
        return <Sun className="w-5 h-5 text-amber-warm" />;
      case 'Afternoon':
        return <CloudSun className="w-5 h-5 text-mint-accent" />;
      case 'Evening':
      default:
        return <Moon className="w-5 h-5 text-teal-dark" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Essential':
        return 'bg-coral-light text-coral-soft border-coral-soft/30 font-bold';
      case 'Cautionary':
        return 'bg-amber-soft text-amber-900 border-amber-300 font-semibold';
      case 'Recommended':
      default:
        return 'bg-mint-soft text-forest-deep border-mint-border font-semibold';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Timeline Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Timed Breathing Strategy
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
            Diurnal Exposure Schedule for {cityName}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-mint-border text-forest-deep shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-mint-accent" />
            <span>{isAiGenerated ? 'Gemini AI Augmented' : 'Deterministic Atmospheric Physics Engine'}</span>
          </span>
        </div>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-mint-border/80 space-y-8">
        {timeline.map((slot, index) => {
          return (
            <div key={index} className="relative group">
              
              {/* Timeline Node Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-10 h-10 rounded-2xl bg-white border-2 border-mint-accent shadow-subtle flex items-center justify-center transition-transform group-hover:scale-110">
                {getPeriodIcon(slot.period)}
              </div>

              {/* Slot Card */}
              <div className="rounded-3xl bg-white border border-mint-border shadow-card hover-lift p-6 transition-all">
                
                {/* Slot Top Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-forest-deep">
                      {slot.period}
                    </span>
                    <span className="text-text-dim">•</span>
                    <span className="text-xs font-mono font-medium text-text-muted flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-mint-accent" />
                      <span>{slot.timeWindow}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-surface-muted text-text-dim">
                      {slot.indoorOutdoor} Action
                    </span>
                    <span className={`text-[10px] uppercase px-2.5 py-0.5 rounded-full border ${getPriorityBadge(slot.priority)}`}>
                      {slot.priority}
                    </span>
                  </div>
                </div>

                {/* Slot Title & Rationale */}
                <h4 className="text-base sm:text-lg font-bold text-forest-deep leading-snug mb-2">
                  {slot.title}
                </h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4">
                  {slot.summary}
                </p>

                {/* Interactive Checklist Actions */}
                <div className="space-y-2.5 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
                    Actionable Routine Checklist
                  </span>
                  {slot.actions.map((act, actIdx) => {
                    const key = `${slot.period}-${actIdx}`;
                    const isChecked = !!completedActions[key];

                    return (
                      <div
                        key={actIdx}
                        onClick={() => toggleAction(key)}
                        role="checkbox"
                        aria-checked={isChecked}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === ' ' || e.key === 'Enter') {
                            toggleAction(key);
                          }
                        }}
                        className={`flex items-start gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-mint-soft/50 border-mint-border text-text-muted line-through'
                            : 'bg-surface-offwhite border-slate-100 text-forest-deep hover:bg-white hover:border-mint-border'
                        }`}
                      >
                        <button
                          type="button"
                          className="mt-0.5 text-mint-accent focus:outline-none"
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-forest-deep" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-muted" />
                          )}
                        </button>
                        <span className="text-xs font-medium leading-relaxed">
                          {act}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Scientific Data Basis Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-text-dim">
                  <span className="font-mono">
                    Basis: {slot.dataBasis}
                  </span>
                  <span className="text-mint-accent font-semibold hidden sm:inline">
                    Continuous Calibration
                  </span>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
