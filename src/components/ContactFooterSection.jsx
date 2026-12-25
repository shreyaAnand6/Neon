import {
  BRAND,
  CONTACT_DATA,
  FOOTER_DATA,
  HERO_DATA,
  PRODUCTS_DATA,
} from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { BrandMark } from './BrandMark';
import { Icon } from './Icons';

/**
 * Section 16 (Global Business Enquiry & CTA) — Synchronized with shared EnquiryContext.
 */
export function ContactSection() {
  const {
    enquiry,
    openDrawer,
    updateEnquiry,
    setTransportMode,
    setTradeType,
    setEnquiryIntent,
    resetEnquiry,
  } = useEnquiry();

  const activeIntent =
    CONTACT_DATA.actionPaths.find((path) => path.id === enquiry.enquiryIntent) ||
    CONTACT_DATA.actionPaths[0];

  const activeModeLabel =
    HERO_DATA.transportModes.find((mode) => mode.id === enquiry.transportMode)?.label ||
    enquiry.transportMode;

  const activeTradeLabel =
    HERO_DATA.enquiryPanel.tradeTypes.find((type) => type.id === enquiry.tradeType)?.label ||
    enquiry.tradeType;

  return (
    <section
      id={CONTACT_DATA.id}
      className="section section--navy cta-section"
      aria-labelledby="contact-heading"
    >
        <div className="container">
          <div className="cta-layout">
            <div className="cta-layout__left">
              <p className="section-heading__eyebrow section-heading__eyebrow--dark">
                {CONTACT_DATA.eyebrow}
              </p>
              <h2 id="contact-heading" className="cta-layout__headline">
                {CONTACT_DATA.headline}
              </h2>
              <p className="cta-layout__desc">{CONTACT_DATA.description}</p>

              <div
                className="cta-paths"
                role="radiogroup"
                aria-label="Choose business enquiry type"
              >
                {CONTACT_DATA.actionPaths.map((path) => {
                  const isActive = enquiry.enquiryIntent === path.id;
                  return (
                    <button
                      key={path.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`cta-path-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setEnquiryIntent(path.id, 'contact')}
                    >
                      <div className="cta-path-btn__head">
                        <span className="cta-path-btn__title">{path.title}</span>
                        <Icon name="arrowRight" size={16} />
                      </div>
                      <span className="cta-path-btn__desc">{path.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside
              className="contact-brief-panel"
              aria-labelledby="contact-brief-heading"
            >
              <div className="contact-brief-panel__head">
                <p className="contact-brief-panel__eyebrow">Shared Enquiry State</p>
                <h3 id="contact-brief-heading" className="contact-brief-panel__title">
                  {activeIntent.title}
                </h3>
                <p className="contact-brief-panel__sub">
                  Synchronized live with Section 2 Hero enquiry panel.
                </p>
              </div>

              <div className="contact-brief-summary">
                <div className="contact-brief-summary__row">
                  <span>Transport Mode</span>
                  <strong>{activeModeLabel}</strong>
                </div>
                <div className="contact-brief-summary__row">
                  <span>Trade Direction</span>
                  <strong>{activeTradeLabel}</strong>
                </div>
                <div className="contact-brief-summary__row">
                  <span>Origin</span>
                  <strong>{enquiry.origin || 'Not specified yet'}</strong>
                </div>
                <div className="contact-brief-summary__row">
                  <span>Destination</span>
                  <strong>{enquiry.destination || 'Not specified yet'}</strong>
                </div>
                <div className="contact-brief-summary__row">
                  <span>Product Category</span>
                  <strong>{enquiry.productCategory || 'Not selected yet'}</strong>
                </div>
                {enquiry.cargoDetails && (
                  <div className="contact-brief-summary__notes">
                    <span>Shipment Requirements</span>
                    <p>{enquiry.cargoDetails}</p>
                  </div>
                )}
              </div>

              <div className="contact-brief-controls">
                <div className="enquiry-panel__group">
                  <label htmlFor="contact-mode" className="enquiry-panel__label">
                    Adjust Transport Mode
                  </label>
                  <select
                    id="contact-mode"
                    className="enquiry-panel__select"
                    value={enquiry.transportMode}
                    onChange={(event) => setTransportMode(event.target.value, 'contact')}
                  >
                    {HERO_DATA.transportModes.map((mode) => (
                      <option key={mode.id} value={mode.id}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="enquiry-panel__group">
                  <label htmlFor="contact-trade-type" className="enquiry-panel__label">
                    Adjust Trade Direction
                  </label>
                  <select
                    id="contact-trade-type"
                    className="enquiry-panel__select"
                    value={enquiry.tradeType}
                    onChange={(event) => setTradeType(event.target.value, 'contact')}
                  >
                    {HERO_DATA.enquiryPanel.tradeTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="enquiry-panel__group contact-brief-controls__full">
                  <label htmlFor="contact-category" className="enquiry-panel__label">
                    Product Category
                  </label>
                  <select
                    id="contact-category"
                    className="enquiry-panel__select"
                    value={enquiry.productCategory}
                    onChange={(event) =>
                      updateEnquiry({ productCategory: event.target.value }, 'contact')
                    }
                  >
                    <option value="">Select product category</option>
                    {PRODUCTS_DATA.categories.map((category) => (
                      <option key={category.id} value={category.title}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="contact-brief-panel__note">
                <Icon name="info" size={15} />
                <span>{CONTACT_DATA.formReadinessNote}</span>
              </p>

              <div className="contact-brief-panel__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => openDrawer(null, 'contact')}
                >
                  {activeIntent.ctaLabel}
                  <Icon name="arrowRight" size={15} />
                </button>
                <a href="#home" className="btn btn--ghost-dark">
                  Edit Route in Hero
                </a>
                <button
                  type="button"
                  className="btn btn--ghost-dark"
                  onClick={resetEnquiry}
                >
                  Clear Draft
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
  );
}

/**
 * Section 17 (Corporate Footer) — Full navigation, services, categories, configurable contact, back-to-top.
 */
export function CorporateFooter() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id={FOOTER_DATA.id} className="site-footer">
        <div className="container">
          <div className="site-footer__top">
            <div className="site-footer__brand-col">
              <a href="#home" aria-label="Neon — back to top">
                <BrandMark tone="dark" />
              </a>
              <p className="site-footer__summary">{FOOTER_DATA.summary}</p>
              <p className="site-footer__integrity">{FOOTER_DATA.integrityNote}</p>
            </div>

            {FOOTER_DATA.columns.map((column) => (
              <nav
                key={column.heading}
                aria-label={column.heading}
                className="site-footer__col"
              >
                <h2 className="site-footer__heading">{column.heading}</h2>
                <ul className="site-footer__list">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="site-footer__link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="site-footer__col site-footer__contact">
              <h2 className="site-footer__heading">
                {FOOTER_DATA.contactConfig.heading}
              </h2>
              <p className="site-footer__status">
                {FOOTER_DATA.contactConfig.statusLabel}
              </p>
              <dl className="site-footer__dl">
                {FOOTER_DATA.contactConfig.fields.map((field) => (
                  <div key={field.label}>
                    <dt>{field.label}</dt>
                    <dd>{field.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="site-footer__social-note">
                {FOOTER_DATA.contactConfig.socialNote}
              </p>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p className="site-footer__copyright">{BRAND.copyright}</p>
            <button
              type="button"
              className="back-to-top"
              onClick={handleBackToTop}
            >
              <span>{FOOTER_DATA.backToTopLabel}</span>
              <Icon name="arrowUp" size={15} />
            </button>
          </div>
        </div>
      </footer>
  );
}
