'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, PEXELS } from '@/lib/site-data';
import { Reveal, SectionHeading } from './section-utils';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Our Expertise"
          title={
            <>
              Services Built for
              <br />
              <span className="text-gold">Extraordinary Homes</span>
            </>
          }
          subtitle="From ground-up construction to the finest interior finish, every service is delivered with the same uncompromising standard of luxury craftsmanship."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 0.08}>
              <ServiceCard
                title={service.title}
                description={service.description}
                image={service.image}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image: number;
}) {
  return (
    <motion.article
      whileHover="hover"
      className="zoom-container group relative h-80 overflow-hidden bg-ink-800"
    >
      {/* Image */}
      <img
        src={PEXELS(image, 800)}
        alt={title}
        className="zoom-image absolute inset-0 h-full w-full object-cover opacity-70 transition-opacity duration-700 group-hover:opacity-50"
      />

      {/* Dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />

      {/* Glassmorphism content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <motion.div
          variants={{ hover: { y: -4 } }}
          transition={{ duration: 0.5, ease }}
          className="glass -mb-px -ml-px rounded-sm p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
            <motion.span
              variants={{ hover: { rotate: 0, opacity: 1 } }}
              initial={{ rotate: -45, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold"
            >
              <ArrowUpRight className="h-4 w-4" />
            </motion.span>
          </div>
          <motion.p
            variants={{ hover: { opacity: 1, height: 'auto' } }}
            initial={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden text-sm font-light leading-relaxed text-white/70"
          >
            <span className="mt-2 block">{description}</span>
          </motion.p>
        </motion.div>
      </div>

      {/* Top corner index */}
      <span className="absolute left-5 top-5 font-serif-alt text-xs tracking-luxury text-white/40">
        {title.toUpperCase()}
      </span>
    </motion.article>
  );
}
