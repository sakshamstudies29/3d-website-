import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';
import { PillButton } from './Buttons';
import { NAV_ITEMS } from '../lib/data';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="glass-nav">
        <div className="mx-auto flex h-[68px] md:h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <Logo />

          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-[12px] xl:text-[13px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 glow-text ${
                    isActive ? 'text-cyan' : 'text-white/90 hover:text-cyan'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <PillButton to="/contact" arrow className="hidden sm:inline-flex">
              LET'S CONNECT
            </PillButton>
            <button
              type="button"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:border-cyan hover:text-cyan"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key={location.pathname + '-menu'}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden glass-nav border-t border-cyan/10"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-3 text-[15px] tracking-[0.22em] uppercase ${isActive ? 'text-cyan' : 'text-white'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3" onClick={() => setOpen(false)}>
                <PillButton to="/contact" arrow className="w-full justify-center">
                  LET'S CONNECT
                </PillButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
