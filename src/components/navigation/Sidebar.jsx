import React from 'react';

/** Sidebar — vertical app navigation rail. Compose with SidebarSection and NavItem. */
export function Sidebar({ brand, brandName, children, className = '', ...rest }) {
  return (
    <nav className={['hn-sidebar', className].filter(Boolean).join(' ')} {...rest}>
      {(brand || brandName) && (
        <div className="hn-sidebar__brand">
          {brand && <span className="hn-sidebar__logo">{brand}</span>}
          {brandName && <span className="hn-sidebar__name">{brandName}</span>}
        </div>
      )}
      {children}
    </nav>
  );
}

/** A labelled group heading inside the sidebar. */
export function SidebarSection({ children }) {
  return <div className="hn-sidebar__section">{children}</div>;
}
