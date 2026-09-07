'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/i18n';

const ConnectButton = dynamic(
  () => import('@rainbow-me/rainbowkit').then(m => ({ default: m.ConnectButton })),
  { ssr: false, loading: () => <div className="w-[120px] h-9 rounded-lg bg-white/[0.04] animate-pulse" /> }
);

export function Navbar() {
  const pathname = usePathname();
  const { t, locale, toggleLocale } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: t.nav.arena },
    { href: '/quests', label: t.quests.title },
    { href: '/mint', label: t.nav.mint },
    { href: '/forge', label: t.nav.forge },
    { href: '/sacrifice', label: t.sacrifice.title },
    { href: '/stadium', label: t.nav.stadium },
    { href: '/pool', label: t.nav.vault },
    { href: '/rules', label: t.nav.rules },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
            <span className="text-xs font-bold text-bg-primary font-display">W</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-wide text-white hidden sm:block">
            POLYWIN 2026
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-guide={item.href === '/quests' ? 'quests' : item.href === '/mint' ? 'mint' : item.href === '/sacrifice' ? 'sacrifice' : item.href === '/pool' ? 'pool' : item.href === '/rules' ? 'rules' : undefined}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                pathname === item.href
                  ? 'text-gold bg-gold/[0.08]'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Guide Button */}
          <button
            onClick={() => window.dispatchEvent(new Event('polywin:open-guide'))}
            className="w-8 h-8 rounded-lg border border-white/[0.08] text-xs font-bold text-white/40 hover:text-gold hover:border-gold/30 transition-all flex items-center justify-center"
            title="Guide"
          >
            ?
          </button>

          {/* Language Toggle */}
          <button
            onClick={toggleLocale}
            className="px-3 py-1.5 rounded-lg border border-white/[0.08] text-xs font-medium text-white/50 hover:text-gold hover:border-gold/30 transition-all"
          >
            {locale === 'zh' ? 'EN' : '中文'}
          </button>

          <div className="scale-90 origin-right wallet-glow">
            <ConnectButton
              accountStatus="address"
              chainStatus="icon"
              showBalance={false}
            />
          </div>

          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded-lg border border-white/[0.08] flex flex-col items-center justify-center gap-[5px]"
          >
            <span className={`block w-4 h-[1.5px] bg-white/70 transition-transform ${menuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`} />
            <span className={`block w-4 h-[1.5px] bg-white/70 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-4 h-[1.5px] bg-white/70 transition-transform ${menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden overflow-hidden border-t border-white/[0.04]"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium ${
                    pathname === item.href
                      ? 'text-gold bg-gold/[0.08]'
                      : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
