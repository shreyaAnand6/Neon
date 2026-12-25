import { useEffect, useRef, useState } from 'react';
import { CONTACT_DATA, HERO_DATA, PRODUCTS_DATA } from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { Icon } from './Icons';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accessible slide-over Enquiry Drawer synchronized with shared EnquiryContext.
 * Honest frontend-only fallback: validates input, prepares summary locally,
 * supports copying and mailto drafting — never claims server delivery.
 */
export function EnquiryDrawer() {
  const {
    enquiry,
    isDrawerOpen,
    closeDrawer,
    updateEnquiry,
    setEnquiryIntent,
    setTransportMode,
    setTradeType,
    markSubmitted,
    resetEnquiry,
  } = useEnquiry();

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');
  const drawerRef = useRef(null);
  const firstInputRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;

    lastFocusedRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (firstInputRef.current) {
        firstInputRef.current.focus();
      } else if (drawerRef.current) {
        drawerRef.current.focus();
      }
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDrawer();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) {
    return null;
  }

  const activeIntentLabel =
    CONTACT_DATA.actionPaths.find((item) => item.id === enquiry.enquiryIntent)?.title ||
    'Request a Business Quote';
  const activeModeLabel =
    HERO_DATA.transportModes.find((item) => item.id === enquiry.transportMode)?.label ||
    enquiry.transportMode;
  const activeTradeLabel =
    HERO_DATA.enquiryPanel.tradeTypes.find((item) => item.id === enquiry.tradeType)?.label ||
    enquiry.tradeType;

  const validate = () => {
    const next = {};

    if (!enquiry.contactName.trim()) {
      next.contactName = 'Please enter your full name.';
    }
    if (!enquiry.email.trim()) {
      next.email = 'Please enter your business email address.';
    } else if (!EMAIL_PATTERN.test(enquiry.email.trim())) {
      next.email = 'Enter a valid email address (for example, name@company.com).';
    }
    if (!enquiry.companyName.trim()) {
      next.companyName = 'Please enter your company or organization name.';
    }
    if (!enquiry.enquiryIntent) {
      next.enquiryIntent = 'Please select an enquiry type.';
    }
    if (!enquiry.productCategory.trim()) {
      next.productCategory = 'Please select a product or service requirement.';
    }
    if (!enquiry.cargoDetails.trim()) {
      next.cargoDetails = 'Please include a short message describing your requirements.';
    } else if (enquiry.cargoDetails.trim().length < 10) {
      next.cargoDetails = 'Please provide at least 10 characters so your brief is clear.';
    }

    return next;
  };

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const fieldElement = document.getElementById(`drawer-${firstErrorField}`);
      if (fieldElement) fieldElement.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    window.setTimeout(() => {
      markSubmitted();
      setIsSubmitting(false);
    }, 320);
  };

  const buildSummaryText = () => {
    return [
      'Neon — Business Enquiry Summary',
      `Enquiry Type: ${activeIntentLabel}`,
      `Full Name: ${enquiry.contactName.trim()}`,
      `Business Email: ${enquiry.email.trim()}`,
      `Company Name: ${enquiry.companyName.trim()}`,
      `Product / Service Requirement: ${enquiry.productCategory}`,
      `Transport Mode: ${activeModeLabel}`,
      `Trade Direction: ${activeTradeLabel}`,
      enquiry.origin.trim() ? `Origin: ${enquiry.origin.trim()}` : null,
      enquiry.destination.trim() ? `Destination: ${enquiry.destination.trim()}` : null,
      `Message: ${enquiry.cargoDetails.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    `Neon Business Enquiry — ${activeIntentLabel}`,
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopyFeedback('Summary copied to clipboard.');
    } catch {
      setCopyFeedback('Clipboard unavailable — use the email draft button instead.');
    }
    window.setTimeout(() => setCopyFeedback(''), 3000);
  };

  const handleEditAgain = () => {
    updateEnquiry({ status: 'drafted' }, 'drawer');
    setCopyFeedback('');
  };

  const handleReset = () => {
    setErrors({});
    setCopyFeedback('');
    resetEnquiry();
  };

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeDrawer();
        }
      }}
    >
      <div
        ref={drawerRef}
        className="enquiry-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-drawer-title"
        aria-describedby="enquiry-drawer-desc"
        tabIndex={-1}
      >
        <div className="enquiry-drawer__header">
          <div>
            <p className="enquiry-drawer__eyebrow">Neon Trade Desk</p>
            <h2 id="enquiry-drawer-title" className="enquiry-drawer__title">
              Business &amp; Shipment Enquiry
            </h2>
            <p id="enquiry-drawer-desc" className="enquiry-drawer__subtitle">
              Details entered in the Hero or Contact section are synchronized automatically.
            </p>
          </div>
          <button
            type="button"
            className="enquiry-drawer__close"
            aria-label="Close enquiry drawer"
            onClick={closeDrawer}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="enquiry-drawer__body">
          <div className="drawer-context-bar" aria-label="Selected shipment context">
            <span>{activeModeLabel}</span>
            <span>{activeTradeLabel}</span>
            {enquiry.origin && <span>From: {enquiry.origin}</span>}
            {enquiry.destination && <span>To: {enquiry.destination}</span>}
          </div>

          {enquiry.status === 'submitted' ? (
            <div className="drawer-confirmation" role="status" aria-live="polite">
              <div className="drawer-confirmation__head">
                <span className="drawer-confirmation__icon">
                  <Icon name="check" size={18} />
                </span>
                <div>
                  <h3>Enquiry Prepared Locally (Demo Mode)</h3>
                  <p>
                    No backend server is connected, so this enquiry has{' '}
                    <strong>not</strong> been transmitted or stored remotely.
                  </p>
                </div>
              </div>

              <dl className="drawer-confirmation__list">
                <div>
                  <dt>Full Name</dt>
                  <dd>{enquiry.contactName}</dd>
                </div>
                <div>
                  <dt>Business Email</dt>
                  <dd>{enquiry.email}</dd>
                </div>
                <div>
                  <dt>Company Name</dt>
                  <dd>{enquiry.companyName}</dd>
                </div>
                <div>
                  <dt>Enquiry Type</dt>
                  <dd>{activeIntentLabel}</dd>
                </div>
                <div>
                  <dt>Product / Service</dt>
                  <dd>{enquiry.productCategory}</dd>
                </div>
                <div>
                  <dt>Route &amp; Mode</dt>
                  <dd>
                    {activeModeLabel} &middot; {activeTradeLabel}
                    {enquiry.origin || enquiry.destination
                      ? ` (${enquiry.origin || 'TBD'} → ${enquiry.destination || 'TBD'})`
                      : ''}
                  </dd>
                </div>
                <div className="drawer-confirmation__full">
                  <dt>Message</dt>
                  <dd>{enquiry.cargoDetails}</dd>
                </div>
              </dl>

              <p className="drawer-confirmation__hint">
                To send this brief manually, open it in your default email client and enter
                Neon&apos;s official business email once configured, or copy the summary text.
              </p>

              <div className="drawer-confirmation__actions">
                <a href={mailtoHref} className="btn btn--primary">
                  Open Email Draft
                  <Icon name="arrowRight" size={15} />
                </a>
                <button
                  type="button"
                  className="btn btn--ghost-dark"
                  onClick={handleCopySummary}
                >
                  Copy Summary
                </button>
              </div>

              {copyFeedback && (
                <p className="drawer-copy-feedback" role="status">
                  {copyFeedback}
                </p>
              )}

              <div className="drawer-confirmation__secondary">
                <button
                  type="button"
                  className="text-action"
                  onClick={handleEditAgain}
                >
                  Edit Enquiry Details
                </button>
                <button
                  type="button"
                  className="text-action"
                  onClick={handleReset}
                >
                  Start New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form className="drawer-form" onSubmit={handleSubmit} noValidate>
              <div className="drawer-form__grid">
                <div className="drawer-field">
                  <label htmlFor="drawer-contactName" className="drawer-label">
                    Full Name <span className="drawer-req">*</span>
                  </label>
                  <input
                    ref={firstInputRef}
                    id="drawer-contactName"
                    type="text"
                    autoComplete="name"
                    className={`enquiry-panel__input${errors.contactName ? ' is-invalid' : ''}`}
                    placeholder="Your full name"
                    value={enquiry.contactName}
                    aria-invalid={Boolean(errors.contactName)}
                    aria-describedby={errors.contactName ? 'err-contactName' : undefined}
                    onChange={(event) => {
                      updateEnquiry({ contactName: event.target.value }, 'drawer');
                      clearFieldError('contactName');
                    }}
                  />
                  {errors.contactName && (
                    <span id="err-contactName" className="drawer-error" role="alert">
                      {errors.contactName}
                    </span>
                  )}
                </div>

                <div className="drawer-field">
                  <label htmlFor="drawer-email" className="drawer-label">
                    Business Email <span className="drawer-req">*</span>
                  </label>
                  <input
                    id="drawer-email"
                    type="email"
                    autoComplete="email"
                    className={`enquiry-panel__input${errors.email ? ' is-invalid' : ''}`}
                    placeholder="name@company.com"
                    value={enquiry.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    onChange={(event) => {
                      updateEnquiry({ email: event.target.value }, 'drawer');
                      clearFieldError('email');
                    }}
                  />
                  {errors.email && (
                    <span id="err-email" className="drawer-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="drawer-form__grid">
                <div className="drawer-field">
                  <label htmlFor="drawer-companyName" className="drawer-label">
                    Company Name <span className="drawer-req">*</span>
                  </label>
                  <input
                    id="drawer-companyName"
                    type="text"
                    autoComplete="organization"
                    className={`enquiry-panel__input${errors.companyName ? ' is-invalid' : ''}`}
                    placeholder="Organization or trading name"
                    value={enquiry.companyName}
                    aria-invalid={Boolean(errors.companyName)}
                    aria-describedby={errors.companyName ? 'err-companyName' : undefined}
                    onChange={(event) => {
                      updateEnquiry({ companyName: event.target.value }, 'drawer');
                      clearFieldError('companyName');
                    }}
                  />
                  {errors.companyName && (
                    <span id="err-companyName" className="drawer-error" role="alert">
                      {errors.companyName}
                    </span>
                  )}
                </div>

                <div className="drawer-field">
                  <label htmlFor="drawer-enquiryIntent" className="drawer-label">
                    Enquiry Type <span className="drawer-req">*</span>
                  </label>
                  <select
                    id="drawer-enquiryIntent"
                    className={`enquiry-panel__select${errors.enquiryIntent ? ' is-invalid' : ''}`}
                    value={enquiry.enquiryIntent}
                    aria-invalid={Boolean(errors.enquiryIntent)}
                    aria-describedby={errors.enquiryIntent ? 'err-enquiryIntent' : undefined}
                    onChange={(event) => {
                      setEnquiryIntent(event.target.value, 'drawer');
                      clearFieldError('enquiryIntent');
                    }}
                  >
                    {CONTACT_DATA.actionPaths.map((path) => (
                      <option key={path.id} value={path.id}>
                        {path.title}
                      </option>
                    ))}
                  </select>
                  {errors.enquiryIntent && (
                    <span id="err-enquiryIntent" className="drawer-error" role="alert">
                      {errors.enquiryIntent}
                    </span>
                  )}
                </div>
              </div>

              <div className="drawer-field">
                <label htmlFor="drawer-productCategory" className="drawer-label">
                  Product / Service Requirements <span className="drawer-req">*</span>
                </label>
                <select
                  id="drawer-productCategory"
                  className={`enquiry-panel__select${errors.productCategory ? ' is-invalid' : ''}`}
                  value={enquiry.productCategory}
                  aria-invalid={Boolean(errors.productCategory)}
                  aria-describedby={errors.productCategory ? 'err-productCategory' : undefined}
                  onChange={(event) => {
                    updateEnquiry({ productCategory: event.target.value }, 'drawer');
                    clearFieldError('productCategory');
                  }}
                >
                  <option value="">Select product category or service</option>
                  <optgroup label="Product Portfolio">
                    {PRODUCTS_DATA.categories.map((category) => (
                      <option key={category.id} value={category.title}>
                        {category.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Trade Services">
                    <option value="Sea Freight">Sea Freight</option>
                    <option value="Air Freight">Air Freight</option>
                    <option value="Land Transportation">Land Transportation</option>
                    <option value="Warehouse & Distribution">Warehouse &amp; Distribution</option>
                    <option value="Custom Clearance">Custom Clearance</option>
                    <option value="Procurement & Sourcing">Procurement &amp; Sourcing</option>
                  </optgroup>
                </select>
                {errors.productCategory && (
                  <span id="err-productCategory" className="drawer-error" role="alert">
                    {errors.productCategory}
                  </span>
                )}
              </div>

              <div className="drawer-form__grid">
                <div className="drawer-field">
                  <label htmlFor="drawer-transportMode" className="drawer-label">
                    Transport Mode
                  </label>
                  <select
                    id="drawer-transportMode"
                    className="enquiry-panel__select"
                    value={enquiry.transportMode}
                    onChange={(event) => setTransportMode(event.target.value, 'drawer')}
                  >
                    {HERO_DATA.transportModes.map((mode) => (
                      <option key={mode.id} value={mode.id}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="drawer-field">
                  <label htmlFor="drawer-tradeType" className="drawer-label">
                    Trade Direction
                  </label>
                  <select
                    id="drawer-tradeType"
                    className="enquiry-panel__select"
                    value={enquiry.tradeType}
                    onChange={(event) => setTradeType(event.target.value, 'drawer')}
                  >
                    {HERO_DATA.enquiryPanel.tradeTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="drawer-form__grid">
                <div className="drawer-field">
                  <label htmlFor="drawer-origin" className="drawer-label">
                    Origin Country / Port
                  </label>
                  <input
                    id="drawer-origin"
                    type="text"
                    className="enquiry-panel__input"
                    placeholder="e.g. Mumbai / Nhava Sheva"
                    value={enquiry.origin}
                    onChange={(event) => updateEnquiry({ origin: event.target.value }, 'drawer')}
                  />
                </div>

                <div className="drawer-field">
                  <label htmlFor="drawer-destination" className="drawer-label">
                    Destination Country / Port
                  </label>
                  <input
                    id="drawer-destination"
                    type="text"
                    className="enquiry-panel__input"
                    placeholder="e.g. Rotterdam"
                    value={enquiry.destination}
                    onChange={(event) =>
                      updateEnquiry({ destination: event.target.value }, 'drawer')
                    }
                  />
                </div>
              </div>

              <div className="drawer-field">
                <label htmlFor="drawer-cargoDetails" className="drawer-label">
                  Message <span className="drawer-req">*</span>
                </label>
                <textarea
                  id="drawer-cargoDetails"
                  rows={3}
                  className={`enquiry-panel__textarea${errors.cargoDetails ? ' is-invalid' : ''}`}
                  placeholder="Share product specifications, approximate volume, target timeline, or partnership questions..."
                  value={enquiry.cargoDetails}
                  aria-invalid={Boolean(errors.cargoDetails)}
                  aria-describedby={errors.cargoDetails ? 'err-cargoDetails' : undefined}
                  onChange={(event) => {
                    updateEnquiry({ cargoDetails: event.target.value }, 'drawer');
                    clearFieldError('cargoDetails');
                  }}
                />
                {errors.cargoDetails && (
                  <span id="err-cargoDetails" className="drawer-error" role="alert">
                    {errors.cargoDetails}
                  </span>
                )}
              </div>

              <p className="drawer-honesty-note">
                <Icon name="info" size={15} />
                <span>
                  Frontend demonstration only: submitting validates your brief and prepares a
                  summary you can copy or draft via email. Nothing is sent to a server.
                </span>
              </p>

              <div className="drawer-actions">
                <button
                  type="submit"
                  className="btn btn--primary drawer-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Preparing Enquiry...' : 'Prepare Enquiry Summary'}
                  {!isSubmitting && <Icon name="arrowRight" size={16} />}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost-dark"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
