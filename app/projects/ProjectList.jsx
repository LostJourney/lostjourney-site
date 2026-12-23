'use client';

import { useState } from 'react';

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
        <select aria-label="작업물 정렬" value={order} onChange={event => setOrder(event.target.value)}>
          <option value="newest">최신순</option>
          <option value="oldest">오래된순</option>
        </select>
      </div>
      <div className="project-grid">{sorted.map(item => item.card)}</div>
    </>
  );
}
