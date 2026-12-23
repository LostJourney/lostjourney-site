'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function PageMotion({ children }) {
  const pathname = usePathname();
  const content = useRef(null);

  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const root = content.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.style.setProperty('--arrival-delay', Math.min(index++, 5) * 110 + 'ms');
        target.classList.replace('awaiting-entry', 'arriving');
      }
    });
    const blocks = root.querySelectorAll(
      '.traveler, .postcards > a, .milestone, .project-card, .link-list > li, ol > li, .game-features > div, .game-gallery figure, :scope > p'
    );
    blocks.forEach(block => {
      block.classList.add('awaiting-entry');
      observer.observe(block);
    });
    return () => {
      observer.disconnect();
      blocks.forEach(block => block.classList.remove('awaiting-entry', 'arriving'));
    };
  }, [pathname]);

  return <div key={pathname} ref={content} className="content">{children}</div>;
}
