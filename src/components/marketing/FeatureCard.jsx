import React from 'react';

/**
 * FeatureCard — icon + title + description tile for marketing feature grids.
 * Pass an `icon` node; optional `linkLabel`/`linkHref` for a "learn more" affordance.
 */
export function FeatureCard({
  icon, title, description, children, linkLabel, linkHref = '#',
  brandIcon = false, interactive = false, className = '', ...rest
}) {
  const classes = [
    'hn-feature',
    interactive || linkLabel ? 'hn-feature--interactive' : '',
    className,
  ].filter(Boolean).join(' ');
  const body = description != null ? description : children;
  return (
    <div className={classes} {...rest}>
      {icon && <div className={['hn-feature__icon', brandIcon ? 'hn-feature__icon--brand' : ''].filter(Boolean).join(' ')}>{icon}</div>}
      {title && <div className="hn-feature__title">{title}</div>}
      {body && <p className="hn-feature__desc">{body}</p>}
      {linkLabel && (
        <a className="hn-feature__link" href={linkHref}>
          {linkLabel}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
        </a>
      )}
    </div>
  );
}
