import React from 'react';
import { useApp } from '../context/AppContext';
import { UserContextForm } from '../components/household/UserContextForm';
import { RoutineTimeline } from '../components/household/RoutineTimeline';
import { IndoorToolkit } from '../components/household/IndoorToolkit';
import { SustainableSwaps } from '../components/household/SustainableSwaps';

export const PlanView: React.FC = () => {
  const { currentPlan, selectedCity } = useApp();

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-mint-accent block">
          Household Intelligence
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-forest-deep tracking-tight">
          Your Daily Air Plan
        </h1>
        <p className="text-sm sm:text-base text-text-muted">
          Small changes. Smarter timing. Cleaner breathing decisions.
        </p>
      </div>

      {/* 1. User Context Panel */}
      <section aria-label="Personalization Settings">
        <UserContextForm />
      </section>

      {/* 2. AI Routine Timeline */}
      {currentPlan && (
        <section aria-label="Diurnal Timeline Schedule">
          <RoutineTimeline
            timeline={currentPlan.timeline}
            cityName={selectedCity.name}
            isAiGenerated={currentPlan.isAiGenerated}
          />
        </section>
      )}

      {/* 3. Indoor Air Toolkit */}
      <section aria-label="Cleaner Air Zone Toolkit">
        <IndoorToolkit />
      </section>

      {/* 4. Sustainable Swaps */}
      {currentPlan && (
        <section aria-label="Sustainable Everyday Swaps">
          <SustainableSwaps swaps={currentPlan.swaps} />
        </section>
      )}

    </div>
  );
};
