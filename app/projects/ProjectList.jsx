'use client';

import { useEffect, useRef, useState } from 'react';

const orders = { newest: '최신순', oldest: '오래된순' };

function SortPicker({ order, onChange }) {
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!picker.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current.focus();
  }

  function handleKey(event) {
    if (event.key === 'Escape' && open) close();
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    setOpen(true);
    const options = picker.current.querySelectorAll('.sort-options button');
    const current = Array.from(options).indexOf(event.target);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const start = current < 0 && step < 0 ? 0 : current;
    const next = options[(start + step + options.length) % options.length];
    requestAnimationFrame(() => next.focus());
  }

  return (
    <div className="sort-picker" ref={picker} onKeyDown={handleKey}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <button type="button" ref={trigger} aria-expanded={open} aria-controls="sort-options"
        aria-label={`작업물 정렬, ${orders[order]}`} onClick={() => setOpen(!open)}>
        {orders[order]}
        <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
          <path d="M2 2l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>
      <div className="sort-options" id="sort-options" hidden={!open}>
        {Object.entries(orders).map(([value, label]) => (
          <button key={value} type="button" aria-pressed={order === value}
            onClick={() => { onChange(value); close(); }}>
            {label}
            {order === value && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectList({ items }) {
  const [order, setOrder] = useState('newest');
  const direction = order === 'newest' ? -1 : 1;
  const sorted = [...items].sort((a, b) => {
    if (a.year !== b.year) return direction * (a.year - b.year);
    // Keep undated months last within their year in either direction.
    if (!a.month || !b.month) return Number(Boolean(b.month)) - Number(Boolean(a.month));
    return direction * (a.month - b.month);
  });

  return (
    <>
      <div className="projects-heading">
        <h1>작업물</h1>
        <SortPicker order={order} onChange={setOrder} />
      </div>
      <div className="project-grid">{sorted.map(item => item.card)}</div>
    </>
  );
}
