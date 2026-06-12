import React from 'react';

/**
 * StatCard — KPI tile with label, big value, trend delta, and optional icon.
 * `delta` like { value: '+12.4%', direction: 'up' }.
 */
export function StatCard({ label, value, icon, delta, sub, className = '', ...rest }) {
  return (
    <div className={['hn-stat', className].filter(Boolean).join(' ')} {...rest}>
      <div className="hn-stat__head">
        <span className="hn-stat__label">{label}</span>
        {icon && <span className="hn-stat__icon">{icon}</span>}
      </div>
      <div className="hn-stat__value">{value}</div>
      {(delta || sub) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {delta && (
            <span className={`hn-stat__delta hn-stat__delta--${delta.direction === 'down' ? 'down' : 'up'}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {delta.direction === 'down'
                  ? <g><polyline points="22 17 13.5 8.5 8.5 13.5 2 7" /><polyline points="16 17 22 17 22 11" /></g>
                  : <g><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></g>}
              </svg>
              {delta.value}
            </span>
          )}
          {sub && <span className="hn-stat__sub">{sub}</span>}
        </div>
      )}
    </div>
  );
}
