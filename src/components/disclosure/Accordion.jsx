import React from 'react';

/**
 * Accordion — collapsible disclosure list, ideal for FAQs.
 * `items`: array of { question, answer } (or { title, content }).
 * Set `allowMultiple` to keep more than one panel open.
 */
export function Accordion({ items = [], defaultOpen = [0], allowMultiple = false, flush = false, className = '', ...rest }) {
  const [open, setOpen] = React.useState(() => new Set(defaultOpen));
  const toggle = (i) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };
  return (
    <div className={['hn-accordion', flush ? 'hn-accordion--flush' : '', className].filter(Boolean).join(' ')} {...rest}>
      {items.map((it, i) => {
        const isOpen = open.has(i);
        const q = it.question != null ? it.question : it.title;
        const a = it.answer != null ? it.answer : it.content;
        return (
          <div className={['hn-accordion__item', isOpen ? 'hn-accordion__item--open' : ''].filter(Boolean).join(' ')} key={i}>
            <button className="hn-accordion__trigger" aria-expanded={isOpen} onClick={() => toggle(i)}>
              <span>{q}</span>
              <span className="hn-accordion__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
              </span>
            </button>
            <div className="hn-accordion__panel">
              <div className="hn-accordion__panel-inner">
                <div className="hn-accordion__content">{a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
