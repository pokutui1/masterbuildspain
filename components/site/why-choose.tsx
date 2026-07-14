'use client';

import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Gem,
  Hammer,
  ClipboardList,
  Sparkles,
  MessagesSquare,
  Clock,
} from 'lucide-react';
import { WHY_CHOOSE } from '@/lib/site-data';
import { Reveal, SectionHeading } from './section-utils';

const ICONS = [
  Award,
  BadgeCheck,
  Gem,
  Hammer,
  ClipboardList,
  Sparkles,
  MessagesSquare,
  Clock,
];

export default function WhyChoose() {
  return (
    <section className="relative bg-ink-800 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Masterbuild"
          title={
            <>
              The Standard for
              <br />
              <span className="text-gold">Luxury Construction</span>
            </>
          }
          subtitle="Our clients trust us with their most important investment. Here is why they choose us, again and again."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = ICONS[i] ?? Award;
            return (
              <Reveal key={item.title} delay={(i % 4) * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative h-full bg-ink-800 p-8 transition-colors duration-500 hover:bg-ink-700"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink-900">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-white/60">
                    {item.description}
                  </p>
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
