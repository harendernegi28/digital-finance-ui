import React from 'react';

/**
 * HeroSection — top-of-page hero. Layouts: "split" (text + media), "center", default left.
 * Provide `eyebrow`, `title`, `subtitle`, `actions`, optional `note` and `media` (for split).
 */
export function HeroSection({
  eyebrow, title, subtitle, actions, note, media,
  layout = 'split', brand = false, className = '', ...rest
}) {
  const classes = [
    'hn-hero',
    layout === 'center' ? 'hn-hero--center' : '',
    layout === 'split' && media ? 'hn-hero--split' : '',
    brand ? 'hn-hero--brand' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <section className={classes} {...rest}>
      <div className="hn-hero__inner">
        <div className="hn-hero__content">
          {eyebrow && <span className="hn-hero__eyebrow">{eyebrow}</span>}
          {title && <h1 className="hn-hero__title">{title}</h1>}
          {subtitle && <p className="hn-hero__subtitle">{subtitle}</p>}
          {actions && <div className="hn-hero__actions">{actions}</div>}
          {note && <div className="hn-hero__note">{note}</div>}
        </div>
        {layout === 'split' && media && <div className="hn-hero__media">{media}</div>}
      </div>
    </section>
  );
}
