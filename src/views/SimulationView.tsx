import React from 'react';
import { BaselineCard } from '../components/simulation/BaselineCard';
import { PolicyControls } from '../components/simulation/PolicyControls';
import { ScenarioChart } from '../components/simulation/ScenarioChart';
import { GovernanceInsight } from '../components/simulation/GovernanceInsight';

export const SimulationView: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-mint-accent block">
          Civic &amp; Urban Policy Simulator
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-forest-deep tracking-tight">
          City Impact Lab
        </h1>
        <p className="text-sm sm:text-base text-text-muted">
          Individual action matters. Systemic change scales it.
        </p>
      </div>

      {/* 1. Baseline & Projected Overview Card */}
      <section aria-label="Simulation Scenario Overview">
        <BaselineCard />
      </section>

      {/* 2. Interactive Policy Controls Workspace */}
      <section aria-label="Regulatory Policy Levers">
        <PolicyControls />
      </section>

      {/* 3. Scenario Impact Visualization & Public Health Dividends */}
      <section aria-label="Scenario Impact & Mortality Reduction">
        <ScenarioChart />
      </section>

      {/* 4. Governance Insight Section */}
      <section aria-label="Governance Architecture">
        <GovernanceInsight />
      </section>

    </div>
  );
};
