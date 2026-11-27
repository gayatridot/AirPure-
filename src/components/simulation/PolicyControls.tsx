import React from 'react';
import { useApp } from '../../context/AppContext';
import { Factory, Flame, Trees, ShieldCheck } from 'lucide-react';

export const PolicyControls: React.FC = () => {
  const { policyControls, setPolicyControls, simulationResult } = useApp();

  const handleSliderChange = (key: 'industrialScrubbers' | 'zeroWasteBurning' | 'urbanForestBuffer', value: number) => {
    setPolicyControls(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleGovernanceToggle = () => {
    setPolicyControls(prev => ({
      ...prev,
      transparentGovernance: !prev.transparentGovernance
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
          Policy Levers
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-forest-deep tracking-tight">
          Systemic Regulatory &amp; Municipal Levers
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Adjust the enforcement intensity of each intervention. Real-time atmospheric impact recalculates instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Lever 1: Industrial Scrubbers & CEMS */}
        <div className="rounded-3xl bg-white border border-mint-border/80 shadow-subtle p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-forest-deep text-mint-accent">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-forest-deep">
                    Industrial Scrubbers &amp; CEMS
                  </h4>
                  <span className="text-[11px] text-text-dim">
                    Mandatory wet scrubbers &amp; Continuous Stack Audits
                  </span>
                </div>
              </div>

              <span className="text-lg font-extrabold font-mono text-forest-deep px-3 py-1 rounded-xl bg-mint-soft border border-mint-border">
                {policyControls.industrialScrubbers}%
              </span>
            </div>

            <p className="text-xs text-text-muted leading-relaxed my-3">
              Requires manufacturing facilities, brick kilns, and boilers to install operational wet scrubbers and publish unforgeable hourly stack telemetry to the public board.
            </p>
          </div>

          <div>
            <label htmlFor="industrial-slider" className="sr-only">
              Industrial Scrubbers Enforcement Percentage
            </label>
            <input
              id="industrial-slider"
              type="range"
              min="0"
              max="100"
              step="5"
              value={policyControls.industrialScrubbers}
              onChange={(e) => handleSliderChange('industrialScrubbers', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-mint-accent focus:outline-none focus:ring-2 focus:ring-mint-accent"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={policyControls.industrialScrubbers}
              aria-valuetext={`${policyControls.industrialScrubbers} percent enforcement`}
            />

            <div className="flex justify-between text-[11px] text-text-dim mt-2">
              <span>0% (Paper NOCs Only)</span>
              <span className="font-semibold text-forest-deep">
                Cut: {simulationResult?.interventions.industrialScrubbers.absoluteAqiReduction ?? 0} AQI pts
              </span>
              <span>100% (Full Telemetry)</span>
            </div>
          </div>
        </div>

        {/* Lever 2: Zero Waste Burning */}
        <div className="rounded-3xl bg-white border border-mint-border/80 shadow-subtle p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-coral-soft/10 text-coral-soft">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-forest-deep">
                    Zero Waste Burning &amp; Segregation
                  </h4>
                  <span className="text-[11px] text-text-dim">
                    Door-to-door municipal collection &amp; challan squads
                  </span>
                </div>
              </div>

              <span className="text-lg font-extrabold font-mono text-forest-deep px-3 py-1 rounded-xl bg-amber-soft border border-amber-200">
                {policyControls.zeroWasteBurning}%
              </span>
            </div>

            <p className="text-xs text-text-muted leading-relaxed my-3">
              Enforces 100% waste segregation at source, decentralized leaf composting pits, and penalizes roadside garbage smoldering under Solid Waste Management Rules 2016.
            </p>
          </div>

          <div>
            <label htmlFor="waste-slider" className="sr-only">
              Zero Waste Burning Compliance Percentage
            </label>
            <input
              id="waste-slider"
              type="range"
              min="0"
              max="100"
              step="5"
              value={policyControls.zeroWasteBurning}
              onChange={(e) => handleSliderChange('zeroWasteBurning', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-warm focus:outline-none focus:ring-2 focus:ring-mint-accent"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={policyControls.zeroWasteBurning}
              aria-valuetext={`${policyControls.zeroWasteBurning} percent compliance`}
            />

            <div className="flex justify-between text-[11px] text-text-dim mt-2">
              <span>0% (Rampant Smoldering)</span>
              <span className="font-semibold text-forest-deep">
                Cut: {simulationResult?.interventions.zeroWasteBurning.absoluteAqiReduction ?? 0} AQI pts
              </span>
              <span>100% (Zero Burn City)</span>
            </div>
          </div>
        </div>

        {/* Lever 3: Urban Forest Buffer */}
        <div className="rounded-3xl bg-white border border-mint-border/80 shadow-subtle p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800">
                  <Trees className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-forest-deep">
                    Urban Forest Buffer &amp; Green Belts
                  </h4>
                  <span className="text-[11px] text-text-dim">
                    Multi-tier Miyawaki bio-shields along transit arteries
                  </span>
                </div>
              </div>

              <span className="text-lg font-extrabold font-mono text-forest-deep px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200">
                {policyControls.urbanForestBuffer}%
              </span>
            </div>

            <p className="text-xs text-text-muted leading-relaxed my-3">
              Expands high-particulate-deposition native tree canopies (Peepal, Neem, Jamun) along freight highways to physically trap and filter resuspended dust.
            </p>
          </div>

          <div>
            <label htmlFor="forest-slider" className="sr-only">
              Urban Forest Buffer Target Percentage
            </label>
            <input
              id="forest-slider"
              type="range"
              min="0"
              max="100"
              step="5"
              value={policyControls.urbanForestBuffer}
              onChange={(e) => handleSliderChange('urbanForestBuffer', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none focus:ring-2 focus:ring-mint-accent"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={policyControls.urbanForestBuffer}
              aria-valuetext={`${policyControls.urbanForestBuffer} percent canopy`}
            />

            <div className="flex justify-between text-[11px] text-text-dim mt-2">
              <span>0% (Barren Asphalt)</span>
              <span className="font-semibold text-forest-deep">
                Cut: {simulationResult?.interventions.urbanForestBuffer.absoluteAqiReduction ?? 0} AQI pts
              </span>
              <span>100% (Dense Bio-Shield)</span>
            </div>
          </div>
        </div>

        {/* Lever 4: Transparent Anti-Corruption Governance Toggle */}
        <div className={`rounded-3xl border shadow-subtle p-6 flex flex-col justify-between transition-all ${
          policyControls.transparentGovernance
            ? 'bg-gradient-to-br from-mint-light to-white border-mint-accent'
            : 'bg-white border-slate-200'
        }`}>
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2.5">
                <div className={`p-2.5 rounded-2xl ${
                  policyControls.transparentGovernance ? 'bg-forest-deep text-mint-accent' : 'bg-slate-100 text-slate-500'
                }`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-forest-deep">
                    Governance &amp; Anti-Corruption Integrity
                  </h4>
                  <span className="text-[11px] text-text-dim">
                    The systemic multiplier for environmental regulation
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGovernanceToggle}
                className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-mint-accent ${
                  policyControls.transparentGovernance ? 'bg-forest-deep' : 'bg-slate-300'
                }`}
                role="switch"
                aria-checked={policyControls.transparentGovernance}
                aria-label="Toggle Transparent Governance"
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    policyControls.transparentGovernance ? 'translate-x-7' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-text-muted leading-relaxed my-3">
              {policyControls.transparentGovernance ? (
                <strong className="text-forest-deep">
                  Strict &amp; Transparent Enforcement Active: Automated inspector rotation, public CEMS logs, and whistleblower protection ensure 100% of policy orders are executed without bribery.
                </strong>
              ) : (
                <span className="text-text-muted">
                  Weak / Compromised Governance: Regulatory capture and delayed notices degrade real-world field efficacy by ~45%, as polluters secretly bypass scrubbers at night.
                </span>
              )}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="font-bold text-text-dim uppercase">Efficacy Multiplier</span>
            <span className={`font-mono font-bold ${policyControls.transparentGovernance ? 'text-forest-deep' : 'text-coral-soft'}`}>
              {policyControls.transparentGovernance ? '1.0x (Full Realized Power)' : '0.55x (45% Governance Leakage)'}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
