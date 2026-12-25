/**
 * Structured content source for all 17 mandatory sections of the
 * Neon corporate export and import homepage.
 *
 * Brand standardization note:
 * Every reference from the source brief has been standardized to "Neon"
 * (including sections 11 and 16 where the brief referenced "RELANCE").
 * No fabricated statistics, certifications, founding dates, client names,
 * logos, testimonials, awards, or contact details are included.
 */

export const BRAND = {
  name: 'Neon',
  wordmark: 'NEON',
  tagline: 'International Export & Import',
  descriptor: 'Global trade coordination across sea, air, and overland freight.',
  copyright: `© ${new Date().getFullYear()} Neon. All rights reserved.`,
};

/**
 * Section 1: Corporate Header & Navigation
 */
export const HEADER_DATA = {
  id: 'top',
  logoLabel: 'Neon — International Export & Import Company',
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Services', href: '#services' },
    { label: 'Global Network', href: '#global-network' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: {
    label: 'Request a Quote',
    href: '#contact',
    action: 'quote',
  },
  mobileMenuLabel: 'Toggle navigation menu',
};

/**
 * Section 2: Global Trade Hero & Interactive Trade Enquiry Panel
 */
export const HERO_DATA = {
  id: 'home',
  eyebrow: 'International Export & Import Operations',
  headline: 'Disciplined global trade from sourcing to final delivery.',
  introduction:
    'Neon coordinates cross-border exports, imports, procurement, customs documentation, and multi-modal freight for commercial buyers and suppliers worldwide.',
  primaryCta: {
    label: 'Request a Quote',
    href: '#contact',
  },
  secondaryCta: {
    label: 'Explore Services',
    href: '#services',
  },
  highlights: [
    {
      id: 'export',
      title: 'Export Coordination',
      description: 'Origin sourcing, packing compliance, export documentation, and international dispatch.',
      icon: 'export',
    },
    {
      id: 'import',
      title: 'Import Management',
      description: 'Supplier coordination, HS classification support, customs readiness, and port-to-door handoff.',
      icon: 'import',
    },
    {
      id: 'logistics',
      title: 'Multi-Modal Logistics',
      description: 'Integrated sea, air, and land freight planning paired with warehousing coordination.',
      icon: 'route',
    },
  ],
  transportModes: [
    {
      id: 'sea',
      label: 'Sea Freight',
      shortLabel: 'Sea',
      icon: 'ship',
      caption: 'Full-container and consolidated ocean cargo coordination for commercial trade volumes.',
      imageAlt: 'Modern container vessel crossing calm deep-navy ocean waters at dawn',
      transitNote: 'Best suited for bulk cargo, machinery, raw materials, and scheduled replenishment.',
      corridorTag: 'Maritime Corridor',
    },
    {
      id: 'air',
      label: 'Air Freight',
      shortLabel: 'Air',
      icon: 'plane',
      caption: 'Priority air cargo scheduling for time-sensitive goods, components, and high-value shipments.',
      imageAlt: 'Wide-body freight cargo aircraft parked on an international airport apron at dusk',
      transitNote: 'Best suited for urgent orders, electronics, precision components, and seasonal goods.',
      corridorTag: 'Aviation Corridor',
    },
    {
      id: 'land',
      label: 'Land Transportation',
      shortLabel: 'Land',
      icon: 'truck',
      caption: 'Cross-border road haulage, port drayage, and inland distribution coordination.',
      imageAlt: 'Modern unbranded freight truck hauling a shipping container along a coastal port highway at dusk',
      transitNote: 'Best suited for regional corridors, inland port transfers, and final-mile delivery.',
      corridorTag: 'Overland Corridor',
    },
  ],
  enquiryPanel: {
    eyebrow: 'Trade Enquiry',
    title: 'Initiate a Shipment or Trade Brief',
    subtitle: 'Select your transport mode and trade direction to carry your details into the main enquiry form.',
    tradeTypes: [
      { id: 'export', label: 'Export' },
      { id: 'import', label: 'Import' },
      { id: 'both', label: 'Export & Import' },
      { id: 'logistics', label: 'Logistics Only' },
    ],
    fields: {
      originLabel: 'Origin Port / Country',
      originPlaceholder: 'e.g. Mumbai',
      destinationLabel: 'Destination Port / Country',
      destinationPlaceholder: 'e.g. Rotterdam',
      categoryLabel: 'Product Category',
      categoryPlaceholder: 'Select product category',
      cargoLabel: 'Brief Shipment Requirements',
      cargoPlaceholder: 'Commodity, approximate volume, or preferred incoterm',
    },
    submitLabel: 'Prepare Quote Enquiry',
    updateLabel: 'Update Enquiry Draft',
    resetLabel: 'Clear Draft',
    note: 'Enquiry draft stays synchronized with Section 16 and the Enquiry Drawer. No automated live tracking is displayed.',
    draftConfirmedTitle: 'Enquiry draft saved and ready to complete',
    draftConfirmedBody:
      'Your transport mode, trade direction, and route details are stored in shared page state and automatically carried into the Enquiry Drawer and Section 16.',
  },
};

/**
 * Section 3: Our Comprehensive Services
 */
export const SERVICES_DATA = {
  id: 'services',
  eyebrow: 'Core Capabilities',
  title: 'Our Comprehensive Services',
  description:
    'Structured freight forwarding, trade documentation, and distribution services built to move commercial cargo reliably across borders.',
  items: [
    {
      id: 'sea-freight',
      number: '01',
      title: 'Sea Freight',
      icon: 'ship',
      modeKey: 'sea',
      ctaLabel: 'Enquire About Sea Freight',
      imageAlt: 'Container vessel navigating deep-navy ocean waters at dawn',
      summary: 'Coordinated ocean cargo movement for full container loads, consolidated shipments, and heavy industrial freight.',
      scopeNote: 'Ideal for bulk commercial volumes, machinery, raw materials, and scheduled replenishment cycles.',
      highlights: ['Port-to-port and door-to-door coordination', 'Container planning and booking support', 'Export and import ocean documentation'],
    },
    {
      id: 'air-freight',
      number: '02',
      title: 'Air Freight',
      icon: 'plane',
      modeKey: 'air',
      ctaLabel: 'Enquire About Air Freight',
      imageAlt: 'Wide-body freight aircraft on an international airport apron at twilight',
      scopeNote: 'Ideal for time-sensitive orders, precision components, commercial electronics, and priority replenishment.',
      summary: 'Responsive air cargo solutions for urgent replenishment, delicate merchandise, and time-critical commercial dispatches.',
      highlights: ['Priority cargo space coordination', 'Airway bill documentation handling', 'Airport-to-door transfer planning'],
    },
    {
      id: 'land-transportation',
      number: '03',
      title: 'Land Transportation',
      icon: 'truck',
      modeKey: 'land',
      ctaLabel: 'Enquire About Land Transport',
      imageAlt: 'Freight semi-truck hauling a container along a coastal port highway at dusk',
      scopeNote: 'Ideal for inland port transfers, regional cross-border corridors, and final-mile consignee deliveries.',
      summary: 'Dependable overland haulage connecting manufacturing centers, inland depots, seaports, and buyer facilities.',
      highlights: ['Cross-border and domestic road freight', 'Port pickup and inland delivery coordination', 'Cargo scheduling and handover oversight'],
    },
    {
      id: 'warehouse-distribution',
      number: '04',
      title: 'Warehouse & Distribution',
      icon: 'warehouse',
      modeKey: 'sea',
      ctaLabel: 'Discuss Storage & Distribution',
      imageAlt: 'Modern international warehouse interior with high-bay racking and wrapped pallets',
      scopeNote: 'Supports interim staging, cargo consolidation, inventory handling, and scheduled regional dispatch.',
      summary: 'Organized cargo storage, consolidation, inventory handling, and onward distribution aligned with trade schedules.',
      highlights: ['Short- and medium-term cargo storage', 'Consolidation and staging coordination', 'Dispatch planning to regional destinations'],
    },
    {
      id: 'custom-clearance',
      number: '05',
      title: 'Custom Clearance',
      icon: 'shieldCheck',
      modeKey: 'sea',
      ctaLabel: 'Request Clearance Support',
      imageAlt: 'Maritime container terminal and gantry cranes at twilight',
      scopeNote: 'Aligns trade documentation, HS classification checks, and broker handoff prior to port arrival.',
      summary: 'Structured customs clearance coordination helping shipments meet applicable import and export regulatory requirements.',
      highlights: ['Documentation review prior to filing', 'HS code classification support', 'Coordination with licensed customs brokers'],
    },
  ],
};

/**
 * Section 4: Explore Our Global Product Portfolio
 */
export const PRODUCTS_DATA = {
  id: 'products',
  eyebrow: 'Trade Categories',
  title: 'Explore Our Global Product Portfolio',
  description:
    'Neon supports sourcing and trade coordination across core commercial product sectors tailored to buyer specifications.',
  categories: [
    {
      id: 'agricultural-products',
      title: 'Agricultural Products',
      icon: 'leaf',
      description: 'Bulk and packaged agricultural commodities coordinated with export-grade packing and origin documentation.',
      examples: ['Grains & pulses', 'Spices & dried goods', 'Processed food ingredients'],
    },
    {
      id: 'industrial-machinery',
      title: 'Industrial Machinery',
      icon: 'cog',
      description: 'Heavy equipment, fabrication machinery, and replacement parts handled with specialized crating and freight planning.',
      examples: ['Production line equipment', 'Spare parts & components', 'Material handling machinery'],
    },
    {
      id: 'textiles-garments',
      title: 'Textiles & Garments',
      icon: 'layers',
      description: 'Woven fabrics, finished apparel, and commercial textile goods sourced and shipped to buyer packaging standards.',
      examples: ['Finished garments', 'Industrial & home textiles', 'Yarns & raw fabrics'],
    },
    {
      id: 'electronics-electrical',
      title: 'Electronics & Electrical Products',
      icon: 'cpu',
      description: 'Electrical assemblies, power components, and commercial electronics moved with careful handling and compliance checks.',
      examples: ['Electrical switchgear & cables', 'Commercial lighting & hardware', 'Electronic sub-assemblies'],
    },
    {
      id: 'raw-materials',
      title: 'Raw Materials',
      icon: 'box',
      description: 'Industrial feedstock, construction inputs, and commodity materials coordinated for consistent manufacturing supply.',
      examples: ['Metals & alloys', 'Polymers & packaging inputs', 'Construction materials'],
    },
    {
      id: 'consumer-goods',
      title: 'Consumer Goods',
      icon: 'package',
      description: 'Retail-ready household, lifestyle, and packaged commercial products prepared for regional distribution networks.',
      examples: ['Household & kitchenware', 'Personal care supplies', 'Packaged retail merchandise'],
    },
    {
      id: 'additional-categories',
      title: 'Additional Business Product Categories',
      icon: 'grid',
      description: 'Custom sourcing requests outside our primary sectors evaluated individually against supplier availability and compliance rules.',
      examples: ['Packaging materials', 'Commercial fixtures & hardware', 'Project-specific B2B goods'],
    },
  ],
};

/**
 * Section 5: Procurement Solutions
 */
export const PROCUREMENT_DATA = {
  id: 'procurement',
  eyebrow: 'Sourcing & Buying',
  title: 'Procurement Solutions',
  description:
    'End-to-end commercial buying support connecting importers and enterprise buyers with structured supplier coordination.',
  items: [
    {
      id: 'global-supplier-sourcing',
      title: 'Global Supplier Sourcing',
      description: 'Structured outreach across international markets to identify manufacturers matching your product brief.',
    },
    {
      id: 'product-procurement',
      title: 'Product Procurement',
      description: 'Dedicated procurement execution from specification alignment through purchase order readiness.',
    },
    {
      id: 'supplier-identification',
      title: 'Supplier Identification',
      description: 'Shortlisting potential suppliers based on product capability, order volume fit, and export readiness.',
    },
    {
      id: 'price-negotiation-support',
      title: 'Price Negotiation Support',
      description: 'Commercial term comparison and structured quotation review to support balanced buyer agreements.',
    },
    {
      id: 'purchase-coordination',
      title: 'Purchase Coordination',
      description: 'Order tracking milestones, production follow-up, and aligned handover schedules with suppliers.',
    },
    {
      id: 'bulk-order-procurement',
      title: 'Bulk Order Procurement',
      description: 'Consolidated sourcing workflows designed for recurring container-load and high-volume commercial orders.',
    },
  ],
};

/**
 * Section 6: Why Choose Our Procurement Network?
 */
export const PROCUREMENT_NETWORK_DATA = {
  id: 'procurement-network',
  eyebrow: 'Network Standards',
  title: 'Why Choose Our Procurement Network?',
  description:
    'Our procurement model emphasizes clear documentation, disciplined supplier follow-up, and practical sourcing options.',
  items: [
    {
      id: 'verified-supplier-info',
      title: 'Verified Supplier Information',
      description: 'Organized supplier profiles reviewed for core business details, product scope, and export readiness before engagement.',
    },
    {
      id: 'competitive-sourcing',
      title: 'Competitive Sourcing Opportunities',
      description: 'Multi-supplier comparison workflows enabling buyers to evaluate cost, lead time, and terms objectively.',
    },
    {
      id: 'multiple-categories',
      title: 'Multiple Product Categories',
      description: 'Cross-sector sourcing capability reducing the overhead of managing fragmented trade contacts.',
    },
    {
      id: 'professional-coordination',
      title: 'Professional Supplier Coordination',
      description: 'Consistent communication across quotations, sampling expectations, packing instructions, and dispatch timelines.',
    },
    {
      id: 'transparent-communication',
      title: 'Transparent Procurement Communication',
      description: 'Clear status reporting on specifications, commercial terms, and shipment readiness without ambiguity.',
    },
  ],
};

/**
 * Section 7: Documentation & Compliance
 */
export const DOCUMENTATION_DATA = {
  id: 'documentation',
  eyebrow: 'Trade Paperwork',
  title: 'Documentation & Compliance',
  description:
    'Accurate export and import records reduce avoidable port delays, customs queries, and clearance discrepancies.',
  items: [
    {
      id: 'commercial-invoice',
      title: 'Commercial Invoice',
      code: 'DOC-01',
      description: 'Verification of buyer, seller, product descriptions, quantities, unit values, and applicable trade terms.',
    },
    {
      id: 'packing-list',
      title: 'Packing List',
      code: 'DOC-02',
      description: 'Itemized carton, pallet, weight, and dimension breakdowns supporting inspection and freight handling.',
    },
    {
      id: 'certificate-of-origin',
      title: 'Certificate of Origin',
      code: 'DOC-03',
      description: 'Origin documentation coordination aligned with destination country import requirements and chambers of commerce.',
    },
    {
      id: 'bill-of-lading',
      title: 'Bill of Lading / Airway Bill',
      code: 'DOC-04',
      description: 'Transport document review for ocean and air shipments ensuring consignee and cargo details match accurately.',
    },
    {
      id: 'export-import-docs',
      title: 'Export and Import Documentation',
      code: 'DOC-05',
      description: 'Coordinated document packs prepared ahead of cargo arrival to streamline customs and bank presentation.',
    },
    {
      id: 'trade-doc-guidance',
      title: 'Applicable Trade Documentation Guidance',
      code: 'DOC-06',
      description: 'Practical checklists covering product- and route-specific documentation requested by destination authorities.',
    },
  ],
};

/**
 * Section 8: Customs & Trade Compliance
 */
export const CUSTOMS_DATA = {
  id: 'customs',
  eyebrow: 'Regulatory Readiness',
  title: 'Customs & Trade Compliance',
  description:
    'Structured compliance preparation helping commercial traders navigate cross-border clearance rules responsibly.',
  items: [
    {
      id: 'clearance-coordination',
      title: 'Customs Clearance Coordination',
      description: 'Direct coordination between shippers, consignees, and licensed customs representatives at origin and destination.',
    },
    {
      id: 'import-export-regulations',
      title: 'Import / Export Regulations',
      description: 'Pre-shipment checks against applicable licensing, labeling, and restricted-goods guidelines for target markets.',
    },
    {
      id: 'hs-code-support',
      title: 'HS Code Classification Support',
      description: 'Harmonized System code review support based on product specifications to help prevent declaration errors.',
    },
    {
      id: 'duties-tax-info',
      title: 'Duties and Tax Information',
      description: 'Reference guidance on tariff structures, applicable customs duties, and landed-cost considerations.',
    },
    {
      id: 'compliance-documentation',
      title: 'Trade Compliance Documentation',
      description: 'Organized retention and verification of declarations, permits, and supporting compliance records.',
    },
  ],
};

/**
 * Section 9: Quality Assurance
 */
export const QUALITY_ASSURANCE_DATA = {
  id: 'quality',
  eyebrow: 'Inspection Standards',
  title: 'Quality Assurance',
  description:
    'Consistent verification checkpoints from supplier qualification through pre-shipment packaging inspection.',
  items: [
    {
      id: 'product-quality-inspection',
      title: 'Product Quality Inspection',
      description: 'Visual and functional checks aligned with agreed commercial tolerances before goods leave the origin facility.',
    },
    {
      id: 'supplier-quality-verification',
      title: 'Supplier Quality Verification',
      description: 'Assessment of supplier production practices, handling conditions, and documentation discipline.',
    },
    {
      id: 'specification-checks',
      title: 'Product Specification Checks',
      description: 'Cross-checking materials, dimensions, markings, and quantities against the buyer purchase order.',
    },
    {
      id: 'packaging-standards',
      title: 'Packaging Standards',
      description: 'Review of export cartons, palletization, moisture protection, and shipping labels for long-haul transit.',
    },
    {
      id: 'pre-shipment-inspection',
      title: 'Pre-shipment Inspection Coordination',
      description: 'Scheduling independent or buyer-designated inspections prior to container loading and final sealing.',
    },
    {
      id: 'quality-documentation',
      title: 'Quality Documentation',
      description: 'Compiled inspection summaries, specification sheets, and photo records shared for buyer approval.',
    },
  ],
};

/**
 * Section 10: End-to-End Logistics Supply Chain Operations
 */
export const SUPPLY_CHAIN_DATA = {
  id: 'supply-chain',
  eyebrow: 'Integrated Operations',
  title: 'End-to-End Logistics Supply Chain Operations',
  description:
    'A single coordinated operating sequence connecting upstream sourcing decisions with downstream cargo delivery.',
  stages: [
    { step: '01', title: 'Product Sourcing', description: 'Identifying suitable product sources aligned with commercial specifications.' },
    { step: '02', title: 'Supplier Coordination', description: 'Aligning production terms, packing instructions, and readiness dates.' },
    { step: '03', title: 'Purchase Management', description: 'Tracking order confirmations, schedules, and quantity milestones.' },
    { step: '04', title: 'Export Documentation', description: 'Preparing invoices, packing lists, origin certificates, and transport bills.' },
    { step: '05', title: 'Customs Coordination', description: 'Supporting regulatory declarations and broker clearance workflows.' },
    { step: '06', title: 'International Shipping', description: 'Executing sea, air, or cross-border overland freight bookings.' },
    { step: '07', title: 'Warehousing', description: 'Coordinating interim storage, consolidation, and staging operations.' },
    { step: '08', title: 'Final Delivery Coordination', description: 'Arranging inland transport and documented handover to the consignee.' },
  ],
};

/**
 * Section 11: How Neon Global Trade Works
 * (Standardized from PDF heading "How RELANCE Global Trade Works")
 */
export const PROCESS_DATA = {
  id: 'how-it-works',
  eyebrow: 'Step-by-Step Workflow',
  title: 'How Neon Global Trade Works',
  description:
    'A clear six-stage engagement process from your initial trade enquiry through delivery and ongoing business follow-up.',
  steps: [
    {
      number: '01',
      title: 'Submit Business Enquiry',
      description: 'Share your import, export, or logistics objective via the quote form or trade enquiry panel.',
    },
    {
      number: '02',
      title: 'Share Product Requirements',
      description: 'Confirm product specifications, target volumes, packaging expectations, origin, and destination.',
    },
    {
      number: '03',
      title: 'Supplier / Buyer Coordination',
      description: 'Neon aligns relevant supplier or buyer counterparts, feasibility details, and handling schedules.',
    },
    {
      number: '04',
      title: 'Quotation & Confirmation',
      description: 'Review commercial pricing, freight mode options, and documented terms before confirming orders.',
    },
    {
      number: '05',
      title: 'Documentation & Shipment',
      description: 'Export/import paperwork is checked and multi-modal cargo dispatch is coordinated with customs.',
    },
    {
      number: '06',
      title: 'Delivery & Business Follow-up',
      description: 'Coordinate final arrival handover, review shipment outcomes, and plan repeat trade cycles.',
    },
  ],
};

/**
 * Section 12: Warehousing & Distribution
 */
export const WAREHOUSING_DATA = {
  id: 'warehousing',
  eyebrow: 'Storage & Fulfillment',
  title: 'Warehousing & Distribution',
  description:
    'Structured warehouse and inland distribution coordination supporting smooth cargo transitions between ports and markets.',
  items: [
    {
      id: 'warehouse-coordination',
      title: 'Warehouse Coordination',
      description: 'Scheduling inbound receiving, cross-docking, and storage allocation near key trade gateways.',
    },
    {
      id: 'inventory-handling',
      title: 'Inventory Handling',
      description: 'Organized palletizing, sorting, relabeling, and cargo handling aligned with commercial dispatch orders.',
    },
    {
      id: 'cargo-storage',
      title: 'Cargo Storage',
      description: 'Flexible short-term buffer storage and staging space prior to vessel loading or inland distribution.',
    },
    {
      id: 'distribution-management',
      title: 'Distribution Management',
      description: 'Planning multi-stop regional deliveries and consolidated replenishment schedules for commercial buyers.',
    },
    {
      id: 'tracking-coordination',
      title: 'Shipment Tracking Coordination',
      description: 'Status update coordination through freight carriers and logistics partners at each milestone — no simulated live telemetry.',
    },
  ],
};

/**
 * Section 13: Global Buyers & Suppliers
 */
export const GLOBAL_NETWORK_DATA = {
  id: 'global-network',
  eyebrow: 'Global Network',
  title: 'Global Buyers & Suppliers',
  description:
    'Connecting international commercial buyers with export-ready suppliers through structured, transparent trade partnerships.',
  items: [
    {
      id: 'buyer-network',
      title: 'International Buyer Network',
      description: 'Supporting distributors, wholesalers, and commercial enterprises sourcing products across international borders.',
    },
    {
      id: 'supplier-network',
      title: 'Global Supplier Network',
      description: 'Collaborating with manufacturers and export partners seeking organized access to cross-border trade channels.',
    },
    {
      id: 'partnership-opportunities',
      title: 'Business Partnership Opportunities',
      description: 'Long-term trade, sourcing, and logistics coordination relationships built around mutual commercial accountability.',
    },
    {
      id: 'buyer-supplier-enquiry',
      title: 'Buyer and Supplier Enquiry',
      description: 'Dedicated intake pathways capturing sourcing mandates, export catalogs, and regional distribution requirements.',
    },
  ],
  cta: {
    label: 'Become a Business Partner',
    href: '#contact',
    description: 'Submit your company profile and trade category to start a partnership discussion.',
  },
};

/**
 * Section 14: Why Businesses Choose Neon
 */
export const WHY_NEON_DATA = {
  id: 'about',
  eyebrow: 'About Neon',
  title: 'Why Businesses Choose Neon',
  description:
    'Neon operates with a disciplined corporate standard focused on clarity, reliability, and practical international trade execution.',
  pillars: [
    {
      id: 'professional-approach',
      title: 'Professional Business Approach',
      description: 'Structured documentation, clear commercial terms, and disciplined follow-through across every transaction.',
    },
    {
      id: 'global-connectivity',
      title: 'Global Trade Connectivity',
      description: 'Multi-modal freight coordination linking international suppliers, ports, customs brokers, and buyers.',
    },
    {
      id: 'quality-focused',
      title: 'Quality-Focused Operations',
      description: 'Specification checks, packaging oversight, and pre-shipment inspection coordination built into operations.',
    },
    {
      id: 'transparent-communication',
      title: 'Transparent Communication',
      description: 'Honest timelines, accurate scope definitions, and clear milestone updates without inflated promises.',
    },
    {
      id: 'customer-oriented',
      title: 'Customer-Oriented Solutions',
      description: 'Tailored sourcing and transport planning shaped around each organization’s cargo and compliance needs.',
    },
    {
      id: 'reliable-coordination',
      title: 'Reliable Business Coordination',
      description: 'Single-point accountability connecting procurement, paperwork, shipping, warehousing, and handover.',
    },
  ],
};

/**
 * Section 15: Trusted by Businesses Worldwide
 * Note: Strictly no fabricated client names, logos, testimonials, or ratings.
 */
export const TRUST_DATA = {
  id: 'trust',
  eyebrow: 'Partnerships & Feedback',
  title: 'Trusted by Businesses Worldwide',
  description:
    'We publish only verified client testimonials, partner feedback, and documented customer experiences. No placeholder reviews or unverified claims are displayed.',
  verificationNote: 'Verified reviews are added exclusively when documented and authorized by confirmed trade partners.',
  slots: [
    {
      id: 'client-testimonials',
      title: 'Client Testimonials',
      status: 'Published only upon partner authorization',
      description: 'Reserved for attributed feedback from completed export and import engagements.',
    },
    {
      id: 'partner-feedback',
      title: 'Business Partner Feedback',
      status: 'Awaiting verified submissions',
      description: 'Dedicated to documented perspectives from logistics, sourcing, and distribution partners.',
    },
    {
      id: 'customer-experiences',
      title: 'Customer Experiences',
      status: 'Documented case summaries only',
      description: 'Future trade execution summaries covering coordination outcomes without fabricated metrics.',
    },
    {
      id: 'verified-reviews',
      title: 'Verified Reviews',
      status: 'Only where available',
      description: 'Neon maintains a strict policy against synthetic ratings, mock client logos, or invented endorsements.',
    },
  ],
};

/**
 * Section 16: Global Business Enquiry & Call to Action
 * (Standardized from PDF bullet "Contact RELANCE" to "Contact Neon")
 */
export const CONTACT_DATA = {
  id: 'contact',
  eyebrow: 'Start a Trade Conversation',
  title: 'Global Business Enquiry & Call to Action',
  headline: 'Ready to Start Your Global Trade Journey?',
  description:
    'Share your import, export, sourcing, or partnership enquiry with Neon. Details entered in the hero trade panel are automatically carried into this enquiry flow.',
  actionPaths: [
    {
      id: 'quote',
      title: 'Request a Business Quote',
      ctaLabel: 'Start Quote Enquiry',
      description: 'Submit origin, destination, product category, and mode preferences for quotation review.',
    },
    {
      id: 'partner',
      title: 'Become a Business Partner',
      ctaLabel: 'Register Partnership Interest',
      description: 'Introduce your manufacturing, supply, or regional distribution organization.',
    },
    {
      id: 'trade',
      title: 'Submit Import / Export Enquiry',
      ctaLabel: 'Prepare Trade Brief',
      description: 'Discuss customs readiness, documentation checklists, and multi-modal shipping coordination.',
    },
    {
      id: 'contact-neon',
      title: 'Contact Neon',
      ctaLabel: 'Reach Trade Desk',
      description: 'Reach our trade coordination desk with general commercial questions or sourcing briefs.',
    },
  ],
  formReadinessNote:
    'Connected to the shared Enquiry Drawer with client-side validation and an honest email-draft fallback. No backend server is connected, so enquiries are never claimed as delivered remotely.',
};

/**
 * Section 17: Corporate Footer
 */
export const FOOTER_DATA = {
  id: 'footer',
  summary:
    'Neon coordinates international export and import operations across sea, air, and overland freight with structured procurement, documentation, and compliance support.',
  columns: [
    {
      heading: 'Quick Navigation',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'About Us', href: '#about' },
        { label: 'Products', href: '#products' },
        { label: 'Services', href: '#services' },
        { label: 'Global Network', href: '#global-network' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      heading: 'Services',
      links: [
        { label: 'Sea Freight', href: '#services' },
        { label: 'Air Freight', href: '#services' },
        { label: 'Land Transportation', href: '#services' },
        { label: 'Warehouse & Distribution', href: '#warehousing' },
        { label: 'Custom Clearance', href: '#customs' },
      ],
    },
    {
      heading: 'Product Categories',
      links: [
        { label: 'Agricultural Products', href: '#products' },
        { label: 'Industrial Machinery', href: '#products' },
        { label: 'Textiles & Garments', href: '#products' },
        { label: 'Electronics & Electrical', href: '#products' },
        { label: 'Raw Materials', href: '#products' },
        { label: 'Consumer Goods', href: '#products' },
      ],
    },
  ],
  contactConfig: {
    heading: 'Trade Desk Details',
    statusLabel: 'Configurable Corporate Details',
    fields: [
      { label: 'Business Email', value: 'Configured upon deployment' },
      { label: 'Phone / Trade Line', value: 'Configured upon deployment' },
      { label: 'Registered Office', value: 'Added with verified office address' },
    ],
    socialNote: 'Official social media links are published only when verified company URLs are available.',
  },
  backToTopLabel: 'Back to top',
  integrityNote:
    'Neon publishes verified business details, official communication channels, and confirmed partner feedback only — no placeholder endorsements or invented credentials.',
};
