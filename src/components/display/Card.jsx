import React from 'react';

/**
 * Card — surface container. Provide `title`/`subtitle` for a header, `footer` for a footer bar,
 * or just children for a plain padded body.
 */
export function Card({
  title, subtitle, headerAction, footer,
  interactive = false, flat = false, padded = true,
  children, className = '', ...rest
}) {
  const classes = [
    'hn-card',
    flat ? 'hn-card--flat' : '',
    interactive ? 'hn-card--interactive' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <div className={classes} {...rest}>
      {(title || headerAction) && (
        <div className="hn-card__header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            {title && <div className="hn-card__title">{title}</div>}
            {subtitle && <div className="hn-card__subtitle">{subtitle}</div>}
          </div>
          {headerAction}
        </div>
      )}
      {children != null && (padded ? <div className="hn-card__body">{children}</div> : children)}
      {footer && <div className="hn-card__footer">{footer}</div>}
    </div>
  );
}
