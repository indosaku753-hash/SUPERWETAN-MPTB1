'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/dashboard', icon: 'ti-layout-dashboard', label: 'Home' },
  { href: '/contacts', icon: 'ti-users', label: 'Kontak' },
  { href: '/campaign', icon: 'ti-plus', label: 'Campaign' },
  { href: '/sender', icon: 'ti-mail', label: 'Sender' },
  { href: '/profile', icon: 'ti-user', label: 'Profil' },
];

export default function BottomNav({ active }) {
  const pathname = usePathname();

  return (
    <nav className="bnav" aria-label="Navigasi utama">
      {ITEMS.map((item) => {
        const isActive = active
          ? active === item.href
          : pathname === item.href || pathname?.startsWith(item.href + '/');
        return (
          <Link key={item.href} href={item.href} className={`bni ${isActive ? 'on' : ''}`}>
            <i className={`ti ${item.icon}`} aria-hidden="true"></i>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
