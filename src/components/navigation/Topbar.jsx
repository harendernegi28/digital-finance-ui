import React from 'react';

/** Topbar — page header bar. `title` on the left, action children pushed to the right. */
export function Topbar({ title, children, className = '', ...rest }) {
  return (
    <header className={['hn-topbar', className].filter(Boolean).join(' ')} {...rest}>
      {title && <div className="hn-topbar__title">{title}</div>}
      <div className="hn-topbar__spacer"></div>
      {children}
    </header>
  );
}
