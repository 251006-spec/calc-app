'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: '割引・税込', href: '/' },
    { name: 'BMI計算', href: '/bmi' },
    { name: '電卓', href: '/dentaku' },
    { name: 'ドル換算', href: '/currency' },
  ];

  return (
    <header>
      <nav style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? 'bg-white' : ''}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}