'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: '割引・税込', href: '/' },
    { name: 'BMI計算', href: '/bmi' },
    { name: '電卓', href: '/dentaku' },
  ];

  return (
    <header className="w-full max-w-md mx-auto pt-6 px-4">
      <nav className="grid grid-cols-3 gap-2 bg-slate-200/80 p-1.5 rounded-2xl shadow-inner">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`py-3 px-2 text-center rounded-xl font-bold text-sm sm:text-base transition-all duration-200 ${
                isActive
                  ? 'bg-white text-blue-600 shadow-md scale-[1.02]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}