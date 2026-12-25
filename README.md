# Neon — Corporate Export & Import Homepage

## 1. Project Overview
Single-page corporate homepage for **Neon**, an international export and import company coordinating sea, air, and overland freight, procurement, documentation, customs compliance, quality assurance, and warehousing.

## 2. Project Objective
Deliver a responsive, accessible, production-ready B2B corporate homepage (homepage only) implementing all **17 mandatory sections** from the internship assignment brief while maintaining strict factual integrity — no fabricated statistics, certifications, founding dates, client logos, testimonials, ratings, or simulated live tracking.

## 3. Technology Stack
- **React 19** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Modern CSS** with custom properties (zero UI frameworks or external icon/font packages)
- **Inline SVG** icons and brand monogram

## 4. Features
- Sticky corporate header with active-section indicator, smooth anchor scrolling, and accessible mobile menu drawer.
- Multi-modal hero showcase (**Sea Freight**, **Air Freight**, **Land Transportation**) with manual slide controls and local photography.
- Shared React context (`EnquiryContext`) synchronizing enquiry state across the Header CTA, Hero trade panel, Service/Product/Procurement/Network CTAs, Section 16 CTA panel, and the slide-over **Enquiry Drawer**.
- Accessible **Enquiry Drawer** with keyboard focus trapping, `Escape` dismissal, required-field and email-format validation, inline error states, submitting feedback, clipboard copy, and `mailto:` email-draft fallback.
- Varied editorial layouts across alternating surfaces (deep navy `#0B1B2E`, white `#FFFFFF`, warm off-white `#F7F5F0`, stone `#EEEBE3`, copper accent `#C4632D`).
- Back-to-top navigation, skip-to-content link, reduced-motion support, and lazy-loaded below-the-fold images.

## 5. Homepage Section Structure (17 Mandatory Sections)
1. **Corporate Header & Navigation** (`#top`) — `Header.jsx`
2. **Global Trade Hero & Interactive Enquiry Panel** (`#home`) — `Hero.jsx`
3. **Our Comprehensive Services** (`#services`) — Sea Freight, Air Freight, Land Transportation, Warehouse & Distribution, Custom Clearance
4. **Explore Our Global Product Portfolio** (`#products`) — 7 commercial product sectors
5. **Procurement Solutions** (`#procurement`) — 6 sourcing and buying solutions
6. **Why Choose Our Procurement Network?** (`#procurement-network`) — 5 network standards
7. **Documentation & Compliance** (`#documentation`) — `DOC-01` through `DOC-06` register
8. **Customs & Trade Compliance** (`#customs`) — 5 regulatory readiness pillars
9. **Quality Assurance** (`#quality`) — 6 inspection and packaging checkpoints
10. **End-to-End Logistics Supply Chain Operations** (`#supply-chain`) — 8-stage connected operating sequence
11. **How Neon Global Trade Works** (`#how-it-works`) — 6-step vertical timeline
12. **Warehousing & Distribution** (`#warehousing`) — Storage, handling, distribution, and carrier-milestone tracking coordination
13. **Global Buyers & Suppliers** (`#global-network`) — Bilateral buyer/supplier network and partnership CTA
14. **Why Businesses Choose Neon** (`#about`) — 6 core operating pillars
15. **Trusted by Businesses Worldwide** (`#trust`) — Honest verification policy (no fabricated reviews or logos)
16. **Global Business Enquiry & Call to Action** (`#contact`) — Enquiry intent selector and synchronized draft panel
17. **Corporate Footer** (`#footer`) — Branding, navigation, services, product categories, configurable contact details, copyright, and back-to-top button

## 6. Project Folder Structure
```text
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src
    ├── main.jsx
    ├── App.jsx
    ├── assets
    │   ├── hero-sea.jpg
    │   ├── hero-air.jpg
    │   ├── hero-land.jpg
    │   ├── port-terminal.jpg
    │   ├── quality-inspection.jpg
    │   └── warehouse-interior.jpg
    ├── components
    │   ├── BrandMark.jsx
    │   ├── ComplianceQualitySection.jsx
    │   ├── ContactFooterSection.jsx
    │   ├── EnquiryDrawer.jsx
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── Icons.jsx
    │   ├── NetworkTrustSection.jsx
    │   ├── OperationsTimelineSection.jsx
    │   ├── ProcurementSection.jsx
    │   ├── SectionHeading.jsx
    │   └── TradeServicesSection.jsx
    ├── context
    │   └── EnquiryContext.jsx
    ├── data
    │   └── neon.js
    └── styles
        ├── tokens.css
        ├── base.css
        ├── header.css
        ├── hero.css
        ├── sections.css
        ├── operations.css
        ├── contact-footer.css
        └── enquiry-drawer.css
```

## 7. Installation Instructions
```bash
npm install
```

## 8. Development Command
```bash
npm run dev
```

## 9. Production Build Command
```bash
npm run build
```
Preview the built bundle locally with:
```bash
npm run preview
```

## 10. Content Management (`src/data/neon.js`)
All headings, descriptions, navigation items, service details, product categories, documentation items, timeline steps, trust policy slots, CTA paths, and footer links are centralized in `src/data/neon.js`. Update corporate text, official contact channels (`FOOTER_DATA.contactConfig`), and verified partner testimonials (`TRUST_DATA.slots`) directly in that file without modifying component JSX.

## 11. Image and Placeholder Replacement
All images are local assets bundled via ES imports from `src/assets/` (`hero-sea.jpg`, `hero-air.jpg`, `hero-land.jpg`, `port-terminal.jpg`, `quality-inspection.jpg`, `warehouse-interior.jpg`). Replace any photo by overwriting the file in `src/assets/` with matching orientation (`16:9` for hero/warehouse, `4:3` for customs/quality) and updating descriptive `alt` text where appropriate.

## 12. Enquiry Form Behavior & Limitations
- **Frontend-only demonstration:** No backend API, database, or email relay is connected.
- Validating and submitting the **Enquiry Drawer** verifies all required fields and email format, displays a brief processing state, and prepares a local summary with **Copy Summary** and **Open Email Draft (`mailto:`)** actions.
- The interface explicitly states that enquiries are **not** transmitted to or stored on a server.
- To enable live delivery, connect `handleSubmit` in `src/components/EnquiryDrawer.jsx` to a real backend endpoint or form service, and add the verified corporate email address to the `mailto:` target and `FOOTER_DATA.contactConfig`.

## 13. Brand Standardization (`RELANCE` → `Neon`)
The internship assignment PDF referenced **RELANCE** in two subsection items:
- Section 11: *"How RELANCE Global Trade Works"* → standardized to **"How Neon Global Trade Works"**
- Section 16: *"Contact RELANCE."* → standardized to **"Contact Neon"**

All visible website copy, identifiers, and metadata use **Neon** consistently. No visible references to `RELANCE` remain anywhere in the UI.
