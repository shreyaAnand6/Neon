import { PROCUREMENT_DATA, PROCUREMENT_NETWORK_DATA } from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { Icon } from './Icons';
import { SectionHeading } from './SectionHeading';

/**
 * Section 5 (Procurement Solutions) — Full-width deep-navy editorial split.
 * Section 6 (Why Choose Our Procurement Network?) — Hairline advantage ledger.
 */
export function ProcurementSection() {
  const { prefillAndScrollToContact } = useEnquiry();

  return (
    <>
      {/* SECTION 5 — PROCUREMENT SOLUTIONS */}
      <section
        id={PROCUREMENT_DATA.id}
        className="section section--navy"
        aria-labelledby="procurement-heading"
      >
        <div className="container">
          <div className="procurement-split">
            <div className="procurement-split__intro">
              <SectionHeading
                headingId="procurement-heading"
                eyebrow={PROCUREMENT_DATA.eyebrow}
                title={PROCUREMENT_DATA.title}
                description={PROCUREMENT_DATA.description}
                tone="dark"
              />

              <div className="procurement-split__rule" />

              <p className="procurement-split__note">
                From single-category sourcing mandates to recurring container-load orders,
                procurement stays aligned with packaging, inspection, and freight readiness.
              </p>

              <button
                type="button"
                className="btn btn--primary"
                onClick={() =>
                  prefillAndScrollToContact(
                    { enquiryIntent: 'trade', tradeType: 'import' },
                    'procurement',
                  )
                }
              >
                Discuss Procurement Scope
                <Icon name="arrowRight" size={16} />
              </button>
            </div>

            <ol className="procurement-ledger">
              {PROCUREMENT_DATA.items.map((item, index) => (
                <li key={item.id} className="procurement-ledger__item">
                  <span className="procurement-ledger__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="procurement-ledger__title">{item.title}</h3>
                    <p className="procurement-ledger__desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE OUR PROCUREMENT NETWORK? */}
      <section
        id={PROCUREMENT_NETWORK_DATA.id}
        className="section section--white"
        aria-labelledby="procurement-network-heading"
      >
        <div className="container">
          <SectionHeading
            headingId="procurement-network-heading"
            eyebrow={PROCUREMENT_NETWORK_DATA.eyebrow}
            title={PROCUREMENT_NETWORK_DATA.title}
            description={PROCUREMENT_NETWORK_DATA.description}
          />

          <div className="advantage-strip">
            {PROCUREMENT_NETWORK_DATA.items.map((item, index) => (
              <article key={item.id} className="advantage-strip__item">
                <span className="advantage-strip__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="advantage-strip__title">{item.title}</h3>
                <p className="advantage-strip__desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="editorial-callout">
            <span className="editorial-callout__icon">
              <Icon name="info" size={18} />
            </span>
            <p>
              <strong>Sourcing Discipline:</strong> Neon evaluates supplier suitability
              against order requirements, documentation discipline, and export readiness —
              never presenting unverified claims or artificial benchmark figures.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
