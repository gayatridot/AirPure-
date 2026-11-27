import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { generateRtiTemplate } from '../../services/complaintEngine';
import { Copy, Download, ExternalLink, Info } from 'lucide-react';

interface RtiTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RtiTemplateModal: React.FC<RtiTemplateModalProps> = ({ isOpen, onClose }) => {
  const { civicFormData, showToast } = useApp();

  const rtiData = useMemo(() => {
    return generateRtiTemplate(civicFormData);
  }, [civicFormData]);

  const questionsList = rtiData.informationQuestions.map((q, idx) => `${idx + 1}. ${q}`).join('\n\n');

  const fullRtiText = `APPLICATION FOR OBTAINING INFORMATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005

REF CODE: ${rtiData.referenceNumber}
DATE: ${rtiData.date}

TO:
${rtiData.publicAuthority}

SUBJECT:
${rtiData.subject}

RESPECTED PUBLIC INFORMATION OFFICER,

I, the undersigned citizen of India, hereby request you to provide the following certified documents and information under Section 6(1) of the Right to Information Act, 2005:

PARTICULARS OF INFORMATION SOUGHT:
${questionsList}

APPLICATION FEE DETAILS:
${rtiData.depositFeeNote}

I state that the information sought does not fall within the exemptions specified under Section 8 or 9 of the RTI Act, 2005, and pertains strictly to public interest, ambient air quality protection, and citizen health.

Kindly furnish the requested information within the statutory timeframe of 30 days as mandated under Section 7(1) of the RTI Act, 2005.

APPLICANT DETAILS:
${rtiData.applicantPlaceholder}

*Generated via AirPure Civic Action Module — File via official portal: https://rtionline.gov.in`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullRtiText);
    showToast('RTI application copied to clipboard!', 'success');
  };

  const handleDownload = () => {
    const blob = new Blob([fullRtiText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AirPure-RTI-${rtiData.referenceNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('RTI template downloaded as .TXT file.', 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="RTI Act 2005 • Section 6(1) Information Request"
      subtitle="Structured statutory questionnaire to obtain certified inspection and emission logs"
      maxWidth="2xl"
    >
      <div className="space-y-6">
        
        {/* Informational Guidance Notice */}
        <div className="p-4 rounded-2xl bg-surface-offwhite border border-mint-border text-xs text-text-muted flex items-start gap-3">
          <Info className="w-5 h-5 text-mint-accent shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-forest-deep block mb-0.5">
              Statutory Transparency Note
            </span>
            <p className="leading-relaxed">
              Under Section 6(1) of the RTI Act, public authorities are legally obligated to provide certified inspection records, CEMS telemetry data, and show-cause orders within 30 days. You can submit this via <a href="https://rtionline.gov.in" target="_blank" rel="noopener noreferrer" className="text-mint-accent font-semibold underline inline-flex items-center gap-0.5">rtionline.gov.in <ExternalLink className="w-3 h-3 inline" /></a> or submit a physical postal request with a ₹10 court fee stamp.
            </p>
          </div>
        </div>

        {/* Text Representation */}
        <div className="p-5 rounded-2xl bg-white border border-mint-border/80 font-mono text-xs text-forest-deep leading-relaxed max-h-80 overflow-y-auto">
          <pre className="whitespace-pre-wrap selection:bg-mint-accent selection:text-forest-deep">
            {fullRtiText}
          </pre>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-mint-soft">
          <span className="text-[11px] text-text-dim font-mono">
            Fee: ₹10 prescribed under RTI Rules 2012
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-mint-border bg-white text-forest-deep text-xs font-semibold hover:bg-mint-soft transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-mint-accent" />
              <span>Copy RTI Text</span>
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
