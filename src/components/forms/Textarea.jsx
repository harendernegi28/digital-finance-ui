import React from 'react';

/** Textarea — multi-line text field with label and helper/error text. */
export function Textarea({ label, hint, error, required, id, className = '', ...rest }) {
  const fieldId = id || (label ? `hn-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return (
    <div className="hn-field">
      {label && <label className="hn-label" htmlFor={fieldId}>{label}{required && <span className="hn-req">*</span>}</label>}
      <textarea
        id={fieldId}
        className={['hn-textarea', error ? 'hn-textarea--error' : '', className].filter(Boolean).join(' ')}
        aria-invalid={!!error}
        {...rest}
      />
      {error
        ? <span className="hn-help hn-help--error">{error}</span>
        : hint && <span className="hn-help">{hint}</span>}
    </div>
  );
}
