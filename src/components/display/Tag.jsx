import React from 'react';

/** Tag — neutral label, optionally removable via `onRemove`. */
export function Tag({ children, onRemove, className = '', ...rest }) {
  return (
    <span className={['hn-tag', className].filter(Boolean).join(' ')} {...rest}>
      {children}
      {onRemove && (
        <span className="hn-tag__close" role="button" aria-label="Remove" onClick={onRemove}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </span>
      )}
    </span>
  );
}
