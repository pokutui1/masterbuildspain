'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';
import { ABOUT_STATS, PEXELS } from '@/lib/site-data';
import { Reveal, SectionHeading } from './section-utils';

const HIGHLIGHTS = [
  '35+ Years Experience',
  'Family-Owned Business',
  'Exceptional Attention to Detail',
  'Luxury Craftsmanship',
  'Serving Costa del Sol',
  'Trusted by Hundreds of Clients',
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" className="relative overflow-hidden bg-ink-800 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <div ref={ref} className="relative">
            <Reveal>
              <div className="zoom-container relative aspect-[4/5] overflow-hidden">
                <motion.img
                  style={{ y }}
                  src={PEXELS(31817157, 900)}
                  alt="Luxury villa with infinity pool overlooking the Costa del Sol"
                  className="h-[120%] w-full object-cover"
                />
              </div>
            </Reveal>

            {/* Floating stat card */}
            <Reveal delay={0.3}>
              <div className="glass absolute -bottom-8 -right-4 hidden p-6 sm:block lg:-right-10">
                <p className="font-display text-4xl font-bold text-gold">35+</p>
                <p className="mt-1 font-serif-alt text-sm tracking-wide text-white/70">
                  Years of Excellence
                </p>
              </div>
            </Reveal>

            {/* Decorative frame */}
            <div className="pointer-events-none absolute -left-4 -top-4 -z-0 h-24 w-24 border-l border-t border-gold/30" />
          </div>

          {/* Text side */}
          <div>
            <SectionHeading
              eyebrow="About Masterbuild"
              title={
                <>
                  A Legacy of
                  <br />
                  <span className="text-gold">Luxury Construction</span>
                </>
              }
            />

            <Reveal delay={0.2}>
              <p className="mt-6 font-serif-alt text-lg font-light leading-relaxed text-white/75">
                For over three decades, Masterbuild Spain has crafted some of the Costa del Sol’s
                most exceptional residences. As a family-owned company, we bring a personal
                commitment to every project — combining time-honoured craftsmanship with
                contemporary architectural vision.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="mt-4 font-serif-alt text-lg font-light leading-relaxed text-white/75">
                From the first sketch to the final handover, our master tradespeople obsess over
                every detail, ensuring each home is as enduring as it is beautiful.
              </p>
            </Reveal>

            {/* Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal key={h} delay={0.35 + i * 0.05}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15">
                      <Check className="h-3 w-3 text-gold" />
                    </span>
                    <span className="text-sm font-light text-white/85">{h}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Stats row */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4">
              {ABOUT_STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.4 + i * 0.08}>
                  <div>
                    <p className="font-display text-3xl font-bold text-white">{s.value}</p>
                    <p className="mt-1 font-serif-alt text-xs tracking-wide text-white/50">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
