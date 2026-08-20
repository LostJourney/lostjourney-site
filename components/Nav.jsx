'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const PAGES = [
  { num: '1', href: '/', label: 'Home' },
  { num: '2', href: '/about', label: 'About' },
  { num: '3', href: '/projects', label: 'Projects' },
  { num: '4', href: '/log', label: 'Log' },
  { num: '5', href: '/links', label: 'Links' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <>
      {/* 데스크톱 사이드바 */}
      <aside className="sidebar">
        <div>
          <Link href="/" className="brand mono">LostJourney</Link>
          <div className="brand-tag">// 배우고, 만들고, 기록합니다</div>
          <ul className="nav-list">
            {PAGES.map((p) => {
              const active = pathname === p.href;
              return (
                <li key={p.href}>
                  <Link href={p.href} className={active ? 'active' : ''}>
                    <span className="nav-num">{p.num}</span>
                    {p.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="version-tag">site v1.0.0 · 2026</div>
      </aside>

      {/* 모바일 상단 바 */}
      <div className="topbar">
        <Link href="/" className="brand mono">LostJourney</Link>
        <nav className="topbar-nav">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href}>
              {p.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
