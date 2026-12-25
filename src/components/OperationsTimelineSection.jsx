import warehouseImage from '../assets/warehouse-interior.jpg';
import {
  PROCESS_DATA,
  SUPPLY_CHAIN_DATA,
  WAREHOUSING_DATA,
} from '../data/neon';
import { Icon } from './Icons';
import { SectionHeading } from './SectionHeading';

/**
 * Section 10 (End-to-End Logistics Supply Chain Operations) — Dark connected 8-stage flow.
 * Section 11 (How Neon Global Trade Works) — Vertical editorial timeline.
 * Section 12 (Warehousing & Distribution) — Image-led showcase band + hairline grid.
 */
export function OperationsTimelineSection() {
  return (
    <>
      {/* SECTION 10 — END-TO-END LOGISTICS SUPPLY CHAIN OPERATIONS */}
      <section
        id={SUPPLY_CHAIN_DATA.id}
        className="section section--navy"
        aria-labelledby="supply-chain-heading"
      >
        <div className="container">
          <div className="section-top-split section-top-split--dark">
            <SectionHeading
              headingId="supply-chain-heading"
              eyebrow={SUPPLY_CHAIN_DATA.eyebrow}
              title={SUPPLY_CHAIN_DATA.title}
              description={SUPPLY_CHAIN_DATA.description}
              tone="dark"
            />
            <div className="phase-legend" aria-label="Supply chain stages overview">
              <span>8 sequential operating stages</span>
              <span>Origin sourcing through final delivery</span>
            </div>
          </div>

          <ol className="chain-grid">
            {SUPPLY_CHAIN_DATA.stages.map((stage, index) => (
              <li key={stage.step} className="chain-step">
                <div className="chain-step__track">
                  <span className="chain-step__num">{stage.step}</span>
                  {index < SUPPLY_CHAIN_DATA.stages.length - 1 && (
                    <span className="chain-step__connector" aria-hidden="true" />
                  )}
                </div>
                <h3 className="chain-step__title">{stage.title}</h3>
                <p className="chain-step__desc">{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 11 — HOW GLOBAL TRADE WORKS */}
      <section
        id={PROCESS_DATA.id}
        className="section section--white"
        aria-labelledby="how-it-works-heading"
      >
        <div className="container">
          <div className="timeline-layout">
            <div className="timeline-layout__intro">
              <SectionHeading
                headingId="how-it-works-heading"
                eyebrow={PROCESS_DATA.eyebrow}
                title={PROCESS_DATA.title}
                description={PROCESS_DATA.description}
              />
              <p className="timeline-layout__note">
                Each engagement follows documented checkpoints so buyers and suppliers stay
                aligned before cargo moves across borders.
              </p>
            </div>

            <ol className="vertical-timeline">
              {PROCESS_DATA.steps.map((step) => (
                <li key={step.number} className="vertical-timeline__item">
                  <span className="vertical-timeline__marker" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="vertical-timeline__content">
                    <h3 className="vertical-timeline__title">{step.title}</h3>
                    <p className="vertical-timeline__desc">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 12 — WAREHOUSING & DISTRIBUTION */}
      <section
        id={WAREHOUSING_DATA.id}
        className="section section--stone"
        aria-labelledby="warehousing-heading"
      >
        <div className="container">
          <div className="section-top-split">
            <SectionHeading
              headingId="warehousing-heading"
              eyebrow={WAREHOUSING_DATA.eyebrow}
              title={WAREHOUSING_DATA.title}
              description={WAREHOUSING_DATA.description}
            />
            <p className="section-top-split__aside">
              Storage, consolidation, and regional distribution workflows aligned directly
              with vessel cut-offs, flight schedules, and inland deliveries.
            </p>
          </div>

          <figure className="warehouse-banner">
            <div className="media-frame media-frame--banner">
              <img
                src={warehouseImage}
                alt="Clean international logistics warehouse interior with deep-navy pallet racking and neatly wrapped export cargo"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="warehouse-banner__caption">
              <span>Staging &amp; Consolidation Operations</span>
              <span>
                Status updates are coordinated through confirmed carrier milestones — no
                simulated live tracking displays.
              </span>
            </figcaption>
          </figure>

          <div className="warehouse-grid">
            {WAREHOUSING_DATA.items.map((item, index) => (
              <article
                key={item.id}
                className={`warehouse-grid__item${index >= 3 ? ' warehouse-grid__item--wide' : ''}`}
              >
                <span className="warehouse-grid__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="warehouse-grid__title">{item.title}</h3>
                <p className="warehouse-grid__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
