import portTerminalImage from '../assets/port-terminal.jpg';
import qualityInspectionImage from '../assets/quality-inspection.jpg';
import {
  CUSTOMS_DATA,
  DOCUMENTATION_DATA,
  QUALITY_ASSURANCE_DATA,
} from '../data/neon';
import { Icon } from './Icons';
import { SectionHeading } from './SectionHeading';

/**
 * Section 7 (Documentation & Compliance) — Compact register ledger.
 * Section 8 (Customs & Trade Compliance) — Editorial image/text split.
 * Section 9 (Quality Assurance) — Reversed text/image matrix split.
 */
export function ComplianceQualitySection() {
  return (
    <>
      {/* SECTION 7 — DOCUMENTATION & COMPLIANCE */}
      <section
        id={DOCUMENTATION_DATA.id}
        className="section section--stone"
        aria-labelledby="documentation-heading"
      >
        <div className="container">
          <div className="doc-layout">
            <div className="doc-layout__sidebar">
              <SectionHeading
                headingId="documentation-heading"
                eyebrow={DOCUMENTATION_DATA.eyebrow}
                title={DOCUMENTATION_DATA.title}
                description={DOCUMENTATION_DATA.description}
              />

              <div className="doc-schematic" aria-hidden="true">
                <div className="doc-schematic__head">
                  <Icon name="fileText" size={18} />
                  <span>Standard Export / Import Dossier</span>
                </div>
                <svg viewBox="0 0 280 96" className="doc-schematic__svg" fill="none">
                  <rect x="6" y="10" width="268" height="76" rx="2" stroke="currentColor" strokeOpacity="0.2" />
                  <line x1="24" y1="30" x2="110" y2="30" stroke="#C4632D" strokeWidth="2.5" />
                  <line x1="24" y1="48" x2="210" y2="48" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
                  <line x1="24" y1="62" x2="184" y2="62" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" />
                  <circle cx="242" cy="48" r="14" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" />
                  <path d="m236 48 4 4 8-8" stroke="#C4632D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="doc-schematic__caption">
                  Core records aligned before vessel loading or air dispatch to minimize
                  declaration mismatches.
                </p>
              </div>
            </div>

            <div className="doc-register" role="list" aria-label="Trade documentation list">
              {DOCUMENTATION_DATA.items.map((doc) => (
                <article key={doc.id} className="doc-register__row" role="listitem">
                  <span className="doc-register__code">{doc.code}</span>
                  <div className="doc-register__body">
                    <h3 className="doc-register__title">{doc.title}</h3>
                    <p className="doc-register__desc">{doc.description}</p>
                  </div>
                  <span className="doc-register__check" aria-hidden="true">
                    <Icon name="check" size={16} />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — CUSTOMS & TRADE COMPLIANCE */}
      <section
        id={CUSTOMS_DATA.id}
        className="section section--white"
        aria-labelledby="customs-heading"
      >
        <div className="container">
          <div className="editorial-split">
            <figure className="editorial-split__media">
              <div className="media-frame media-frame--four-three">
                <img
                  src={portTerminalImage}
                  alt="Elevated twilight view of gantry cranes and stacked shipping containers at a maritime port terminal"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="media-caption">
                Pre-arrival documentation coordination supports smoother customs filing across
                international ports of entry.
              </figcaption>
            </figure>

            <div className="editorial-split__content">
              <SectionHeading
                headingId="customs-heading"
                eyebrow={CUSTOMS_DATA.eyebrow}
                title={CUSTOMS_DATA.title}
                description={CUSTOMS_DATA.description}
              />

              <ul className="ruled-list">
                {CUSTOMS_DATA.items.map((item, index) => (
                  <li key={item.id} className="ruled-list__item">
                    <span className="ruled-list__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="ruled-list__title">{item.title}</h3>
                      <p className="ruled-list__desc">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — QUALITY ASSURANCE */}
      <section
        id={QUALITY_ASSURANCE_DATA.id}
        className="section section--warm"
        aria-labelledby="quality-heading"
      >
        <div className="container">
          <div className="editorial-split editorial-split--reverse">
            <div className="editorial-split__content">
              <SectionHeading
                headingId="quality-heading"
                eyebrow={QUALITY_ASSURANCE_DATA.eyebrow}
                title={QUALITY_ASSURANCE_DATA.title}
                description={QUALITY_ASSURANCE_DATA.description}
              />

              <div className="spec-matrix">
                {QUALITY_ASSURANCE_DATA.items.map((item) => (
                  <article key={item.id} className="spec-matrix__cell">
                    <span className="spec-matrix__icon">
                      <Icon name="shieldCheck" size={17} />
                    </span>
                    <h3 className="spec-matrix__title">{item.title}</h3>
                    <p className="spec-matrix__desc">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <figure className="editorial-split__media">
              <div className="media-frame media-frame--four-three">
                <img
                  src={qualityInspectionImage}
                  alt="Logistics inspector verifying sealed unbranded corrugated export cartons on a pallet"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="media-caption">
                Structured verification checkpoints confirm product specs, export packaging,
                and inspection documentation prior to sealing.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
