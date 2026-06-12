import React from 'react';
import { icons } from 'lucide-react';
function pascal(name){ return String(name).split('-').map(s=>s?s[0].toUpperCase()+s.slice(1):s).join(''); }
export function HNIcon({ n, name, size = 18, className, style }) {
  const Cmp = icons[pascal(n || name)];
  if (!Cmp) return null;
  return <Cmp size={size} className={className} style={style} aria-hidden="true" />;
}
