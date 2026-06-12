import React from 'react';

/** Select — native dropdown styled to match HN inputs. Pass <option> children. */
export function Select({ label, hint, error, required, id, children, className = '', ...rest }) {
  const fieldId = id || (label ? `hn-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return (
    <div className="hn-field">
      {label && <label className="hn-label" htmlFor={fieldId}>{label}{required && <span className="hn-req">*</span>}</label>}
      <select id={fieldId} className={['hn-select', className].filter(Boolean).join(' ')} {...rest}>
        {children}
      </select>
      {error
        ? <span className="hn-help hn-help--error">{error}</span>
        : hint && <span className="hn-help">{hint}</span>}
    </div>
  );
}
