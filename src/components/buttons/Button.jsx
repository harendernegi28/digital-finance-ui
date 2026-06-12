import React from 'react';

/**
 * Button — primary action control for the HN Design System.
 * Variants: primary | secondary | ghost | brand-subtle | danger
 * Sizes: sm | md | lg
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  type = 'button',
  leadingIcon,
  trailingIcon,
  className = '',
  ...rest
}) {
  const classes = [
    'hn-btn',
    `hn-btn--${variant}`,
    size !== 'md' ? `hn-btn--${size}` : '',
    block ? 'hn-btn--block' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
