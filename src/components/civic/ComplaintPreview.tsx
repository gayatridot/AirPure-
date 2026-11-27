import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { generateFormalComplaint } from '../../services/complaintEngine';
import { RtiTemplateModal } from './RtiTemplateModal';
import { 
  Copy, 
  Download, 
  RotateCcw, 
  Edit3, 
  Check, 
  Scale
} from 'lucide-react';

export const ComplaintPreview: React.FC = () => {
  const { civicFormData, setCivicFormData, showToast } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [isRtiOpen, setIsRtiOpen] = useState(false);

  // Generate structured letter from current form state
  const complaintData = useMemo(() => {
    return generateFormalComplaint(civicFormData);
  }, [civicFormData]);

  // Formatted string representation
  const defaultLetterText = useMemo(() => {
    const statutes = complaintData.legalStatutesCited.map(s => `  • ${s}`).join('\n');
    const bodies = complaintData.bodySections.map(b => `${b.heading ? `${b.heading}\n` : ''}${b.text}`).join('\n\n');
    const demands = complaintData.demandedActions.map(d => `  1. ${d}`).join('\n');

    return `REF: ${complaintData.referenceNumber}
DATE: ${complaintData.date}

TO:
${complaintData.recipientDesignation}
${complaintData.recipientAuthority}
${complaintData.recipientAddress}

SUBJECT:
${complaintData.subject}

LEGAL STATUTES CITED:
${statutes}

${complaintData.salutation}

${bodies}

DEMANDED STATUTORY REMEDIES:
${demands}

STATUTORY NOTICE PERIOD:
As per standard administrative grievance protocols, the complainant expects a written acknowledgment and Action-Taken Report (ATR) within ${complaintData.statutoryDeadlineDays} days.

Yours sincerely,

____________________________________
${complaintData.signatoryPlaceholder}`;
  }, [complaintData]);

  const [customText, setCustomText] = useState(defaultLetterText);

  // Synchronize when complaintData changes (unless user is actively typing in edit mode)
  useEffect(() => {
    if (!isEditing) {
      setCustomText(defaultLetterText);
    }
  }, [defaultLetterText, isEditing]);

  const handleCopy = () => {
    navigator.clipboard.writeText(customText);
    showToast('Formal complaint letter copied to clipboard!', 'success');
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([customText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AirPure-Complaint-${complaintData.referenceNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Complaint letter downloaded as .TXT file.', 'success');
  };

  const handleReset = () => {
    setCivicFormData({
      incidentType: 'industrial_smoke',
      city: 'Delhi NCR',
      locality: '',
      landmark: '',
      dateObserved: new Date().toISOString().split('T')[0],
      timeObserved: '08:00',
      detailedDescription: '',
      evidenceNotes: '',
      authority: 'SPCB',
      requestType: 'URGENT_INSPECTION',
      citizenName: '',
      citizenContact: '',
      citizenAddress: '',
    });
    setIsEditing(false);
    showToast('Form and letter cleared to blank template.', 'info');
  };

  return (
    <div className="rounded-3xl bg-white border border-mint-border/80 shadow-card p-6 sm:p-8 space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-mint-soft">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
            Step 3: Formal Legal Document Generation
          </span>
          <h3 className="text-base sm:text-lg font-bold text-forest-deep tracking-tight">
            Generated Official Complaint Letter
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Cites verified provisions under the Air Act 1981 and CrPC 133. Fully editable prior to export.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsRtiOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-mint-border bg-mint-soft text-forest-deep text-xs font-semibold hover:bg-mint-light transition-colors"
          >
            <Scale className="w-3.5 h-3.5 text-mint-accent" />
            <span>Generate RTI Letter</span>
          </button>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
              isEditing
                ? 'bg-forest-deep text-white border-forest-deep'
                : 'border-mint-border text-forest-deep hover:bg-mint-soft'
            }`}
          >
            {isEditing ? <Check className="w-3.5 h-3.5 text-mint-accent" /> : <Edit3 className="w-3.5 h-3.5 text-mint-accent" />}
            <span>{isEditing ? 'Done Editing' : 'Edit Letter'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-mint-border text-forest-deep text-xs font-semibold hover:bg-mint-soft transition-colors"
          >
            <Copy className="w-3.5 h-3.5 text-mint-accent" />
            <span>Copy</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card"
          >
            <Download className="w-3.5 h-3.5 text-mint-accent" />
            <span>Download TXT</span>
          </button>
        </div>
      </div>

      {/* Letter Presentation Box */}
      <div className="p-5 sm:p-7 rounded-2xl bg-surface-offwhite border border-mint-border font-mono text-xs text-forest-deep leading-relaxed relative">
        
        {/* Watermark / Badge */}
        <div className="absolute top-4 right-4 text-[10px] uppercase font-bold text-text-dim px-2 py-0.5 rounded bg-white border border-mint-border/60 select-none">
          Draft Letter • Ref: {complaintData.referenceNumber}
        </div>

        {isEditing ? (
          <textarea
            rows={18}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="w-full bg-white p-4 rounded-xl border border-mint-accent font-mono text-xs text-forest-deep leading-relaxed focus:outline-none resize-y"
            aria-label="Editable Complaint Letter Text"
          />
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-xs text-forest-deep overflow-x-auto selection:bg-mint-accent selection:text-forest-deep">
            {customText}
          </pre>
        )}
      </div>

      {/* Bottom Guidance & Reset */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 text-xs text-text-dim">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-mint-accent" />
          <span>Copy and paste this letter into your state portal (e.g., CPCB Sameer App, DPCC or MPCB grievance cell).</span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="text-xs text-coral-soft hover:underline font-semibold flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Form</span>
        </button>
      </div>

      {/* RTI Template Modal */}
      {isRtiOpen && (
        <RtiTemplateModal
          isOpen={isRtiOpen}
          onClose={() => setIsRtiOpen(false)}
        />
      )}

    </div>
  );
};
