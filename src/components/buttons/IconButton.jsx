import React from 'react';

/**
 * IconButton — square, icon-only button. Pass an icon node (e.g. a Lucide SVG) as children.
 * Always provide aria-label for accessibility.
 */
export function IconButton({
  children,
  variant = 'secondary',
  size = 'md',
  className = '',
  'aria-label': ariaLabel,
  ...rest
}) {
  const classes = [
    'hn-btn', 'hn-btn--icon',
    `hn-btn--${variant}`,
    size !== 'md' ? `hn-btn--${size}` : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type="button" className={classes} aria-label={ariaLabel} {...rest}>
      {children}
    </button>
  );
}
