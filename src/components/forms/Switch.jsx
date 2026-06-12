import React from 'react';

/** Switch — boolean toggle. Pass `checked` and `onChange`, optionally a `label`. */
export function Switch({ label, className = '', ...rest }) {
  return (
    <label className={['hn-switch', className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="hn-track"><span className="hn-thumb"></span></span>
      {label && <span>{label}</span>}
    </label>
  );
}
