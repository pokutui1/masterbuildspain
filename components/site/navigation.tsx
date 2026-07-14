'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '@/lib/site-data';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass py-3' : 'bg-transparent py-5'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3">
            <span className="font-display text-xl font-bold tracking-wide text-white lg:text-2xl">
              MASTERBUILD
            </span>
            <span className="font-serif-alt text-sm font-light tracking-luxury text-gold">
              SPAIN
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link text-sm font-light uppercase tracking-wide-2 text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href={CONTACT.phonesHref[0]}
            className="hidden items-center gap-2 border border-white/20 px-5 py-2.5 text-sm font-light tracking-wide-2 text-white transition-all duration-500 hover:border-gold hover:text-gold lg:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {CONTACT.phones[0]}
          </a>

          {/* Mobile toggle */}
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="text-white lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-ink-900/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-xl font-bold text-white">MASTERBUILD</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
              className="flex flex-col px-6 pt-12"
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="border-b border-white/10 py-5 font-display text-3xl font-light text-white transition-colors hover:text-gold"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-col gap-4 px-6"
            >
              <a
                href={CONTACT.phonesHref[0]}
                className="flex items-center gap-3 text-lg font-light text-white/90"
              >
                <Phone className="h-4 w-4 text-gold" /> {CONTACT.phones[0]}
              </a>
              <a
                href={CONTACT.phonesHref[1]}
                className="flex items-center gap-3 text-lg font-light text-white/90"
              >
                <Phone className="h-4 w-4 text-gold" /> {CONTACT.phones[1]}
              </a>
              <a
                href={CONTACT.emailHref}
                className="mt-2 border border-gold/40 px-6 py-3 text-center text-sm tracking-wide-2 text-gold"
              >
                {CONTACT.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
