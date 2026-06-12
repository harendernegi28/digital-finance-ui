import React from 'react';

/** ProgressBar — horizontal progress/goal bar. `value` 0–100. */
export function ProgressBar({ value = 0, variant = 'brand', label, showValue = false, className = '', ...rest }) {
  const pct = Math.max(0, Math.min(100, value));
  const fillClass = variant !== 'brand' ? `hn-progress__fill--${variant}` : '';
  return (
    <div className={['hn-progress', className].filter(Boolean).join(' ')} {...rest}>
      <div className="hn-progress__track">
        <div className={['hn-progress__fill', fillClass].filter(Boolean).join(' ')} style={{ width: pct + '%' }}></div>
      </div>
      {(label || showValue) && (
        <div className="hn-progress__meta">
          <span>{label}</span>
          {showValue && <span>{Math.round(pct)}%</span>}
        </div>
      )}
    </div>
  );
}
