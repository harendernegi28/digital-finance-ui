import React from 'react';

/** Checkbox — labelled checkbox using the brand check style. */
export function Checkbox({ label, className = '', ...rest }) {
  return (
    <label className={['hn-check', className].filter(Boolean).join(' ')}>
      <input type="checkbox" {...rest} />
      <span className="hn-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
