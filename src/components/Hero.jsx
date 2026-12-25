import { useState } from 'react';
import heroSeaImage from '../assets/hero-sea.jpg';
import heroAirImage from '../assets/hero-air.jpg';
import heroLandImage from '../assets/hero-land.jpg';
import { HERO_DATA, PRODUCTS_DATA } from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { Icon } from './Icons';

const MODE_IMAGES = {
  sea: heroSeaImage,
  air: heroAirImage,
  land: heroLandImage,
};

/**
 * Section 2 — Global Trade Hero & Interactive Trade Enquiry Panel
 * Multi-modal slides (Sea / Air / Land) synchronized with shared enquiry state.
 */
export function Hero() {
  const {
    enquiry,
    openDrawer,
    updateEnquiry,
    setTransportMode,
    setTradeType,
    saveDraftFromHero,
    resetEnquiry,
  } = useEnquiry();

  const [validationError, setValidationError] = useState('');

  const modes = HERO_DATA.transportModes;
  const activeModeIndex = Math.max(
    0,
    modes.findIndex((mode) => mode.id === enquiry.transportMode),
  );
  const activeMode = modes[activeModeIndex];

  const handleCycleMode = (direction) => {
    const nextIndex = (activeModeIndex + direction + modes.length) % modes.length;
    setTransportMode(modes[nextIndex].id, 'hero');
  };

  const handleQuoteCtaClick = () => {
    openDrawer({ enquiryIntent: 'quote' }, 'hero-cta');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!enquiry.origin.trim() && !enquiry.destination.trim() && !enquiry.productCategory) {
      setValidationError(
        'Enter an origin, destination, or product category to save your enquiry draft.',
      );
      return;
    }

    setValidationError('');
    saveDraftFromHero();
    openDrawer(null, 'hero-panel');
  };

  const handleReset = () => {
    setValidationError('');
    resetEnquiry();
  };

  const activeTradeLabel =
    HERO_DATA.enquiryPanel.tradeTypes.find((type) => type.id === enquiry.tradeType)?.label ||
    enquiry.tradeType;

  return (
    <section
      id={HERO_DATA.id}
      className="hero"
      aria-labelledby="hero-heading"
    >
      <div className="hero__media" aria-hidden="true">
        {modes.map((mode) => {
          const isActive = mode.id === activeMode.id;
          return (
            <img
              key={mode.id}
              src={MODE_IMAGES[mode.id]}
              alt={isActive ? mode.imageAlt : ''}
              className={`hero__slide-image${isActive ? ' is-active' : ''}`}
              loading={mode.id === 'sea' ? 'eager' : 'lazy'}
              decoding="async"
            />
          );
        })}
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <div className="hero__grid">
          <div className="hero__editorial">
            <p className="hero__eyebrow">{HERO_DATA.eyebrow}</p>

            <h1 id="hero-heading" className="hero__headline">
              {HERO_DATA.headline}
            </h1>

            <p className="hero__intro">{HERO_DATA.introduction}</p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleQuoteCtaClick}
              >
                {HERO_DATA.primaryCta.label}
                <Icon name="arrowRight" size={16} />
              </button>

              <a
                href={HERO_DATA.secondaryCta.href}
                className="btn btn--outline-light"
              >
                {HERO_DATA.secondaryCta.label}
              </a>
            </div>

            <div className="hero__corridor" aria-live="polite">
              <div className="hero__corridor-top">
                <p className="hero__corridor-meta">
                  <Icon name={activeMode.icon} size={16} />
                  <span>
                    {activeMode.corridorTag} &middot; {activeMode.label}
                  </span>
                </p>

                <div className="hero__slide-controls" role="group" aria-label="Switch freight visual">
                  <button
                    type="button"
                    className="hero__slide-btn"
                    aria-label="Previous transport mode"
                    onClick={() => handleCycleMode(-1)}
                  >
                    <Icon name="chevronLeft" size={16} />
                  </button>
                  <button
                    type="button"
                    className="hero__slide-btn"
                    aria-label="Next transport mode"
                    onClick={() => handleCycleMode(1)}
                  >
                    <Icon name="chevronRight" size={16} />
                  </button>
                </div>
              </div>

              <p className="hero__corridor-text">{activeMode.caption}</p>
            </div>
          </div>

          <aside className="enquiry-panel" aria-labelledby="enquiry-panel-heading">
            <div className="enquiry-panel__header">
              <p className="enquiry-panel__eyebrow">{HERO_DATA.enquiryPanel.eyebrow}</p>
              <h2 id="enquiry-panel-heading" className="enquiry-panel__title">
                {HERO_DATA.enquiryPanel.title}
              </h2>
              <p className="enquiry-panel__subtitle">{HERO_DATA.enquiryPanel.subtitle}</p>
            </div>

            <form className="enquiry-panel__form" onSubmit={handleSubmit} noValidate>
              <div className="enquiry-panel__group">
                <span className="enquiry-panel__label" id="mode-group-label">
                  Transport Mode
                </span>
                <div
                  className="mode-selector"
                  role="group"
                  aria-labelledby="mode-group-label"
                >
                  {modes.map((mode) => {
                    const isActive = enquiry.transportMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        className={`mode-selector__btn${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => {
                          setTransportMode(mode.id, 'hero');
                          setValidationError('');
                        }}
                      >
                        <Icon name={mode.icon} size={16} />
                        <span>{mode.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="enquiry-panel__mode-note">{activeMode.transitNote}</p>

              <div className="enquiry-panel__group">
                <span className="enquiry-panel__label" id="trade-type-label">
                  Trade Direction
                </span>
                <div
                  className="trade-toggle"
                  role="group"
                  aria-labelledby="trade-type-label"
                >
                  {HERO_DATA.enquiryPanel.tradeTypes.map((type) => {
                    const isActive = enquiry.tradeType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        className={`trade-toggle__btn${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setTradeType(type.id, 'hero')}
                      >
                        {type.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="enquiry-panel__row">
                <div className="enquiry-panel__group">
                  <label htmlFor="hero-origin" className="enquiry-panel__label">
                    {HERO_DATA.enquiryPanel.fields.originLabel}
                  </label>
                  <input
                    id="hero-origin"
                    type="text"
                    className="enquiry-panel__input"
                    placeholder={HERO_DATA.enquiryPanel.fields.originPlaceholder}
                    value={enquiry.origin}
                    onChange={(event) => {
                      updateEnquiry({ origin: event.target.value }, 'hero');
                      if (validationError) setValidationError('');
                    }}
                  />
                </div>

                <div className="enquiry-panel__group">
                  <label htmlFor="hero-destination" className="enquiry-panel__label">
                    {HERO_DATA.enquiryPanel.fields.destinationLabel}
                  </label>
                  <input
                    id="hero-destination"
                    type="text"
                    className="enquiry-panel__input"
                    placeholder={HERO_DATA.enquiryPanel.fields.destinationPlaceholder}
                    value={enquiry.destination}
                    onChange={(event) => {
                      updateEnquiry({ destination: event.target.value }, 'hero');
                      if (validationError) setValidationError('');
                    }}
                  />
                </div>
              </div>

              <div className="enquiry-panel__group">
                <label htmlFor="hero-category" className="enquiry-panel__label">
                  {HERO_DATA.enquiryPanel.fields.categoryLabel}
                </label>
                <select
                  id="hero-category"
                  className="enquiry-panel__select"
                  value={enquiry.productCategory}
                  onChange={(event) => {
                    updateEnquiry({ productCategory: event.target.value }, 'hero');
                    if (validationError) setValidationError('');
                  }}
                >
                  <option value="">{HERO_DATA.enquiryPanel.fields.categoryPlaceholder}</option>
                  {PRODUCTS_DATA.categories.map((category) => (
                    <option key={category.id} value={category.title}>
                      {category.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="enquiry-panel__group">
                <label htmlFor="hero-cargo" className="enquiry-panel__label">
                  {HERO_DATA.enquiryPanel.fields.cargoLabel}
                </label>
                <textarea
                  id="hero-cargo"
                  className="enquiry-panel__textarea"
                  rows={2}
                  placeholder={HERO_DATA.enquiryPanel.fields.cargoPlaceholder}
                  value={enquiry.cargoDetails}
                  onChange={(event) =>
                    updateEnquiry({ cargoDetails: event.target.value }, 'hero')
                  }
                />
              </div>

              {validationError && (
                <p className="enquiry-panel__error" role="alert">
                  {validationError}
                </p>
              )}

              <div className="enquiry-panel__actions">
                <button type="submit" className="btn btn--primary enquiry-panel__submit">
                  {enquiry.status === 'drafted'
                    ? HERO_DATA.enquiryPanel.updateLabel
                    : HERO_DATA.enquiryPanel.submitLabel}
                  <Icon name="arrowRight" size={16} />
                </button>

                {(enquiry.status === 'drafted' ||
                  enquiry.origin ||
                  enquiry.destination ||
                  enquiry.productCategory ||
                  enquiry.cargoDetails) && (
                  <button
                    type="button"
                    className="btn btn--ghost-dark btn--compact"
                    onClick={handleReset}
                  >
                    {HERO_DATA.enquiryPanel.resetLabel}
                  </button>
                )}
              </div>
            </form>

            {enquiry.status === 'drafted' && (
              <div className="enquiry-panel__confirmation" role="status" aria-live="polite">
                <p className="enquiry-panel__confirmation-title">
                  <Icon name="check" size={15} />
                  <span>{HERO_DATA.enquiryPanel.draftConfirmedTitle}</span>
                </p>
                <p>{HERO_DATA.enquiryPanel.draftConfirmedBody}</p>
                <div className="enquiry-panel__summary-list">
                  <span>Mode: {activeMode.label}</span>
                  <span>Type: {activeTradeLabel}</span>
                  {enquiry.origin && <span>From: {enquiry.origin}</span>}
                  {enquiry.destination && <span>To: {enquiry.destination}</span>}
                  {enquiry.productCategory && <span>Category: {enquiry.productCategory}</span>}
                </div>
              </div>
            )}

            <p className="enquiry-panel__footnote">
              <Icon name="info" size={14} />
              <span>{HERO_DATA.enquiryPanel.note}</span>
            </p>
          </aside>
        </div>
      </div>

      <div className="hero__highlights" aria-label="Primary trade highlights">
        <div className="container">
          <ul className="hero__highlights-grid">
            {HERO_DATA.highlights.map((item) => (
              <li key={item.id} className="hero__highlight">
                <span className="hero__highlight-icon">
                  <Icon name={item.icon} size={20} />
                </span>
                <div>
                  <h2 className="hero__highlight-title">{item.title}</h2>
                  <p className="hero__highlight-desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
