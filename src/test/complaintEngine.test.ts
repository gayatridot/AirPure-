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
  });

  it('generates a formal complaint citing Air Act 1981', () => {
    const letter = generateFormalComplaint(mockFormData);

    expect(letter.referenceNumber).toContain('AP-CIVIC');
    expect(letter.subject).toContain('FORMAL COMPLAINT');
    expect(letter.legalStatutesCited.some(s => s.includes('Air (Prevention and Control of Pollution) Act'))).toBe(true);
    expect(letter.recipientAuthority).toContain('State Pollution Control Board');
  });

  it('generates a valid RTI Section 6(1) template', () => {
    const rti = generateRtiTemplate(mockFormData);

    expect(rti.subject).toContain('Section 6(1) of the Right to Information Act, 2005');
    expect(rti.informationQuestions.length).toBeGreaterThanOrEqual(4);
    expect(rti.depositFeeNote).toContain('₹10');
  });
});
