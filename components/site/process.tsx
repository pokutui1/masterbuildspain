'use client';

import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/site-data';
import { Reveal, SectionHeading } from './section-utils';

export default function Process() {
  return (
    <section id="process" className="relative bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              From Vision to
              <br />
              <span className="text-gold">Final Handover</span>
            </>
          }
          subtitle="A clear, considered path that keeps you informed at every stage of your project."
          align="center"
        />

        <div className="mt-20 grid grid-cols-1 gap-px md:grid-cols-3 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1}>
              <div className="group relative flex flex-col items-center px-6 py-10 text-center md:items-start md:text-left">
                {/* Connector line */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="absolute left-1/2 top-[3.75rem] hidden h-px w-full bg-white/10 md:block" />
                )}

                {/* Number */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-ink-900 font-display text-2xl font-bold text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink-900"
                >
                  {step.number}
                </motion.div>

                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
