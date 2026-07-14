'use client';

import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import { CONTACT, PEXELS } from '@/lib/site-data';
import { Reveal } from './section-utils';

const ease = [0.16, 1, 0.3, 1] as const;

export default function FinalCTA() {
  return (
    <section id="contact" className="relative flex min-h-[80vh] items-center justify-center overflow-hidden py-24">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={PEXELS(30781823, 1920)}
          alt="Luxury modern villa illuminated at twilight on the Costa del Sol"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-900/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <span className="mb-6 flex items-center justify-center gap-3 font-serif-alt text-sm tracking-luxury text-gold">
            <span className="h-px w-8 bg-gold" />
            Begin Your Project
            <span className="h-px w-8 bg-gold" />
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Let&apos;s Build Something
            <span className="mt-2 block text-gold">Extraordinary Together</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl font-serif-alt text-lg font-light leading-relaxed text-white/75">
            Speak with our team today and discover how Masterbuild Spain can bring your vision to
            life with precision, craftsmanship and timeless design.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.a
              href={CONTACT.phonesHref[0]}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.4, ease }}
              className="flex w-full items-center justify-center gap-3 bg-gold px-8 py-4 text-sm font-medium uppercase tracking-wide-2 text-ink-900 transition-colors duration-500 hover:bg-gold-light sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              Call {CONTACT.phones[0]}
            </motion.a>
            <motion.a
              href={CONTACT.phonesHref[1]}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.4, ease }}
              className="flex w-full items-center justify-center gap-3 border border-white/30 px-8 py-4 text-sm font-light uppercase tracking-wide-2 text-white transition-all duration-500 hover:border-gold hover:text-gold sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              Call {CONTACT.phones[1]}
            </motion.a>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <a
            href={CONTACT.emailHref}
            className="mt-6 inline-flex items-center gap-3 font-serif-alt text-lg font-light text-white/80 transition-colors duration-500 hover:text-gold"
          >
            <Mail className="h-4 w-4 text-gold" />
            {CONTACT.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
