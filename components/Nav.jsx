'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import profileImg from '../resources/profile.png';
import { Shortcuts } from './Contacts';

const PAGES = [
  { href: '/', label: 'Home', icon: 'M3 11 12 3l9 8v10h-6v-7H9v7H3Z' },
  { href: '/about', label: 'About me', icon: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0Z' },
  { href: '/projects', label: 'Projects', icon: 'M3 5h7l2 3h9v12H3Z M3 11h18' },
  { href: '/log', label: 'Log', icon: 'M5 19a2 2 0 0 1 2-2h12V3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12 M9 8h6 M9 11h4' },
  { href: '/links', label: 'Links', icon: 'M10 14l4-4 M9 8l3-3a5 5 0 1 1 7 7l-3 3 M8 9l-3 3a5 5 0 1 0 7 7l3-3' },
];

export default function Nav() {
  const pathname = usePathname();
  const current = (href) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* 데스크톱 사이드바 */}
      <aside className="sidebar">
        <div>
          <div className="brand-row">
            <Image
              src={profileImg}
              alt="프로필 사진"
              className="brand-avatar"
              width={40}
              height={40}
              priority
            />
            <Link href="/" className="brand mono">LostJourney</Link>
          </div>
          <div className="brand-tag">Learn, Create, Dream</div>
          <ul className="nav-list">
            {PAGES.map((p) => {
              const active = current(p.href);
              return (
                <li key={p.href}>
                  <Link href={p.href} aria-current={active ? 'page' : undefined} className={active ? 'active' : ''}>
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={p.icon} /></svg>
                    {p.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <Shortcuts />
      </aside>

      {/* 모바일 상단 바 */}
      <div className="topbar">
        <div className="brand-row">
          <Image
            src={profileImg}
            alt="프로필 사진"
            className="brand-avatar brand-avatar-sm"
            width={28}
            height={28}
          />
          <Link href="/" className="brand mono">LostJourney</Link>
          <Shortcuts />
        </div>
        <nav className="topbar-nav">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={current(p.href) ? 'page' : undefined}>
              {p.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
