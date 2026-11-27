import React from 'react';
import { Wind, Shield, CheckCircle, ExternalLink, Leaf, Scale } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-mint-soft/80 bg-surface-white text-text-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-forest-deep flex items-center justify-center text-mint-accent">
                <Wind className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-forest-deep tracking-tight">
                Air<span className="text-mint-accent">Pure</span>
              </span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed max-w-md">
              A competition-grade urban air intelligence and civic accountability platform. Bridging personal exposure defense, scientific household routines, city-scale policy simulation, and formal citizen legal reporting.
            </p>
            <div className="flex items-center gap-4 text-xs font-medium text-forest-deep pt-2">
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-mint-accent" /> Climate Tech
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-mint-accent" /> Environmental Justice
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-mint-accent" /> Open Science
              </span>
            </div>
          </div>

          {/* Standards & Methodologies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest-deep">
              Standards &amp; Science
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 hover:text-forest-deep transition-colors">
                <CheckCircle className="w-3 h-3 text-mint-accent" />
                <span>CPCB Indian National AQI (NAQI 2014)</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-forest-deep transition-colors">
                <CheckCircle className="w-3 h-3 text-mint-accent" />
                <span>WHO 2021 Global Air Quality Guidelines</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-forest-deep transition-colors">
                <CheckCircle className="w-3 h-3 text-mint-accent" />
                <span>TERI / IIT Kanpur Source Apportionment</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-forest-deep transition-colors">
                <CheckCircle className="w-3 h-3 text-mint-accent" />
                <span>Air (Prevention &amp; Control) Act, 1981</span>
              </li>
            </ul>
          </div>

          {/* Official Portals & Verification */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest-deep">
              Official Indian Portals
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a 
                  href="https://app.cpcbccr.com/AQI_India/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 hover:text-forest-deep transition-colors"
                >
                  <span>CPCB Sameer Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-muted" />
                </a>
              </li>
              <li>
                <a 
                  href="https://rtionline.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 hover:text-forest-deep transition-colors"
                >
                  <span>RTI Online National Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-muted" />
                </a>
              </li>
              <li>
                <a 
                  href="https://greencleandelhi.delhi.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 hover:text-forest-deep transition-colors"
                >
                  <span>Green Delhi Civic Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-muted" />
                </a>
              </li>
              <li>
                <a 
                  href="https://open-meteo.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 hover:text-forest-deep transition-colors"
                >
                  <span>Open-Meteo Atmospheric API</span>
                  <ExternalLink className="w-3 h-3 text-slate-muted" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer & Bottom Bar */}
        <div className="pt-8 border-t border-mint-soft text-[11px] text-text-dim flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © 2026 AirPure Platform • Built for PromptVars Challenge 6: Urban Air Quality Assistant.
          </p>
          <p className="max-w-xl text-center md:text-right">
            Disclaimer: AirPure provides advisory guidance, scientific routines, and informational civic action templates. For emergency medical symptoms or statutory filings, consult healthcare professionals and certified official state portals.
          </p>
        </div>
      </div>
    </footer>
  );
};
