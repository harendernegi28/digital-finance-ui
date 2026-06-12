import React from 'react';

/** Radio — labelled radio button. Group by sharing a `name`. */
export function Radio({ label, className = '', ...rest }) {
  return (
    <label className={['hn-check', className].filter(Boolean).join(' ')}>
      <input type="radio" {...rest} />
      <span className="hn-box hn-box--radio"></span>
      {label && <span>{label}</span>}
    </label>
  );
}
