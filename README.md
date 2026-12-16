# City of West Allis, Wisconsin — Municipal Portal & IBM watsonx Orchestrate (WXO) AI Navigator

An interactive municipal demonstration website and intelligent AI Navigator for the **City of West Allis, Wisconsin** (`https://www.westalliswi.gov/`), powered by **IBM watsonx Orchestrate (WXO)**.

Designed and production-ready for executive presentation to the **City of West Allis Administrator** to showcase how conversational AI navigation eliminates resident friction, accelerates permit discovery, clarifies garbage & recycling schedules, and streamlines municipal payments.

---

## 🏛️ Executive Demonstration Highlights

### 1. High-Fidelity Municipal Portal
- Mirrors the design, layout, content structure, and color branding of official West Allis digital properties (`https://www.westalliswi.gov/`).
- Includes real municipal data for all **14 City Departments**, **Common Council Districts 1–5**, Mayor Dan Devine, drop-off center rules, fee schedules, and public ordinances.
- Interactive portals for:
  - 💧 **Online Payments Hub:** Water & sewer utility bills, property tax installments, and parking citations.
  - 🔨 **Permits & OpenGov Center:** Interactive *"Do I Need a Permit?"* checker, fee estimator, and document checklists.
  - ♻️ **Garbage, Recycling & Drop-Off Site:** Street/address lookup for collection days, Week A/B cycle visualizer, and 6300 W. McGeoch Ave dump guidelines.
  - 🚗 **Parking Services:** Overnight street parking rules (2 AM - 6 AM), 3 free monthly pass generator, and winter snow emergency rules.
  - 🛡️ **Fix-It Stallis (311):** Non-emergency citizen problem reporting (potholes, streetlights, missed garbage) with instant tracking ID generation.
  - 🗳️ **Records & Elections:** Wisconsin Open Records (FOIA) requests and polling place locator.
  - 🍓 **Community Events & Farmers Market:** 6501 W. National Ave market hours, Food Truck Fridays, and Common Council hearings.

### 2. IBM watsonx Orchestrate (WXO) AI Navigator
- Embedded, responsive WXO web chat widget with **Carbon Design System** styling and glowing WXO status indicator.
- **Deep Semantic Navigation:** The chatbot provides direct answers and can automatically navigate the mock website and scroll to/highlight target forms.
- **Multi-Skill Orchestration Engine:**
  - `municipal_deep_navigator`: Semantic routing across municipal pages and forms.
  - `waste_recycling_engine`: Address & quadrant lookup for curbside collection and drop-off site rules.
  - `permit_licensing_wizard`: Evaluates residential & commercial projects, codes, and calculates fees.
  - `treasury_payment_gateway`: Guides water bill, property tax, and citation payments.
  - `fixit_311_dispatcher`: Conversational work order creation with municipal tracking IDs.
  - `civic_records_elections`: Polling location locator and FOIA request submission.
- **Text-to-Speech Accessibility:** Live audio voice playback for resident accessibility.

### 3. Executive Presentation Suite (Top Admin Bar)
- **Scenario 1:** *Permit Hunt (The 7-Click Problem)* — Shows how 4.5 minutes of hunting through PDF code books is reduced to an instant 3-second answer.
- **Scenario 2:** *New Resident Waste & Recycling* — Solves Week A vs. B confusion with instant address lookup.
- **Scenario 3:** *Overnight Parking & Citations* — Explains 2 AM - 6 AM rules and issues free guest permissions.
- **Scenario 4:** *Fix-It Stallis 311* — Dispatches structured work orders directly to DPW.
- **Before vs. After Comparison Matrix Modal:** ROI impact metrics (-42% call volume, 88% faster retrieval, 24/7 constituent access).
- **WXO Agent Spec Inspector Modal:** Displays declarative `agent.yaml` and OpenAPI tool specifications.

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/albi-tusha-ibm/city-of-west-allis-chatbot-demo.git
cd city-of-west-allis-chatbot-demo

# Install dependencies
npm install

# Start local development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Build for Production
```bash
npm run build
```

---

## 🤖 watsonx Orchestrate (WXO) Agent Specifications

The repository includes complete declarative WXO ADK agent definitions in the `wxo-agent/` directory:

- `wxo-agent/agent.yaml` — Master agent specification with LLM model (`ibm/granite-3-8b-instruct`), system instructions, and skill bindings.
- `wxo-agent/skills/municipal_navigation.yaml` — Page routing and deep-linking skill.
- `wxo-agent/skills/permit_finder.yaml` — Building code fee calculator and permit rules.
- `wxo-agent/skills/waste_schedule.yaml` — Curbside pickup and drop-off site rules.
- `wxo-agent/skills/service_request_311.yaml` — Citizen ticket dispatcher.
- `wxo-agent/openapi/west_allis_city_services.json` — OpenAPI 3.0 tool schema for watsonx Orchestrate integration.

To import into a live IBM watsonx Orchestrate environment:
```bash
orchestrate env activate <your-environment-name>
orchestrate agent import --spec ./wxo-agent/agent.yaml
```

---

## 📄 License & Attribution
Prepared for demonstration to the City of West Allis, Wisconsin.
Powered by **IBM watsonx Orchestrate**.
