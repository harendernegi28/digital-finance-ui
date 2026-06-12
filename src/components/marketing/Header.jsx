import React from 'react';

/**
 * Header — top navigation bar for marketing and app pages.
 * Provide `brand`/`brandName`, `links` (array of {label, href, active}), and `actions` nodes.
 * On narrow screens the nav collapses into a hamburger menu that reveals the links + actions.
 */
export function Header({
  brand = 'H', brandName = 'Hawthorne', href = '#',
  links = [], actions, sticky = false, className = '', ...rest
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <header className={['hn-header', sticky ? 'hn-header--sticky' : '', open ? 'hn-header--open' : '', className].filter(Boolean).join(' ')} {...rest}>
      <a className="hn-header__brand" href={href}>
        <span className="hn-header__logo">{brand}</span>
        <span className="hn-header__name">{brandName}</span>
      </a>
      <nav className="hn-header__nav">
        {links.map((l, i) => (
          <a key={i} href={l.href || '#'} onClick={l.onClick}
            className={['hn-header__link', l.active ? 'hn-header__link--active' : ''].filter(Boolean).join(' ')}>
            {l.label}
          </a>
        ))}
      </nav>
      <span className="hn-header__spacer"></span>
      {actions && <div className="hn-header__actions">{actions}</div>}
      <button
        className="hn-header__menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {open
            ? <g><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></g>
            : <g><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></g>}
        </svg>
      </button>

      {/* Mobile dropdown panel */}
      <div className="hn-header__sheet" hidden={!open}>
        <nav className="hn-header__sheet-nav">
          {links.map((l, i) => (
            <a key={i} href={l.href || '#'}
              onClick={(e) => { setOpen(false); l.onClick && l.onClick(e); }}
              className={['hn-header__sheet-link', l.active ? 'hn-header__sheet-link--active' : ''].filter(Boolean).join(' ')}>
              {l.label}
            </a>
          ))}
        </nav>
        {actions && <div className="hn-header__sheet-actions">{actions}</div>}
      </div>
    </header>
  );
}
