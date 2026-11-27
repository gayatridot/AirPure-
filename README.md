# AirPure — Multi-Tier Urban Air Quality & Civic Action Assistant
### Challenge 6: Urban Air Quality Assistant | PromptVars Hackathon

> **"Breathe Smarter. Act Together."**
> A premium urban air intelligence platform combining personal exposure awareness, practical household guidance, city-level systemic simulation, and civic accountability.

---

## 🌿 Product Vision & Architecture

AirPure bridges three critical tiers that generic dashboards fail to address:
1. **Immediate Exposure Awareness & Action**: What is the air quality right now, what is causing it, and what is the single next best move?
2. **Household Adaptation**: Practical microenvironment guidance, planetary boundary layer ventilation timing, safe DIY filtration, and documented sustainable swaps.
3. **Systemic Governance & Civic Power**: Simulating city-scale policy reforms (industrial CEMS scrubbers, zero waste burning, green bio-shields, anti-corruption enforcement) and generating formal legal complaints under the **Air Act, 1981** and **RTI Act, 2005**.

---

## 🎨 Design System

AirPure follows a modern climate-tech editorial aesthetic:
- **Deep Forest**: `#102A2A` (Dominant structural tone)
- **Forest Green**: `#163C3A` (Sub-hero contrast)
- **Dark Teal**: `#173E46` (Accent container)
- **Mint Accent**: `#36C9A0` (Active indicators & positive states)
- **Soft Mint**: `#E7F4EF` (Background highlights)
- **Off-white Background**: `#F7FAF8` (Primary viewport canvas)
- **Warm Amber**: `#F2B45B` (Moderate risk & caution)
- **Soft Coral**: `#E56B65` (Elevated risk & pollution spikes)
- **Dark Text**: `#17302D` (High-contrast typography)

---

## 🚀 Core Modules & Features

### 1. Overview Page ("Today's Air. Your Next Move.")
- **Dark Forest Hero Panel**: Displays real-time AQI with dual methodology support (**CPCB Indian NAQI** and **US EPA AQI**), dominant pollutant indicator, live station sync, and subtle atmospheric airflow lines.
- **Speciated Pollutant Cards**: Detailed breakdown for **PM2.5, PM10, NO2, CO, SO2, and O3** with CPCB NAAQS safe limits, WHO 2021 benchmarks, and expandable source/toxicology cards.
- **24-Hour Diurnal Forecast**: Interactive SVG chart depicting diurnal boundary layer variations (morning ground inversion vs. midday convective dispersion), with an accessible screen-reader table view.
- **Your Next Best Action**: Deterministic decision engine providing personalized guidance, time windows, and N95 masking directives.
- **Interactive Feature Cards**: Seamless one-click transitions to the other core modules.

### 2. Household Experience ("My Air Plan")
- **Context Profile**: Tailored to sensitive households (Children, Elderly/Respiratory, Commuters, WFH), transport modes, and cooking fuels.
- **Diurnal Timeline Schedule**: Morning, Afternoon, and Evening schedules with interactive check-off checklists and scientific rationale.
- **Indoor Air Toolkit ("Make your home a cleaner-air zone")**:
  - Solar convective ventilation timing.
  - Low-cost Corsi-Rosenthal DIY box filter assembly with motor thermal fuse safety warnings.
  - Kitchen source control and cooking exhaust protocols.
  - Incense and mosquito coil smoke elimination.
  - Realistic indoor plant caveats (NASA chamber studies vs. residential air changes).
- **Everyday Swaps**: Documented carbon and particulate savings (e.g., solo car to metro, biomass to induction) with explicit IPCC mathematical assumptions and INR cost deltas.

### 3. City Impact Lab (Systemic Governance Simulator)
- **Scientific Source Apportionment**: Based on peer-reviewed CPCB/TERI/IIT Kanpur urban emission matrices.
- **4 Interactive Policy Levers**:
  1. *Industrial Scrubbers & Continuous CEMS Audits* (0–100%)
  2. *Zero Open-Waste Burning & Municipal Segregation* (0–100%)
  3. *Urban Forest Buffer & High-Deposition Green Belts* (0–100%)
  4. *Corruption-Free Leadership & Transparent Enforcement* (Toggle with 1.0x vs 0.55x enforcement multiplier)
- **Real-Time Recalculation**: Live AQI delta, policy rigor score, contribution breakdown bar, and estimated annual premature deaths averted.
- **AI Policy Brief**: Generates structured executive briefs ready to copy or download as `.txt`.

### 4. Civic Pollution Reporter (Civic Accountability Engine)
- **Incident Categorization**: Industrial emissions, open garbage burning, illegal tree felling, construction dust, vehicular pollution.
- **Jurisdictional Routing**: SPCB/DPCC/MPCB, CPCB, Municipal Corporation, Forest Department, Traffic Police.
- **Formal Complaint Generator**: Creates structured legal letters citing **Section 21 of the Air Act 1981**, **CrPC Section 133**, and **Article 21 of the Constitution of India**.
- **RTI Information Request Generator**: Creates statutory questionnaires under **Section 6(1) of the RTI Act, 2005** requesting certified CEMS telemetry logs and Consent to Operate (CTO) records.
- **Editable & Exportable**: In-place editing, one-click clipboard copying, and `.txt` file downloading.

---

## 🛠️ Technology Stack & Rigor

- **Frontend Framework**: React 19+ with Vite & Strict TypeScript.
- **Styling**: Tailwind CSS with custom environmental design tokens.
- **Icons**: Lucide React.
- **Testing**: Vitest + React Testing Library + JSDOM.
- **Linter**: Oxlint.
- **Live Atmospheric Telemetry**: Real-time Open-Meteo Air Quality & Weather API with resilient calibrated fallbacks for Indian cities (Delhi NCR, Mumbai, Nashik, Bengaluru).
- **Zero-Key Deterministic Guarantee**: Works 100% offline out-of-the-box, with optional Google Gemini API key configuration for enhanced generative policy synthesis.

---

## 🧪 Verification & Audit Results

- **Test Suite**: 13/13 Vitest tests passing across 4 suites (`aqiEngine`, `simulatorEngine`, `complaintEngine`, `App`).
- **Linter**: 0 errors across 50 files.
- **Production Build**: 0 errors (`tsc -b && vite build` completed in ~3.8s).
