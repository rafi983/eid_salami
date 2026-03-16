'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Wallet, Send, Award, HandHeart } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'Wallet', icon: Wallet },
    { href: '/send', label: 'Send', icon: Send },
    { href: '/beg', label: 'Request', icon: HandHeart }, 
    { href: '/leaderboard', label: 'Top', icon: Award },
  ];

  if (pathname === '/') return null;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4">
      <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex justify-between items-center shadow-2xl shadow-purple-900/20">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="relative flex-1 flex flex-col items-center justify-center py-2 transition-all">
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/10 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon 
                className={clsx(
                    "w-6 h-6 mb-1 transition-all duration-300", 
                    isActive ? "text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" : "text-gray-400 hover:text-gray-200"
                )} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={clsx("text-[10px] font-medium transition-colors", isActive ? "text-amber-400" : "text-gray-500")}>
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
