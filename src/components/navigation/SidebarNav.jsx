import React from 'react';
import { Sidebar, SidebarSection } from '../navigation/Sidebar.jsx';
import { NavItem } from '../navigation/NavItem.jsx';

/**
 * SidebarNav — data-driven sidebar. Renders Sidebar + NavItems from an `items` array,
 * tracking the active id via `value`/`onChange`. Supports section dividers and footer content.
 * items: array of { id, label, icon, badge } or { section: 'Label' }.
 */
export function SidebarNav({ brand = 'H', brandName = 'Hawthorne', items = [], value, onChange, footer, className = '', ...rest }) {
  return (
    <Sidebar brand={brand} brandName={brandName} className={className} {...rest}>
      {items.map((it, i) => {
        if (it.section) return <SidebarSection key={`s-${i}`}>{it.section}</SidebarSection>;
        return (
          <NavItem
            key={it.id}
            icon={it.icon}
            badge={it.badge}
            active={value === it.id}
            onClick={() => onChange && onChange(it.id)}
          >
            {it.label}
          </NavItem>
        );
      })}
      {footer}
    </Sidebar>
  );
}
