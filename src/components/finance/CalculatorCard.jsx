import React from 'react';

/**
 * CalculatorCard — two-pane finance calculator shell. Inputs on the left, a result pane on the right.
 * Pass input controls as `children` and the result content via `result`.
 */
export function CalculatorCard({ title, subtitle, children, result, className = '', ...rest }) {
  return (
    <div className={['hn-calc', className].filter(Boolean).join(' ')} {...rest}>
      {(title || subtitle) && (
        <div className="hn-calc__head">
          {title && <div className="hn-calc__title">{title}</div>}
          {subtitle && <div className="hn-calc__subtitle">{subtitle}</div>}
        </div>
      )}
      <div className="hn-calc__grid">
        <div className="hn-calc__inputs">{children}</div>
        <div className="hn-calc__result">{result}</div>
      </div>
    </div>
  );
}

/**
 * CalculatorField — a labelled slider row with a live value pill. Controlled via `value`/`onChange`.
 * `onChange` receives the numeric value directly.
 */
export function CalculatorField({ label, value, display, min = 0, max = 100, step = 1, onChange, ...rest }) {
  return (
    <div className="hn-calc-field">
      <div className="hn-calc-field__top">
        <span className="hn-calc-field__label">{label}</span>
        <span className="hn-calc-field__value">{display != null ? display : value}</span>
      </div>
      <input
        type="range" className="hn-range"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange && onChange(Number(e.target.value))}
        {...rest}
      />
    </div>
  );
}
