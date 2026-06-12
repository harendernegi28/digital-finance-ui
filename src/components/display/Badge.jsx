import React from 'react';

/** Badge — compact status pill. Set `dot` for a leading status dot. */
export function Badge({ children, variant = 'neutral', dot = false, className = '', ...rest }) {
  const classes = [
    'hn-badge',
    variant !== 'neutral' ? `hn-badge--${variant}` : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <span className={classes} {...rest}>
      {dot && <span className="hn-dot"></span>}
      {children}
    </span>
  );
}
