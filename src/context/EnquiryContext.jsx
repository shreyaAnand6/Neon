import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const INITIAL_ENQUIRY = {
  enquiryIntent: 'quote', // 'quote' | 'partner' | 'trade' | 'contact-neon'
  tradeType: 'export',
  transportMode: 'sea',
  origin: '',
  destination: '',
  productCategory: '',
  cargoDetails: '',
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  draftSavedAt: null,
  lastUpdatedFrom: null,
  status: 'idle', // 'idle' | 'drafted' | 'submitted'
};

const EnquiryContext = createContext(null);

/**
 * Shared enquiry state connecting Section 1 (Header CTA), Section 2 (Hero panel),
 * Sections 3–5/13 CTAs, Section 16 (Main Enquiry CTA), and the EnquiryDrawer.
 */
export function EnquiryProvider({ children }) {
  const [enquiry, setEnquiry] = useState(INITIAL_ENQUIRY);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback((patch = null, source = 'cta') => {
    if (patch && typeof patch === 'object') {
      setEnquiry((prev) => ({
        ...prev,
        ...patch,
        lastUpdatedFrom: source,
      }));
    }
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const updateEnquiry = useCallback((patch, source = 'hero') => {
    setEnquiry((prev) => ({
      ...prev,
      ...patch,
      lastUpdatedFrom: source,
    }));
  }, []);

  const setTransportMode = useCallback((transportMode, source = 'hero') => {
    setEnquiry((prev) => ({
      ...prev,
      transportMode,
      lastUpdatedFrom: source,
    }));
  }, []);

  const setTradeType = useCallback((tradeType, source = 'hero') => {
    setEnquiry((prev) => ({
      ...prev,
      tradeType,
      lastUpdatedFrom: source,
    }));
  }, []);

  const setEnquiryIntent = useCallback((enquiryIntent, source = 'contact') => {
    setEnquiry((prev) => ({
      ...prev,
      enquiryIntent,
      lastUpdatedFrom: source,
    }));
  }, []);

  const prefillAndScrollToContact = useCallback((patch, source = 'section') => {
    setEnquiry((prev) => ({
      ...prev,
      ...patch,
      lastUpdatedFrom: source,
    }));

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const saveDraftFromHero = useCallback(() => {
    setEnquiry((prev) => ({
      ...prev,
      draftSavedAt: new Date().toISOString(),
      lastUpdatedFrom: 'hero',
      status: 'drafted',
    }));
  }, []);

  const resetEnquiry = useCallback(() => {
    setEnquiry(INITIAL_ENQUIRY);
  }, []);

  const markSubmitted = useCallback(() => {
    setEnquiry((prev) => ({
      ...prev,
      draftSavedAt: new Date().toISOString(),
      lastUpdatedFrom: 'drawer',
      status: 'submitted',
    }));
  }, []);

  const value = useMemo(
    () => ({
      enquiry,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      updateEnquiry,
      setTransportMode,
      setTradeType,
      setEnquiryIntent,
      prefillAndScrollToContact,
      saveDraftFromHero,
      markSubmitted,
      resetEnquiry,
    }),
    [
      enquiry,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      updateEnquiry,
      setTransportMode,
      setTradeType,
      setEnquiryIntent,
      prefillAndScrollToContact,
      saveDraftFromHero,
      markSubmitted,
      resetEnquiry,
    ],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return ctx;
}
