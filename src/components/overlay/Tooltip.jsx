import React from 'react';

/** Tooltip — hover label positioned above its child. Wrap a single trigger element. */
export function Tooltip({ label, children, className = '' }) {
  return (
    <span className={['hn-tooltip-wrap', className].filter(Boolean).join(' ')}>
      {children}
      <span className="hn-tooltip" role="tooltip">{label}</span>
    </span>
  );
}
