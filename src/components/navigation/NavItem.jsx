import React from 'react';

/** NavItem — a single sidebar navigation row with icon, label, optional trailing badge. */
export function NavItem({ icon, children, active = false, badge, as = 'button', className = '', ...rest }) {
  const Comp = as;
  return (
    <Comp className={['hn-navitem', active ? 'hn-navitem--active' : '', className].filter(Boolean).join(' ')} {...rest}>
      {icon}
      <span>{children}</span>
      {badge != null && <span className="hn-navitem__badge">{badge}</span>}
    </Comp>
  );
}
