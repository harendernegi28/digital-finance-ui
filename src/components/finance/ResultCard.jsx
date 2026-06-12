import React from 'react';

/**
 * ResultCard — displays a primary computed figure with an optional breakdown list and split bar.
 * `items`: array of { label, value, color } — rendered as legend rows and an allocation bar.
 */
export function ResultCard({
  label, value, valueTone = 'default', delta,
  items = [], showBar = true, footnote, className = '', ...rest
}) {
  const total = items.reduce((s, it) => s + (Number(it.amount) || 0), 0);
  const valueClass = valueTone === 'brand' ? 'hn-result__value--brand'
    : valueTone === 'positive' ? 'hn-result__value--pos' : '';
  return (
    <div className={['hn-result', className].filter(Boolean).join(' ')} {...rest}>
      {label && <span className="hn-result__label">{label}</span>}
      {value != null && <div className={['hn-result__value', valueClass].filter(Boolean).join(' ')}>{value}</div>}
      {delta && <span className="hn-result__delta" style={{ color: 'var(--green-600)' }}>{delta}</span>}

      {showBar && items.length > 0 && total > 0 && (
        <div className="hn-result__bar">
          {items.map((it, i) => (
            <span key={i} style={{ width: `${((Number(it.amount) || 0) / total) * 100}%`, background: it.color || 'var(--brand)' }}></span>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="hn-result__items">
          {items.map((it, i) => (
            <div className="hn-result__item" key={i}>
              <span className="hn-result__item-label">
                {it.color && <span className="hn-result__item-dot" style={{ background: it.color }}></span>}
                {it.label}
              </span>
              <span className="hn-result__item-value">{it.value}</span>
            </div>
          ))}
        </div>
      )}

      {footnote && <div className="hn-result__foot">{footnote}</div>}
    </div>
  );
}
