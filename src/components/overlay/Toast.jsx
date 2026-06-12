import React from 'react';

const ICONS = {
  success: <polyline points="20 6 9 17 4 12" />,
  danger: <g><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></g>,
  info: <g><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></g>,
};

/** Toast — transient notification on a dark surface. Pass `variant`, `title`, `message`, `onClose`. */
export function Toast({ variant = 'info', title, message, onClose, className = '', ...rest }) {
  return (
    <div className={['hn-toast', `hn-toast--${variant}`, className].filter(Boolean).join(' ')} role="status" {...rest}>
      {ICONS[variant] && (
        <span className="hn-toast__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{ICONS[variant]}</svg>
        </span>
      )}
      <div className="hn-toast__body">
        {title && <div className="hn-toast__title">{title}</div>}
        {message && <div className="hn-toast__msg">{message}</div>}
      </div>
      {onClose && (
        <span className="hn-toast__close" role="button" aria-label="Dismiss" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </span>
      )}
    </div>
  );
}
