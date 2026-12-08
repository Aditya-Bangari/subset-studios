'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE, NAV_LINKS } from '@/lib/site';
import Clock from './Clock';

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-[100] bg-paper/90 backdrop-blur-md border-b border-[var(--rule)]">
      <div className="grid grid-cols-[1fr_auto_1fr] md:grid-cols-[1fr_auto_1fr] items-center px-[var(--pad-x)] py-3 font-mono text-[10px] tracking-[0.16em] uppercase text-ink-soft">
        <Link href="/" className="font-logo text-ink text-xs md:text-sm tracking-tight leading-none normal-case whitespace-nowrap">
          [sub.set.studios]<sup className="text-[0.55em] text-char-deep align-super">*</sup>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-4 lg:gap-7 justify-center">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative py-1 group"
            >
              {l.label}
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-char origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </Link>
          ))}
        </div>

        {/* Right: clock + mobile menu button */}
        <div className="justify-self-end flex items-center gap-3 whitespace-nowrap">
          <Clock />
          <button
            aria-label="Menu"
            className="md:hidden flex flex-col gap-1.5 p-1 -mr-1"
            onClick={() => setOpen(true)}
          >
            <span className="block w-5 h-px bg-ink" />
            <span className="block w-5 h-px bg-ink" />
            <span className="block w-5 h-px bg-ink" />
          </button>
        </div>
      </div>

      {/* Mobile menu — full-screen Framer Motion overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[200] bg-char text-ink p-6 flex flex-col"
          >
            <div className="flex justify-between items-center">
              <span className="font-logo text-base">
                [sub.set.studios]<sup className="text-[0.55em] align-super">*</sup>
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-widest p-2 -mr-2"
              >
                Close ×
              </button>
            </div>
            <ul className="mt-auto mb-auto space-y-6">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display font-light text-5xl leading-none italic"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="font-mono text-[10px] tracking-widest uppercase opacity-60">
              Founded by {SITE.founder} · {SITE.hq}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
