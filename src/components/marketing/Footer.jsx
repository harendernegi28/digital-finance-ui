import React from 'react';

/**
 * Footer — site footer with brand block, link columns, and a legal bottom bar.
 * `columns`: array of { title, links: [{label, href}] }. `social`: array of {icon, href, label}.
 */
export function Footer({
  brand = 'H', brandName = 'Hawthorne',
  tagline = 'Treasury, cards, and payments in one clean workspace.',
  columns = [], social = [], legal = [],
  copyright, className = '', ...rest
}) {
  const year = new Date().getFullYear();
  return (
    <footer className={['hn-footer', className].filter(Boolean).join(' ')}
      style={{ '--hn-footer-cols': columns.length || 3 }} {...rest}>
      <div className="hn-footer__inner">
        <div className="hn-footer__top">
          <div className="hn-footer__brand">
            <div className="hn-footer__brandrow">
              <span className="hn-footer__logo">{brand}</span>
              <span className="hn-footer__name">{brandName}</span>
            </div>
            <p className="hn-footer__tagline">{tagline}</p>
            {social.length > 0 && (
              <div className="hn-footer__social">
                {social.map((s, i) => (
                  <a key={i} href={s.href || '#'} aria-label={s.label}>{s.icon}</a>
                ))}
              </div>
            )}
          </div>
          {columns.map((col, i) => (
            <div className="hn-footer__column" key={i}>
              <div className="hn-footer__col-title">{col.title}</div>
              <div className="hn-footer__links">
                {col.links.map((l, j) => <a key={j} href={l.href || '#'}>{l.label}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="hn-footer__bottom">
          <div className="hn-footer__copy">{copyright || `© ${year} ${brandName}. All rights reserved.`}</div>
          {legal.length > 0 && (
            <div className="hn-footer__legal">
              {legal.map((l, i) => <a key={i} href={l.href || '#'}>{l.label}</a>)}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
