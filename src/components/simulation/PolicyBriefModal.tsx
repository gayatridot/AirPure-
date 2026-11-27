import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { generatePolicyBrief } from '../../services/simulatorEngine';
import { Sparkles, Copy, Download, CheckCircle2, ShieldAlert } from 'lucide-react';

interface PolicyBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PolicyBriefModal: React.FC<PolicyBriefModalProps> = ({ isOpen, onClose }) => {
  const { simulationResult, policyControls, selectedCity, showToast } = useApp();

  const brief = useMemo(() => {
    if (!simulationResult) return null;
    return generatePolicyBrief(selectedCity.name, simulationResult, policyControls);
  }, [simulationResult, policyControls, selectedCity]);

  if (!brief) return null;

  const fullText = `AIRPURE ENVIRONMENTAL POLICY BRIEF
Title: ${brief.title}
Date: ${brief.timestamp}
Airshed Context: ${brief.cityContext}

SCENARIO SUMMARY:
${brief.selectedScenarioSummary}

HIGHEST IMPACT INTERVENTION:
${brief.highestImpactIntervention}

CRITICAL ENFORCEMENT VULNERABILITIES:
${brief.criticalEnforcementVulnerabilities.map(v => `• ${v}`).join('\n')}

90-DAY STRATEGIC PRIORITIES:
${brief.strategicPriorities90Days.map(p => `• ${p}`).join('\n')}

HOUSEHOLD VS SYSTEMIC SYNERGY:
${brief.householdVsSystemicSynergy}

Generated via AirPure Systemic Governance Simulator (PromptVars Hackathon Challenge 6)`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullText);
    showToast('Policy brief copied to clipboard!', 'success');
  };

  const handleDownload = () => {
    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AirPure-PolicyBrief-${selectedCity.id}-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Policy brief downloaded as TXT file.', 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AirPure Executive Environmental Policy Brief"
      subtitle={`Algorithmic synthesis for municipal authorities and environmental departments in ${selectedCity.name}`}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        
        {/* Banner */}
        <div className="p-4 rounded-2xl bg-forest-deep text-white flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-mint-accent shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-mint-accent block mb-0.5">
              Structured Policy Assessment
            </span>
            <p className="text-white/80 leading-relaxed">
              Derived from the active parameters in the City Impact Lab. Evaluates trade-offs between capital interventions and institutional enforcement.
            </p>
          </div>
        </div>

        {/* Brief Sections */}
        <div className="space-y-4 text-xs">
          
          <div className="p-4 rounded-2xl bg-surface-offwhite border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block mb-1">
              Executive Scenario Evaluation
            </span>
            <p className="text-forest-deep font-medium leading-relaxed">
              {brief.selectedScenarioSummary}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-mint-light/60 border border-mint-border">
            <span className="text-[10px] font-bold uppercase tracking-wider text-forest-deep block mb-1">
              Leading Airshed Driver
            </span>
            <p className="text-forest-deep font-semibold leading-relaxed">
              {brief.highestImpactIntervention}
            </p>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-coral-soft block mb-2">
              Critical Implementation Vulnerabilities
            </span>
            <div className="space-y-2">
              {brief.criticalEnforcementVulnerabilities.map((v, i) => (
                <div key={i} className="p-3 rounded-xl bg-coral-light/60 border border-coral-soft/20 text-coral-soft font-medium flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block mb-2">
              Recommended 90-Day Implementation Priorities
            </span>
            <div className="space-y-2">
              {brief.strategicPriorities90Days.map((p, i) => (
                <div key={i} className="p-3 rounded-xl bg-surface-offwhite border border-slate-100 text-forest-deep font-medium flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mint-accent shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-offwhite border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim block mb-1">
              Household vs Systemic Governance Synergy
            </span>
            <p className="text-text-muted leading-relaxed">
              {brief.householdVsSystemicSynergy}
            </p>
          </div>

        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-mint-soft">
          <span className="text-[11px] text-text-dim font-mono">
            {brief.timestamp}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-mint-border bg-white text-forest-deep text-xs font-semibold hover:bg-mint-soft transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-mint-accent" />
              <span>Copy Full Brief</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card"
            >
              <Download className="w-3.5 h-3.5 text-mint-accent" />
              <span>Download (.TXT)</span>
            </button>
          </div>
        </div>

      </div>
    </Modal>
  );
};
