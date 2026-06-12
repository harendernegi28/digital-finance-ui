import React from 'react';

/**
 * Modal — centered dialog with overlay. Controlled via `open` + `onClose`.
 * Provide `title`, optional `subtitle`, body children, and a `footer` (usually buttons).
 */
export function Modal({ open, onClose, title, subtitle, footer, size = 'md', children }) {
  if (!open) return null;
  const stop = e => e.stopPropagation();
  return (
    <div className="hn-modal-overlay" onClick={onClose}>
      <div className={['hn-modal', size !== 'md' ? `hn-modal--${size}` : ''].filter(Boolean).join(' ')} role="dialog" aria-modal="true" onClick={stop}>
        {(title || onClose) && (
          <div className="hn-modal__header">
            <div>
              {title && <div className="hn-modal__title">{title}</div>}
              {subtitle && <div className="hn-modal__subtitle">{subtitle}</div>}
            </div>
            {onClose && (
              <button className="hn-btn hn-btn--ghost hn-btn--icon hn-btn--sm" aria-label="Close" onClick={onClose}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            )}
          </div>
        )}
        {children != null && <div className="hn-modal__body">{children}</div>}
        {footer && <div className="hn-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}
