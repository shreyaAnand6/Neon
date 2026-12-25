import { GLOBAL_NETWORK_DATA, TRUST_DATA, WHY_NEON_DATA } from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { Icon } from './Icons';
import { SectionHeading } from './SectionHeading';

/**
 * Section 13 (Global Buyers & Suppliers) — Dark bilateral partnership layout.
 * Section 14 (Why Businesses Choose Neon) — Editorial manifesto split.
 * Section 15 (Trusted by Businesses Worldwide) — Honest verification policy & slots.
 */
export function NetworkTrustSection() {
  const { prefillAndScrollToContact } = useEnquiry();

  return (
    <>
      {/* SECTION 13 — GLOBAL BUYERS & SUPPLIERS */}
      <section
        id={GLOBAL_NETWORK_DATA.id}
        className="section section--navy"
        aria-labelledby="global-network-heading"
      >
        <div className="container">
          <div className="network-split">
            <div className="network-split__intro">
              <SectionHeading
                headingId="global-network-heading"
                eyebrow={GLOBAL_NETWORK_DATA.eyebrow}
                title={GLOBAL_NETWORK_DATA.title}
                description={GLOBAL_NETWORK_DATA.description}
                tone="dark"
              />

              <div className="corridor-schematic" aria-hidden="true">
                <svg viewBox="0 0 360 112" className="corridor-schematic__svg" fill="none">
                  <path
                    d="M28 76 C 110 18, 250 18, 332 76"
                    stroke="#C4632D"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <path
                    d="M28 76 C 120 98, 240 98, 332 76"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.5"
                  />
                  <circle cx="28" cy="76" r="8" fill="#0B1B2E" stroke="#C4632D" strokeWidth="2.5" />
                  <circle cx="180" cy="36" r="5" fill="#C4632D" />
                  <circle cx="332" cy="76" r="8" fill="#0B1B2E" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x="12" y="102" fill="rgba(255,255,255,0.72)" fontSize="11">
                    Suppliers
                  </text>
                  <text x="150" y="20" fill="#D4743D" fontSize="11">
                    Neon Trade Desk
                  </text>
                  <text x="308" y="102" fill="rgba(255,255,255,0.72)" fontSize="11">
                    Buyers
                  </text>
                </svg>
              </div>

              <div className="network-cta-box">
                <p>{GLOBAL_NETWORK_DATA.cta.description}</p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() =>
                    prefillAndScrollToContact(
                      { enquiryIntent: 'partner', tradeType: 'both' },
                      'global-network',
                    )
                  }
                >
                  <Icon name="handshake" size={17} />
                  <span>{GLOBAL_NETWORK_DATA.cta.label}</span>
                  <Icon name="arrowRight" size={16} />
                </button>
              </div>
            </div>

            <div className="network-grid">
              {GLOBAL_NETWORK_DATA.items.map((item, index) => (
                <article key={item.id} className="network-grid__item">
                  <span className="network-grid__index">
                    {index < 2 ? 'Network' : 'Engagement'} &middot;{' '}
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="network-grid__title">{item.title}</h3>
                  <p className="network-grid__desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14 — WHY BUSINESSES CHOOSE NEON */}
      <section
        id={WHY_NEON_DATA.id}
        className="section section--white"
        aria-labelledby="about-heading"
      >
        <div className="container">
          <div className="manifesto-split">
            <div className="manifesto-split__lead">
              <SectionHeading
                headingId="about-heading"
                eyebrow={WHY_NEON_DATA.eyebrow}
                title={WHY_NEON_DATA.title}
                description={WHY_NEON_DATA.description}
              />
              <blockquote className="manifesto-quote">
                Clear scope, disciplined documentation, and steady cross-border coordination
                built for long-term commercial trade relationships.
              </blockquote>
            </div>

            <ol className="manifesto-list">
              {WHY_NEON_DATA.pillars.map((pillar, index) => (
                <li key={pillar.id} className="manifesto-list__item">
                  <span className="manifesto-list__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="manifesto-list__title">{pillar.title}</h3>
                    <p className="manifesto-list__desc">{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 15 — TRUSTED BY BUSINESSES WORLDWIDE */}
      <section
        id={TRUST_DATA.id}
        className="section section--warm"
        aria-labelledby="trust-heading"
      >
        <div className="container">
          <div className="section-top-split">
            <SectionHeading
              headingId="trust-heading"
              eyebrow={TRUST_DATA.eyebrow}
              title={TRUST_DATA.title}
              description={TRUST_DATA.description}
            />
            <div className="integrity-badge">
              <Icon name="shieldCheck" size={18} />
              <span>{TRUST_DATA.verificationNote}</span>
            </div>
          </div>

          <div className="trust-grid">
            {TRUST_DATA.slots.map((slot) => (
              <article key={slot.id} className="trust-slot">
                <p className="trust-slot__status">{slot.status}</p>
                <h3 className="trust-slot__title">{slot.title}</h3>
                <p className="trust-slot__desc">{slot.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
