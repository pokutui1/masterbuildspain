'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, PEXELS } from '@/lib/site-data';
import { Reveal, SectionHeading } from './section-utils';

const ease = [0.16, 1, 0.3, 1] as const;

const SPAN_CLASS: Record<string, string> = {
  lg: 'sm:col-span-2 sm:row-span-2',
  md: 'sm:col-span-2',
  sm: '',
};

const HEIGHT_CLASS: Record<string, string> = {
  lg: 'h-80 sm:h-full',
  md: 'h-80',
  sm: 'h-80',
};

export default function Projects() {
  return (
    <section id="projects" className="relative bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              A Portfolio of
              <br />
              <span className="text-gold">Extraordinary Homes</span>
            </>
          }
          subtitle="A selection of the villas, interiors and outdoor spaces we have crafted across the Costa del Sol."
        />

        {/* Masonry grid */}
        <div className="mt-16 grid auto-rows-[20rem] grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={(i % 3) * 0.1}
              className={SPAN_CLASS[p.span] ?? ''}
            >
              <ProjectCard
                name={p.name}
                location={p.location}
                category={p.category}
                image={p.image}
                heightClass={HEIGHT_CLASS[p.span] ?? 'h-80'}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  name,
  location,
  category,
  image,
  heightClass,
}: {
  name: string;
  location: string;
  category: string;
  image: number;
  heightClass: string;
}) {
  return (
    <motion.article
      whileHover="hover"
      className={`zoom-container group relative ${heightClass} w-full overflow-hidden bg-ink-800`}
    >
      <img
        src={PEXELS(image, 900)}
        alt={`${name} — ${category} in ${location}`}
        className="zoom-image absolute inset-0 h-full w-full object-cover"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/95 via-ink-900/30 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-95" />

      {/* Category tag */}
      <motion.span
        variants={{ hover: { opacity: 1, y: 0 } }}
        initial={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.5, ease }}
        className="absolute left-5 top-5 glass px-3 py-1.5 text-xs font-light tracking-wide-2 text-gold"
      >
        {category}
      </motion.span>

      {/* Reveal content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <motion.div
          variants={{ hover: { y: 0, opacity: 1 } }}
          initial={{ y: 16, opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <p className="font-serif-alt text-sm tracking-wide text-white/60">{location}</p>
          <div className="mt-1 flex items-end justify-between">
            <h3 className="font-display text-2xl font-semibold text-white">{name}</h3>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 text-gold">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
