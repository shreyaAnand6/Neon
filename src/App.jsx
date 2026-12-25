import { EnquiryProvider } from './context/EnquiryContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TradeServicesSection } from './components/TradeServicesSection';
import { ProcurementSection } from './components/ProcurementSection';
import { ComplianceQualitySection } from './components/ComplianceQualitySection';
import { OperationsTimelineSection } from './components/OperationsTimelineSection';
import { NetworkTrustSection } from './components/NetworkTrustSection';
import { ContactSection, CorporateFooter } from './components/ContactFooterSection';
import { EnquiryDrawer } from './components/EnquiryDrawer';

/**
 * Neon — Corporate Export & Import Homepage
 * Complete 17-section single-page corporate homepage preserving
 * Sections 1–2 and shared enquiry state across hero and contact flows.
 */
export function App() {
  return (
    <EnquiryProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Section 1: Corporate Header & Navigation */}
      <Header />

      <main id="main-content">
        {/* Section 2: Global Trade Hero & Interactive Trade Enquiry Panel */}
        <Hero />

        {/* Section 3: Our Comprehensive Services & Section 4: Global Product Portfolio */}
        <TradeServicesSection />

        {/* Section 5: Procurement Solutions & Section 6: Procurement Network Advantages */}
        <ProcurementSection />

        {/* Section 7: Documentation, Section 8: Customs & Section 9: Quality Assurance */}
        <ComplianceQualitySection />

        {/* Section 10: Supply Chain Flow, Section 11: Timeline & Section 12: Warehousing */}
        <OperationsTimelineSection />

        {/* Section 13: Global Buyers & Suppliers, Section 14: Why Neon & Section 15: Trust */}
        <NetworkTrustSection />

        {/* Section 16: Global Business Enquiry & CTA */}
        <ContactSection />
      </main>

      {/* Section 17: Corporate Footer */}
      <CorporateFooter />

      {/* Shared Accessible Enquiry Drawer */}
      <EnquiryDrawer />
    </EnquiryProvider>
  );
}

export default App;
