import React from 'react';

/**
 * Input — single-line text field. Supports label, helper/error text, and a leading icon affix.
 */
export function Input({
  label, hint, error, required, id,
  leadingIcon, className = '', ...rest
}) {
  const fieldId = id || (label ? `hn-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const inputEl = (
    <input
      id={fieldId}
      className={['hn-input', error ? 'hn-input--error' : '', className].filter(Boolean).join(' ')}
      aria-invalid={!!error}
      {...rest}
    />
  );
  return (
    <div className="hn-field">
      {label && <label className="hn-label" htmlFor={fieldId}>{label}{required && <span className="hn-req">*</span>}</label>}
      {leadingIcon
        ? <div className="hn-input-wrap"><span className="hn-affix">{leadingIcon}</span>{inputEl}</div>
        : inputEl}
      {error
        ? <span className="hn-help hn-help--error">{error}</span>
        : hint && <span className="hn-help">{hint}</span>}
    </div>
  );
}
