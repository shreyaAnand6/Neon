/**
 * Reusable editorial section heading block supporting light and dark surfaces.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  tone = 'light',
  align = 'left',
}) {
  return (
    <div
      className={`section-heading section-heading--${tone} section-heading--${align}`}
    >
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 id={headingId} className="section-heading__title">
        {title}
      </h2>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}
