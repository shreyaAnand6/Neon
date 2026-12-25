import { useState } from 'react';
import heroSeaImage from '../assets/hero-sea.jpg';
import heroAirImage from '../assets/hero-air.jpg';
import heroLandImage from '../assets/hero-land.jpg';
import warehouseImage from '../assets/warehouse-interior.jpg';
import portTerminalImage from '../assets/port-terminal.jpg';
import { PRODUCTS_DATA, SERVICES_DATA } from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { Icon } from './Icons';
import { SectionHeading } from './SectionHeading';

const SERVICE_IMAGES = {
  'sea-freight': heroSeaImage,
  'air-freight': heroAirImage,
  'land-transportation': heroLandImage,
  'warehouse-distribution': warehouseImage,
  'custom-clearance': portTerminalImage,
};

/**
 * Section 3 (Our Comprehensive Services) — Interactive editorial split layout.
 * Section 4 (Explore Our Global Product Portfolio) — Asymmetric mosaic grid.
 */
export function TradeServicesSection() {
  const { prefillAndScrollToContact } = useEnquiry();
  const [activeServiceId, setActiveServiceId] = useState(SERVICES_DATA.items[0].id);

  const activeService =
    SERVICES_DATA.items.find((item) => item.id === activeServiceId) ||
    SERVICES_DATA.items[0];

  const handleServiceCta = (service) => {
    const patch = {
      enquiryIntent: service.id === 'custom-clearance' ? 'trade' : 'quote',
      transportMode: service.modeKey || 'sea',
    };
    prefillAndScrollToContact(patch, 'services');
  };

  const handleCategoryEnquiry = (categoryTitle) => {
    prefillAndScrollToContact(
      {
        enquiryIntent: 'quote',
        productCategory: categoryTitle,
      },
      'products',
    );
  };

  return (
    <>
      {/* SECTION 3 — OUR COMPREHENSIVE SERVICES */}
      <section
        id={SERVICES_DATA.id}
        className="section section--white"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <div className="services-header-row">
            <SectionHeading
              headingId="services-heading"
              eyebrow={SERVICES_DATA.eyebrow}
              title={SERVICES_DATA.title}
              description={SERVICES_DATA.description}
            />
          </div>

          <div className="services-split">
            <div
              className="services-list"
              role="tablist"
              aria-label="Comprehensive trade services"
            >
              {SERVICES_DATA.items.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    id={`tab-${service.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${service.id}`}
                    className={`services-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveServiceId(service.id)}
                  >
                    <span className="services-tab__num">{service.number}</span>
                    <span className="services-tab__meta">
                      <span className="services-tab__title">{service.title}</span>
                      <span className="services-tab__summary">{service.summary}</span>
                    </span>
                    <span className="services-tab__arrow" aria-hidden="true">
                      <Icon name="arrowRight" size={16} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id={`panel-${activeService.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeService.id}`}
              className="services-feature"
            >
              <div className="media-frame media-frame--wide">
                <img
                  src={SERVICE_IMAGES[activeService.id]}
                  alt={activeService.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="services-feature__body">
                <div className="services-feature__kicker">
                  <Icon name={activeService.icon} size={18} />
                  <span>
                    Service {activeService.number} &middot; {activeService.title}
                  </span>
                </div>

                <h3 className="services-feature__title">{activeService.title}</h3>
                <p className="services-feature__summary">{activeService.summary}</p>
                <p className="services-feature__note">{activeService.scopeNote}</p>

                <ul className="check-list">
                  {activeService.highlights.map((point) => (
                    <li key={point} className="check-list__item">
                      <Icon name="check" size={15} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="services-feature__action">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => handleServiceCta(activeService)}
                  >
                    {activeService.ctaLabel}
                    <Icon name="arrowRight" size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile stacked view keeping all 5 services scannable */}
          <div className="services-mobile-stack">
            {SERVICES_DATA.items.map((service) => (
              <article key={service.id} className="services-stack-item">
                <div className="services-stack-item__head">
                  <span className="services-tab__num">{service.number}</span>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.summary}</p>
                <ul className="check-list">
                  {service.highlights.map((point) => (
                    <li key={point} className="check-list__item">
                      <Icon name="check" size={14} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="text-action"
                  onClick={() => handleServiceCta(service)}
                >
                  {service.ctaLabel}
                  <Icon name="arrowRight" size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — EXPLORE OUR GLOBAL PRODUCT PORTFOLIO */}
      <section
        id={PRODUCTS_DATA.id}
        className="section section--warm"
        aria-labelledby="products-heading"
      >
        <div className="container">
          <div className="section-top-split">
            <SectionHeading
              headingId="products-heading"
              eyebrow={PRODUCTS_DATA.eyebrow}
              title={PRODUCTS_DATA.title}
              description={PRODUCTS_DATA.description}
            />
            <p className="section-top-split__aside">
              Select any commercial sector below to carry that product category directly
              into your business enquiry draft.
            </p>
          </div>

          <div className="portfolio-mosaic">
            {PRODUCTS_DATA.categories.map((category, index) => {
              const spanClass =
                index === 0 || index === 1
                  ? 'portfolio-item--lead'
                  : index === 6
                    ? 'portfolio-item--wide'
                    : 'portfolio-item--standard';

              return (
                <article
                  key={category.id}
                  className={`portfolio-item ${spanClass}`}
                >
                  <div className="portfolio-item__top">
                    <span className="portfolio-item__index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="portfolio-item__icon">
                      <Icon name={category.icon} size={20} />
                    </span>
                  </div>

                  <div className="portfolio-item__content">
                    <h3 className="portfolio-item__title">{category.title}</h3>
                    <p className="portfolio-item__desc">{category.description}</p>

                    <ul className="portfolio-item__examples">
                      {category.examples.map((example) => (
                        <li key={example}>{example}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className="text-action portfolio-item__cta"
                    onClick={() => handleCategoryEnquiry(category.title)}
                  >
                    Request sourcing brief
                    <Icon name="arrowRight" size={15} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
