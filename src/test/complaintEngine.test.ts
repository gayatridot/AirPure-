import { describe, it, expect } from 'vitest';
import { generateFormalComplaint, generateRtiTemplate, sanitizeInput } from '../services/complaintEngine';
import { CivicReportFormData } from '../types/civic';

describe('complaintEngine - Civic & Legal Document Drafting', () => {
  const mockFormData: CivicReportFormData = {
    incidentType: 'industrial_smoke',
    city: 'Delhi NCR',
    locality: 'Anand Vihar',
    landmark: 'Near Bus Terminal',
    dateObserved: '2026-11-26',
    timeObserved: '08:00',
    detailedDescription: 'Persistent dark toxic emissions without scrubber operation',
    evidenceNotes: 'Photographic evidence retained on mobile',
    authority: 'SPCB',
    requestType: 'URGENT_INSPECTION',
    citizenName: 'Dev Sharma',
    citizenContact: 'dev@example.com',
    citizenAddress: 'Anand Vihar Colony',
  };

  it('sanitizes input strings from malicious HTML tags', () => {
    const malicious = '<script>alert("hack")</script>Factory Smoke';
    expect(sanitizeInput(malicious)).toBe('scriptalert("hack")/scriptFactory Smoke');
    expect(sanitizeInput('   <b>Cleaned Text</b>   ')).toBe('bCleaned Text/b');
    expect(sanitizeInput('Normal Text Without Tags')).toBe('Normal Text Without Tags');
  });

  it('generates a formal complaint citing Air Act 1981 and BNSS 2023', () => {
    const letter = generateFormalComplaint(mockFormData);

    expect(letter.referenceNumber).toContain('AP-CIVIC');
    expect(letter.subject).toContain('FORMAL COMPLAINT');
    expect(letter.legalStatutesCited.some(s => s.includes('Air (Prevention and Control of Pollution) Act'))).toBe(true);
    expect(letter.legalStatutesCited.some(s => s.includes('Bharatiya Nagarik Suraksha Sanhita, 2023'))).toBe(true);
    expect(letter.recipientAuthority).toContain('State Pollution Control Board');
    expect(letter.signatoryPlaceholder).toContain('Dev Sharma');
    expect(letter.signatoryPlaceholder).toContain('dev@example.com');
  });

  it('formats complaint correctly when citizen details are blank', () => {
    const anonymousForm: CivicReportFormData = {
      ...mockFormData,
      citizenName: '',
      citizenContact: '',
      citizenAddress: '',
    };
    const letter = generateFormalComplaint(anonymousForm);
    expect(letter.signatoryPlaceholder).toContain('[Citizen Name / Resident Welfare Association]');
  });

  it('routes correctly to Municipal authority for open waste burning', () => {
    const burningForm: CivicReportFormData = {
      ...mockFormData,
      incidentType: 'open_waste_burning',
      authority: 'MUNICIPAL',
    };
    const letter = generateFormalComplaint(burningForm);
    expect(letter.recipientAuthority).toContain('Municipal Corporation');
    expect(letter.legalStatutesCited.some(s => s.includes('Solid Waste Management Rules'))).toBe(true);
  });

  it('generates a valid RTI Section 6(1) template', () => {
    const rti = generateRtiTemplate(mockFormData);

    expect(rti.subject).toContain('Section 6(1) of the Right to Information Act, 2005');
    expect(rti.informationQuestions.length).toBe(5);
    expect(rti.depositFeeNote).toContain('₹10');
    expect(rti.applicantPlaceholder).toContain('Dev Sharma');
  });
});
