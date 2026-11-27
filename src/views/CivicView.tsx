import React from 'react';
import { IncidentSelector } from '../components/civic/IncidentSelector';
import { IncidentForm } from '../components/civic/IncidentForm';
import { ComplaintPreview } from '../components/civic/ComplaintPreview';

export const CivicView: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-mint-accent block">
          Civic Accountability Engine
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-forest-deep tracking-tight">
          Civic Pollution Reporter
        </h1>
        <p className="text-sm sm:text-base text-text-muted">
          Turn what you observe into a formal request for action.
        </p>
      </div>

      {/* 1. Incident Selection */}
      <section aria-label="Incident Type Selection">
        <IncidentSelector />
      </section>

      {/* 2. Details & Authority Form */}
      <section aria-label="Incident Observations Form">
        <IncidentForm />
      </section>

      {/* 3. Formal Complaint Letter Generation & RTI Export */}
      <section aria-label="Official Complaint Letter Preview">
        <ComplaintPreview />
      </section>

    </div>
  );
};
