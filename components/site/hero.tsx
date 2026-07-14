'use client';

import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { CONTACT, PEXELS } from '@/lib/site-data';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex h-screen min-h-[700px] w-full items-center justify-center overflow-hidden">
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
        className="absolute inset-0 z-0"
      >
        <img
          src={PEXELS(35069535, 1920)}
          alt="Luxury modern villa with infinity pool at sunset on the Costa del Sol"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900/90" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="mb-6 font-serif-alt text-base font-light tracking-luxury text-gold sm:text-lg"
        >
          COSTA DEL SOL · SPAIN
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease }}
          className="font-display text-5xl font-bold leading-[1.05] text-white sm:text-7xl lg:text-8xl"
        >
          MASTERBUILD
          <span className="mt-2 block font-serif-alt text-3xl font-light tracking-wide text-gold sm:text-5xl lg:text-6xl">
            Spain
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease }}
          className="mx-auto mt-8 max-w-2xl font-serif-alt text-xl font-light leading-relaxed text-white/85 sm:text-2xl"
        >
          Luxury Construction & Renovation Across Spain — building exceptional homes
          with precision, craftsmanship & timeless design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="group relative w-full overflow-hidden bg-gold px-10 py-4 text-sm font-medium uppercase tracking-wide-2 text-ink-900 transition-all duration-500 hover:bg-gold-light sm:w-auto"
          >
            Book Consultation
          </a>
          <a
            href="#services"
            className="w-full border border-white/30 px-10 py-4 text-sm font-light uppercase tracking-wide-2 text-white transition-all duration-500 hover:border-gold hover:text-gold sm:w-auto"
          >
            Explore Our Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="font-serif-alt text-xs tracking-luxury text-white/60">SCROLL</span>
          <div className="flex h-12 w-px justify-center overflow-hidden bg-white/20">
            <motion.div
              animate={{ y: [-12, 36] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-3 w-px bg-gold"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function FloatingCallButton() {
  return (
    <motion.a
      href={CONTACT.phonesHref[0]}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, duration: 0.6, ease }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Call ${CONTACT.phones[0]}`}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink-900 shadow-2xl shadow-gold/30 lg:bottom-8 lg:right-8 lg:h-16 lg:w-16"
    >
      <Phone className="h-5 w-5 lg:h-6 lg:w-6" />
      <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" />
    </motion.a>
  );
}
