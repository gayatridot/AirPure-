import React from 'react';
import { useApp } from '../context/AppContext';
import { HeroAqiPanel } from '../components/overview/HeroAqiPanel';
import { PollutantCard } from '../components/overview/PollutantCard';
import { HourlyTrendChart } from '../components/overview/HourlyTrendChart';
import { NextBestAction } from '../components/overview/NextBestAction';
import { FeatureEntryCards } from '../components/overview/FeatureEntryCards';

export const OverviewView: React.FC = () => {
  const { airData } = useApp();

  return (
    <div className="space-y-10 animate-in fade-in duration-300">
      
      {/* 1. Hero Section: "Today's Air. Your Next Move." */}
      <section aria-label="Hero Air Quality Status">
        <HeroAqiPanel />
      </section>

      {/* 2. Your Next Best Action Panel */}
      <section aria-label="Immediate Recommendation">
        <NextBestAction />
      </section>

      {/* 3. Hourly Air Trend Chart */}
      {airData && (
        <section aria-label="24-Hour Air Quality Forecast">
          <HourlyTrendChart hourlyData={airData.hourlyForecast} />
        </section>
      )}

      {/* 4. Pollutant Indicator Cards Grid */}
      <section aria-label="Core Atmospheric Pollutants" className="space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Speciated Atmospheric Chemistry
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
            Key Air Contaminants &amp; Toxicological Indices
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Real-time concentration measurements mapped against National Ambient Air Quality Standards (NAAQS) and WHO guidelines.
          </p>
        </div>

        {airData && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(airData.pollutants).map((pollutant) => (
              <PollutantCard key={pollutant.code} pollutant={pollutant} />
            ))}
          </div>
        )}
      </section>

      {/* 5. Feature Entry Cards (3 Navigation Cards) */}
      <section aria-label="Explore Capabilities" className="space-y-4 pt-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Multi-Tier Capabilities
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
            From Individual Survival to Systemic Reform
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            AirPure combines microenvironment household defense, city-level policy simulation, and statutory citizen accountability.
          </p>
        </div>

        <FeatureEntryCards />
      </section>

    </div>
  );
};
