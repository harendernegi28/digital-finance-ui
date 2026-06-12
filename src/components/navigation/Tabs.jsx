import React from 'react';

/** Tabs — horizontal segmented navigation. Controlled via `value` + `onChange`. */
export function Tabs({ items = [], value, onChange, className = '', ...rest }) {
  return (
    <div className={['hn-tabs', className].filter(Boolean).join(' ')} role="tablist" {...rest}>
      {items.map(item => {
        const id = typeof item === 'string' ? item : item.id;
        const label = typeof item === 'string' ? item : item.label;
        return (
          <button
            key={id}
            role="tab"
            aria-selected={value === id}
            className={['hn-tab', value === id ? 'hn-tab--active' : ''].filter(Boolean).join(' ')}
            onClick={() => onChange && onChange(id)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
