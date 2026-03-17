'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Seasons', href: '#seasons' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Showtime', href: '#countdown' },
  { label: 'Địa Điểm', href: '#details' },
  { label: 'Reviews', href: '#guestbook' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(8,8,8,0.97)'
          : 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent 100%)',
        borderBottom: scrolled ? '1px solid rgba(42,42,42,0.8)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 h-14 md:h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 no-underline">
          <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
            <rect x="0" y="0" width="28" height="20" rx="2" fill="var(--cinema-red)" />
            <rect x="2" y="0" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="7" y="0" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="12" y="0" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="17" y="0" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="22" y="0" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="2" y="16" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="7" y="16" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="12" y="16" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="17" y="16" width="3" height="4" rx="1" fill="black" opacity="0.5" />
            <rect x="22" y="16" width="3" height="4" rx="1" fill="black" opacity="0.5" />
          </svg>
          <div>
            <div
              className="font-ticket text-[11px] tracking-[0.12em] font-bold"
              style={{ color: 'var(--cinema-red)', lineHeight: 1 }}
            >
              L'AMOUR
            </div>
            <div className="font-ticket text-[9px] tracking-[0.2em] text-white/30" style={{ lineHeight: 1 }}>
              PICTURES
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-ticket text-xs tracking-[0.15em] text-white/50 hover:text-white transition-colors uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a
            href="#guestbook"
            className="hidden md:block font-ticket text-xs tracking-wider px-3 py-1.5 transition-all"
            style={{
              background: 'var(--cinema-red)',
              color: 'white',
              fontSize: '0.7rem',
            }}
          >
            ✍ REVIEW
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex flex-col gap-1 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="block w-5 h-0.5 bg-white/70 transition-all" style={{ transform: mobileOpen ? 'rotate(45deg) translate(3px, 3px)' : 'none' }} />
            <span className="block w-5 h-0.5 bg-white/70 transition-all" style={{ opacity: mobileOpen ? 0 : 1 }} />
            <span className="block w-5 h-0.5 bg-white/70 transition-all" style={{ transform: mobileOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(8,8,8,0.98)', borderTop: '1px solid #2a2a2a' }}
          >
            <div className="flex flex-col px-5 py-4 gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-ticket text-sm tracking-[0.2em] text-white/60 hover:text-white uppercase transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
