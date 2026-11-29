# 🌿 AirPure — Multi-Tier Urban Air Quality & Civic Action Assistant

<p align="center">
  <b>Breathe Smarter. Act Together.</b>
  <br/>
  Turning urban air quality data into personal decisions, environmental awareness and civic action.
</p>

<p align="center">
  <b>PromptVars Hackathon · Challenge 6 · Urban Air Quality Assistant</b>
</p>

---

## 🌍 Overview

Air pollution is not just an environmental statistic. It influences how people commute, exercise, ventilate their homes, protect vulnerable family members and interact with their surroundings.

**AirPure** is a multi-tier urban air quality decision-support platform that connects environmental data with personalized household guidance, transparent urban governance simulation and citizen-driven environmental reporting.

Rather than presenting pollution measurements in isolation, AirPure transforms environmental information into practical actions at three interconnected levels:

| Tier | Module | Purpose |
|---|---|---|
| 🏠 Tier 1 | Household Air Intelligence | Understand current air quality and make informed daily decisions. |
| 🏙️ Tier 2 | City Impact Lab | Explore modeled environmental outcomes of urban policy interventions. |
| 📢 Tier 3 | Civic Pollution Reporter | Convert environmental observations into structured civic complaints and information requests. |

<blockquote>
AirPure aims to bridge the gap between environmental data, everyday decision-making and collective urban action.
</blockquote>

---

## 🎯 Problem Statement

Most air quality dashboards focus on displaying AQI values and pollutant measurements. Although this information is essential, users often need more than a number to make informed decisions.

They need to understand:

- What is the air quality in their selected location?
- Which pollutants are contributing to the current conditions?
- What practical action should they take next?
- How can household routines reduce avoidable exposure?
- How might urban environmental interventions influence a modeled scenario?
- How can citizens organize and communicate environmental concerns?

AirPure addresses these gaps through an integrated environmental decision-support experience.

---

## 💡 Our Approach

AirPure combines environmental data, deterministic decision logic, contextual household information and scenario-based modeling.

### 1. Understand

Retrieve supported environmental data for the selected location and interpret air quality conditions.

### 2. Adapt

Translate environmental conditions into personalized household routines and practical exposure-reduction guidance.

### 3. Explore

Simulate hypothetical urban environmental interventions through transparent and adjustable policy parameters.

### 4. Act

Generate structured environmental complaints and information requests to support informed civic participation.

---

## 🌿 Tier 1 — Household Air Intelligence

### Overview: Today's Air. Your Next Move.

AirPure provides an environmental overview designed to help users understand local pollution conditions and identify relevant actions.

**Key features:**

- Curated support across 8 major Indian urban airsheds (Delhi NCR, Mumbai, Nashik, Bengaluru, Pune, Hyderabad, Kolkata, Chennai) with mapped station coordinates.
- Live or API-retrieved environmental data where available.
- Indian National AQI and US AQI interpretations where supported.
- Dominant pollutant identification.
- Pollutant-specific environmental indicators.
- Air quality category and contextual explanation.
- Available meteorological information.
- Daily air quality trends and hourly forecasts where supported.
- Contextual next-best-action recommendations.

### Pollutant Intelligence

The dashboard supports the interpretation of available pollutant measurements:

| Pollutant | Description |
|---|---|
| PM2.5 | Fine particulate matter that can penetrate deep into the respiratory system. |
| PM10 | Inhalable particulate matter associated with dust and other airborne particles. |
| NO₂ | Nitrogen dioxide, commonly associated with combustion and traffic-related emissions. |
| CO | Carbon monoxide, produced by incomplete combustion. |
| SO₂ | Sulfur dioxide, associated with certain industrial and combustion sources. |
| O₃ | Ground-level ozone, formed through atmospheric chemical reactions involving precursor pollutants. |

Where implemented, pollutant information can be compared against documented environmental standards and health-oriented guidelines.

Reference frameworks:

- India's National Ambient Air Quality Standards (NAAQS).
- WHO Air Quality Guidelines 2021.

<sub>Reference values are not interchangeable. Comparison cards must identify the relevant standard, pollutant, averaging period and units.</sub>

### Your Next Best Action

AirPure uses a deterministic recommendation engine to identify practical actions based on available environmental conditions and user context.

Recommendations may include:

- Adjusting outdoor exercise.
- Changing commuting or activity timing.
- Reducing unnecessary outdoor exposure during unfavorable conditions.
- Using appropriate respiratory protection during elevated pollution conditions.
- Improving indoor source control and ventilation practices.

The recommendation engine prioritizes interpretable rules over unexplained decisions.

---

## 🏠 My Air Plan — Household Adaptation

My Air Plan converts environmental conditions into a personalized household routine.

### Contextual Profiles

Recommendations can account for selected household contexts:

- Family with children.
- Elderly or respiratory-sensitive household.
- Daily commuter.
- Work-from-home routine.

Users can also configure relevant transport and cooking or heating fuel information where supported.

### Daily Air Routine

AirPure organizes practical recommendations into three daily periods:

| Period | Focus |
|---|---|
| 🌅 Morning | Evaluate outdoor conditions and plan morning activities. |
| ☀️ Afternoon | Identify favorable activity or ventilation opportunities based on available data. |
| 🌙 Evening | Reduce indoor pollution sources and prepare for changing environmental conditions. |

Interactive checklist functionality helps users follow their daily recommendations.

### Indoor Air Toolkit

The toolkit provides practical information about indoor pollution management.

**Topics include:**

- Ventilation timing based on outdoor conditions.
- Kitchen pollution source control.
- Cooking exhaust and ventilation practices.
- Avoiding indoor smoke from incense and mosquito coils.
- Low-cost DIY air filtration concepts.
- Safe Corsi-Rosenthal box filter guidance.
- Appropriate filter and fan considerations.
- Realistic limitations of indoor plants as air purification solutions.

Safety guidance emphasizes that DIY filtration equipment must be assembled and operated responsibly. Users should follow equipment specifications, electrical safety instructions and appropriate fire precautions.

### Everyday Sustainable Swaps

AirPure encourages practical environmental alternatives through contextual suggestions.

Examples include:

- Public transport instead of unnecessary individual vehicle trips.
- Cleaner cooking alternatives where accessible.
- Waste segregation and responsible disposal.
- Reduced open burning.
- Energy-conscious household practices.

Any quantified savings displayed by the application should be based on documented assumptions and clearly identified calculation methods.

---

## 🏙️ Tier 2 — City Impact Lab

### Systemic Governance Simulator

The City Impact Lab allows users to explore how hypothetical urban environmental interventions may influence a modeled pollution scenario.

It encourages systemic thinking by connecting environmental policy, compliance, urban infrastructure and governance.

### Policy Levers

The simulator includes four interactive intervention dimensions:

| Intervention | Adjustable Scenario |
|---|---|
| 🏭 Industrial Emission Enforcement | Explore hypothetical improvements in industrial emission control and compliance. |
| ♻️ Waste Burning & Segregation Compliance | Explore scenarios involving reduced open burning and improved waste management. |
| 🌳 Urban Green Infrastructure | Explore scenarios involving green belts and urban canopy expansion. |
| 🏛️ Governance & Transparency | Explore the influence of governance assumptions on modeled intervention effectiveness. |

### Simulation Outputs

Where implemented, the simulator presents:

- Baseline scenario.
- Adjusted intervention parameters.
- Modeled scenario outcome.
- Comparative scenario difference.
- Policy rigor or intervention summary.
- Intervention contribution visualization.
- AI-generated policy brief, where configured.

### Explainable Scenario Modeling

The simulation uses adjustable intervention parameters and documented assumptions to produce comparative scenario outputs.

The model is designed to illustrate how coordinated environmental interventions may influence a simplified urban pollution scenario.

The simulator does not automatically establish actual emissions reductions, real-world AQI changes or causal relationships.

<blockquote>
Simulation outputs are illustrative scenario estimates, not measured environmental improvements, official forecasts or validated health-impact predictions.
</blockquote>

### Model Transparency

The simulator should document:

- Baseline assumptions.
- Intervention parameters.
- Model coefficients and their sources, if sourced.
- Calculation formulas.
- Interactions between interventions.
- Governance adjustment assumptions.
- Limitations of the model.
- Any calibration or validation performed.

When coefficients are illustrative rather than empirically calibrated, they must be identified as illustrative.

### AI Policy Brief

Where Gemini integration is configured, AirPure can generate a structured policy brief based on the selected scenario.

The brief can summarize:

- Scenario parameters.
- Selected intervention priorities.
- Modeled outcomes.
- Potential implementation considerations.
- Environmental governance recommendations.

AI-generated briefs are informational and should not be treated as verified policy assessments.

---

## 📢 Tier 3 — Civic Pollution Reporter

### Civic Accountability Engine

AirPure helps citizens organize environmental observations into structured reporting documents.

The Civic Reporter aims to make environmental reporting easier, clearer and more accessible.

### Incident Categories

- 🏭 Industrial emissions.
- 🔥 Open garbage burning.
- 🌳 Illegal tree felling.
- 🏗️ Construction dust.
- 🚗 Vehicular pollution.

### Jurisdictional Routing

The application can suggest relevant authorities based on incident category and location, where configured.

Potential authorities include:

- State Pollution Control Boards.
- Central Pollution Control Board.
- Municipal Corporations.
- Forest Departments.
- Traffic or relevant enforcement authorities.

Routing suggestions are informational. The appropriate authority depends on the incident, location, jurisdiction and applicable procedure.

### Formal Complaint Generator

The complaint generator creates structured, editable environmental complaint drafts using user-provided observations.

Generated documents can include:

- Complainant details.
- Incident location.
- Date and description.
- Environmental observations.
- Requested investigation.
- Suggested authority.
- Relevant legal references where applicable.
- Supporting evidence checklist.

### Legal Reference Framework

The complaint generator may refer to relevant provisions of:

- Air (Prevention and Control of Pollution) Act, 1981.
- Article 21 of the Constitution of India, where contextually relevant.
- Section 152 of the Bharatiya Nagarik Suraksha Sanhita, 2023, concerning conditional orders for removal of public nuisance, where applicable.
- Other relevant legal provisions depending on the incident.

Legal references are contextual and are not automatically applicable to every environmental incident.

### RTI Information Request Generator

AirPure can generate structured information-request drafts under Section 6(1) of the Right to Information Act, 2005, where applicable.

Potential information requests may include:

- Inspection records.
- Environmental compliance documentation.
- Publicly available monitoring information.
- Consent-related records.
- Action taken on complaints.
- Relevant administrative records.

Requests must be tailored to the information held by the appropriate public authority.

### Editing & Export

The Civic Reporter supports:

- Editable complaint drafts.
- Structured information-request templates.
- Copy-to-clipboard functionality.
- Text file export.
- User review before submission.

AirPure does not automatically submit complaints or RTI applications to government authorities.

---

## 🧠 Technical Approach & Logic

AirPure combines deterministic environmental interpretation with optional AI-assisted text generation.

### Environmental Data Pipeline

1. The user selects a location.
2. The application obtains geographical coordinates.
3. Environmental data is retrieved from supported APIs.
4. API responses are validated and processed.
5. Supported pollutant measurements and environmental indicators are extracted.
6. AQI interpretation and contextual information are generated.
7. The dashboard presents the processed information.
8. Household decision logic generates relevant recommendations.

### AQI Interpretation

AirPure supports environmental interpretation based on the configured AQI methodology.

The application distinguishes pollutant concentration from AQI.

Where supported, AQI is calculated or interpreted according to the relevant pollutant breakpoint methodology.

The methodology must be identified when presenting an AQI value.

For the Indian National AQI framework, the highest valid pollutant sub-index is used as the overall AQI, subject to applicable data requirements and methodology.

### Deterministic Recommendation Engine

The household recommendation engine uses environmental conditions and selected household context to prioritize relevant actions.

Its advantages include:

- Predictable behavior.
- Explainable decision rules.
- Reduced dependency on generative AI.
- Better offline reliability.
- Easier testing.
- Easier maintenance.

### Systemic Simulation Engine

The simulator combines user-adjustable intervention parameters and documented scenario assumptions.

Its purpose is comparative exploration of hypothetical interventions rather than direct forecasting.

### AI Integration

Gemini is an optional enhancement for generative tasks such as policy synthesis and contextual text assistance where configured.

Core environmental interpretation and essential application functionality should not depend entirely on AI availability.

Fallback logic supports continued operation when external AI services are unavailable.

---

## 🏗️ System Architecture

AirPure follows a modular architecture designed for maintainability, type safety and separation of concerns.

```mermaid
flowchart TD
    A[React Application] --> B[UI Components]
    A --> C[Feature Logic]
    C --> D[Utility Engines]
    C --> E[Service Layer]
    D --> F[AQI & Decision Logic]
    D --> G[Simulation & Complaint Logic]
    E --> H[Open-Meteo APIs]
    E --> I[Gemini API - Optional]
    F --> J[Dashboard Outputs]
    G --> J
    H --> J
    I --> J
```

### Project Structure

The architecture separates application functionality into the following layers:

| Layer | Responsibility |
|---|---|
| `types/` | Shared interfaces and application data models. |
| `services/` | API integrations, data retrieval and external service communication. |
| `utils/` | AQI interpretation, calculations, sanitization and reusable logic. |
| `components/` | Reusable UI components and feature interfaces. |
| `tests/` | Unit tests and component behavior validation. |

The implementation follows modular development principles to reduce coupling and improve maintainability.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based frontend application |
| TypeScript | Type-safe application logic |
| Vite | Development server and production build |
| Tailwind CSS | Responsive UI styling |
| Lucide React | Icons and interface elements |
| Open-Meteo | Air quality and supported weather data |
| Gemini API | Optional AI-assisted text generation |
| Vitest | Unit and logic testing |
| React Testing Library | UI component testing |
| JSDOM | DOM testing environment |
| Oxlint | Code linting |

---

## 🌐 Data Sources & Scientific References

AirPure uses external environmental information and documented scientific or regulatory reference frameworks.

### Data Sources

| Source | Purpose |
|---|---|
| Open-Meteo Air Quality API | Retrieve supported atmospheric air quality data for mapped coordinates. |
| Open-Meteo Weather API or configured weather service | Retrieve supported weather information. |
| Gemini API | Optional AI-assisted text generation. |

### Environmental Reference Frameworks

- Central Pollution Control Board (CPCB) — National Air Quality Index.
- Central Pollution Control Board — National Ambient Air Quality Standards.
- World Health Organization — Global Air Quality Guidelines, 2021.

### Governance & Legal References

- Air (Prevention and Control of Pollution) Act, 1981.
- Right to Information Act, 2005.
- Bharatiya Nagarik Suraksha Sanhita, 2023.
- Constitution of India.

Reference links:

- [CPCB National AQI](https://cpcb.nic.in/)
- [CPCB](https://www.cpcb.nic.in/)
- [WHO Air Quality Guidelines](https://www.who.int/publications/i/item/9789240034228)
- [India Code](https://www.indiacode.nic.in/)
- [Open-Meteo](https://open-meteo.com/)

---

## 🔐 Security, Reliability & Data Integrity

AirPure follows practical security and reliability principles.

### Security

- Input validation and sanitization.
- No committed API credentials.
- Environment-based credential configuration where required.
- AI output treated as untrusted content.
- No automatic execution of generated content.
- Secure handling of API failures.
- Appropriate validation of external API responses.

### Reliability

- Graceful API error handling.
- Fallback behavior for unavailable services.
- Request cancellation where implemented.
- Timeout handling where implemented.
- Type-safe response processing.
- Avoidance of unnecessary API calls.
- Essential functionality designed to work without AI.

### Data Integrity

AirPure distinguishes:

- Retrieved environmental data.
- Forecast information.
- Cached information, where used.
- Deterministic fallback data.
- AI-generated text.
- Illustrative simulation outputs.

Fallback or illustrative information must not be presented as verified live environmental measurements.

---

## ♿ Accessibility & Interface Design

AirPure follows an accessible and responsive design approach.

### Design System

| Token | Color | Purpose |
|---|---|---|
| Deep Forest | `#102A2A` | Structural surfaces |
| Forest Green | `#163C3A` | Primary contrast |
| Dark Teal | `#173E46` | Accent surfaces |
| Mint Accent | `#36C9A0` | Active states |
| Soft Mint | `#E7F4EF` | Highlighted backgrounds |
| Off-white | `#F7FAF8` | Main background |
| Warm Amber | `#F2B45B` | Caution indicators |
| Soft Coral | `#E56B65` | Elevated-risk indicators |
| Dark Text | `#17302D` | Typography |

### UX Principles

- Responsive layouts.
- Clear navigation.
- Accessible input labels.
- Keyboard-friendly controls.
- Appropriate contrast.
- Loading and error states.
- Readable environmental data.
- Reduced-motion support where implemented.
- Accessible chart alternatives where implemented.
- Meaningful interaction feedback.

---

## 🧪 Testing & Verification

AirPure includes testing and verification for critical application logic and user interactions.

### Test Coverage Areas

| Area | Validation |
|---|---|
| AQI Engine | AQI interpretation and supported pollutant logic. |
| Simulation Engine | Scenario calculations and intervention logic. |
| Complaint Engine | Complaint generation and structured output. |
| Application UI | Component rendering and user interaction. |
| Input Validation | Invalid and malformed user inputs. |
| API Handling | Response validation and failure handling where tested. |

### Verification Results

| Verification | Result |
|---|---|
| Vitest Test Suites | 9 |
| Tests Passed | 43/43 |
| Oxlint | 0 errors, 0 warnings across 59 files |
| TypeScript & Production Build | Completed successfully (`tsc -b && vite build`) |
| Build Output | `dist/` created (index.html, JS: 120.8 kB gzip, CSS: 7.11 kB gzip) |
| Production Build Time | ~7.0 seconds |

<sub>These results describe the reported verification run. Re-run the tests, linter and build against the final submission commit to confirm that the results remain valid.</sub>

### Verification Commands

```bash
npm run test
npm run lint
npm run build
```

---

## ⚠️ Assumptions & Limitations

AirPure is an environmental decision-support prototype. Its outputs depend on the availability, quality and interpretation of environmental data and configured models.

### Environmental Data

- API coverage varies by geographical location.
- Retrieved data may be modeled, forecast or observational depending on the provider and dataset.
- Data availability and update frequency may vary.
- Missing pollutant measurements can affect AQI interpretation.
- API values are not automatically equivalent to readings from a nearby official monitoring station.

### AQI Methodology

- AQI depends on the selected calculation methodology.
- Different AQI standards can produce different values and categories.
- Pollutant concentration and AQI are different measurements.
- Pollutant comparisons must account for averaging periods and reference standards.

### Household Recommendations

- Recommendations are informational and context-based.
- AirPure is not a medical diagnosis or substitute for professional healthcare advice.
- Personal exposure depends on many variables not fully modeled by the application.
- Household recommendations cannot guarantee health protection.

### Systemic Simulation

- Simulation outcomes are based on configured assumptions.
- Intervention coefficients may be illustrative unless empirically calibrated.
- Simplified models cannot capture every urban environmental variable.
- Scenario outcomes are not verified real-world pollution reductions.
- Estimated health outcomes must not be presented as validated without a suitable health-impact methodology.

### Civic Reporting

- Generated documents are drafting assistance.
- Legal applicability varies by incident and jurisdiction.
- Users should verify information before submission.
- AirPure does not provide legal representation.
- AirPure does not automatically submit reports to government authorities.

### AI Assistance

- AI outputs may be inaccurate or incomplete.
- Generated content should be reviewed.
- AI is not required for core deterministic functionality where fallback logic is implemented.

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js.
- npm.
- Git.

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AirPure.git
cd AirPure
npm install
```

### Environment Configuration

Create a `.env` file if the implementation requires an optional AI credential.

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

Use the actual environment variable names defined in the project.

**Security note:** Vite environment variables prefixed with `VITE_` are exposed to the client-side application. They should not be treated as secure secrets. A backend proxy is recommended for production API key protection.

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Run Tests

```bash
npm run test
```

### Run Linting

```bash
npm run lint
```

---

## 🔮 Future Scope

AirPure can be extended through:

- Expanded urban coverage across India.
- Historical air quality analysis.
- Verified local environmental monitoring station integration.
- Improved scenario calibration using published urban emissions datasets.
- GIS-based pollution visualization.
- Multilingual household guidance.
- Community environmental reporting.
- Civic complaint tracking.
- Improved indoor exposure modeling.
- Transparent health-impact modeling using validated methodologies.
- Server-side AI integration.
- Additional open environmental data sources.

---

## 🏆 Challenge Information

**PromptVars Hackathon — Challenge 6: Urban Air Quality Assistant**

AirPure combines personal air quality intelligence, household adaptation, systemic environmental scenario exploration and civic accountability into a unified urban environmental decision-support platform.

---

## 📄 License

Add the selected open-source license here if a license is included in the repository.

---

<p align="center">
  <b>🌿 AirPure</b>
  <br/>
  Breathe Smarter. Act Together.
  <br/>
  <sub>From environmental awareness to informed action.</sub>
</p>
