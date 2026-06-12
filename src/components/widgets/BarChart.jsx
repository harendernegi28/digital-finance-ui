import React from 'react';

/** BarChart — lightweight bar mini-chart. `data` is an array of numbers; `accentIndex` highlights one bar. */
export function BarChart({ data = [], accentIndex = -1, height = 64, className = '', ...rest }) {
  const max = Math.max(...data, 1);
  return (
    <div className={['hn-bars', className].filter(Boolean).join(' ')} style={{ height }} {...rest}>
      {data.map((v, i) => (
        <div
          key={i}
          className={['hn-bars__bar', i === accentIndex ? 'hn-bars__bar--accent' : ''].filter(Boolean).join(' ')}
          style={{ height: `${(v / max) * 100}%` }}
        ></div>
      ))}
    </div>
  );
}
