import React from 'react';
import { useApp } from '../../context/AppContext';
import { AUTHORITY_DIRECTORY, REQUEST_DESCRIPTIONS } from '../../services/complaintEngine';
import { Camera, Shield, HelpCircle } from 'lucide-react';

export const IncidentForm: React.FC = () => {
  const { civicFormData, setCivicFormData } = useApp();

  const handleInputChange = (field: string, value: string) => {
    setCivicFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="rounded-3xl bg-white border border-mint-border/80 shadow-card p-6 sm:p-8 space-y-6">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-text-dim block">
          Step 2: Incident Evidence &amp; Jurisdiction
        </span>
        <h3 className="text-base sm:text-lg font-bold text-forest-deep tracking-tight">
          Ground Details &amp; Authority Routing
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Provide precise landmarks and date details to satisfy regulatory verification standards.
        </p>
      </div>

      <div className="space-y-4 text-xs">
        
        {/* Row 1: City & Locality */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="incident-city" className="block text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
              City / Urban District *
            </label>
            <div className="relative">
              <input
                id="incident-city"
                type="text"
                required
                value={civicFormData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="e.g. Delhi NCR, Mumbai, Nashik"
                className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="incident-locality" className="block text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
              Locality / Ward / Industrial Area *
            </label>
            <input
              id="incident-locality"
              type="text"
              required
              value={civicFormData.locality}
              onChange={(e) => handleInputChange('locality', e.target.value)}
              placeholder="e.g. Anand Vihar Industrial Area Sector 4"
              className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            />
          </div>
        </div>

        {/* Specific Landmark */}
        <div>
          <label htmlFor="incident-landmark" className="block text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
            Specific Landmark or GPS Cross-Street
          </label>
          <input
            id="incident-landmark"
            type="text"
            value={civicFormData.landmark}
            onChange={(e) => handleInputChange('landmark', e.target.value)}
            placeholder="e.g. Opposite Municipal Gate 2, near drainage culvert"
            className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
          />
        </div>

        {/* Row 2: Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="incident-date" className="block text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
              Date Observed *
            </label>
            <input
              id="incident-date"
              type="date"
              required
              value={civicFormData.dateObserved}
              onChange={(e) => handleInputChange('dateObserved', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            />
          </div>

          <div>
            <label htmlFor="incident-time" className="block text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
              Approximate Time Observed
            </label>
            <input
              id="incident-time"
              type="time"
              value={civicFormData.timeObserved}
              onChange={(e) => handleInputChange('timeObserved', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            />
          </div>
        </div>

        {/* Detailed Observation Description */}
        <div>
          <label htmlFor="incident-description" className="block text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
            Detailed Incident Description &amp; Visual Appearance *
          </label>
          <textarea
            id="incident-description"
            rows={3}
            required
            value={civicFormData.detailedDescription}
            onChange={(e) => handleInputChange('detailedDescription', e.target.value)}
            placeholder="Describe plume color, odor, density, duration, and proximity to residential habitations..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent resize-none"
          />
        </div>

        {/* Evidence Description */}
        <div>
          <label htmlFor="incident-evidence" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
            <Camera className="w-3.5 h-3.5 text-mint-accent" />
            <span>Documented Photographic / Video Evidence</span>
          </label>
          <input
            id="incident-evidence"
            type="text"
            value={civicFormData.evidenceNotes}
            onChange={(e) => handleInputChange('evidenceNotes', e.target.value)}
            placeholder="e.g. 2 geotagged JPEG photos and 30-second video clip archived locally on phone"
            className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
          />
        </div>

        {/* Row 3: Authority Routing & Request Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label htmlFor="incident-authority" className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
              <Shield className="w-3.5 h-3.5 text-mint-accent" />
              <span>Target Statutory Authority</span>
            </label>
            <select
              id="incident-authority"
              value={civicFormData.authority}
              onChange={(e) => handleInputChange('authority', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            >
              {Object.entries(AUTHORITY_DIRECTORY).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.name.split('(')[0]}
                </option>
              ))}
            </select>
            <span className="text-[10px] text-text-dim block mt-1">
              Jurisdiction: {AUTHORITY_DIRECTORY[civicFormData.authority].jurisdiction}
            </span>
          </div>

          <div>
            <label htmlFor="incident-request" className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-forest-deep mb-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-mint-accent" />
              <span>Statutory Action Requested</span>
            </label>
            <select
              id="incident-request"
              value={civicFormData.requestType}
              onChange={(e) => handleInputChange('requestType', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            >
              {Object.entries(REQUEST_DESCRIPTIONS).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.title} ({val.days} Days Notice)
                </option>
              ))}
            </select>
            <span className="text-[10px] text-text-dim block mt-1">
              Target Turnaround: {REQUEST_DESCRIPTIONS[civicFormData.requestType].days} Statutory Days
            </span>
          </div>
        </div>

        {/* Citizen Info (Optional / Pseudonymous) */}
        <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="incident-citizen-name" className="block text-[11px] font-bold uppercase tracking-wider text-text-dim mb-1.5">
              Complainant / RWA Name (Optional)
            </label>
            <input
              id="incident-citizen-name"
              type="text"
              value={civicFormData.citizenName}
              onChange={(e) => handleInputChange('citizenName', e.target.value)}
              placeholder="e.g. Concerned Resident / Local RWA"
              className="w-full px-3.5 py-2 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            />
          </div>

          <div>
            <label htmlFor="incident-citizen-contact" className="block text-[11px] font-bold uppercase tracking-wider text-text-dim mb-1.5">
              Contact Email / Phone for Notice Receipt (Optional)
            </label>
            <input
              id="incident-citizen-contact"
              type="text"
              value={civicFormData.citizenContact}
              onChange={(e) => handleInputChange('citizenContact', e.target.value)}
              placeholder="e.g. resident@example.com / +91 98..."
              className="w-full px-3.5 py-2 rounded-xl border border-mint-border bg-surface-offwhite text-forest-deep font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-accent"
            />
          </div>
        </div>

      </div>
    </div>
  );
};
