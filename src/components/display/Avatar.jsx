import React from 'react';

/** Avatar — user image or initials. Provide `src` for a photo or `initials` as fallback. */
export function Avatar({ src, alt, initials, size = 'md', className = '', ...rest }) {
  const classes = [
    'hn-avatar',
    size !== 'md' ? `hn-avatar--${size}` : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <span className={classes} {...rest}>
      {src ? <img src={src} alt={alt || ''} /> : (initials || '')}
    </span>
  );
}
