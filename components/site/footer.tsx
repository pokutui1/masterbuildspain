'use client';

import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { CONTACT, NAV_LINKS, SERVICES } from '@/lib/site-data';
import { Reveal } from './section-utils';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <Reveal>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-white">MASTERBUILD</span>
                <span className="font-serif-alt text-sm tracking-luxury text-gold">SPAIN</span>
              </div>
              <p className="mt-4 max-w-xs font-serif-alt text-sm font-light leading-relaxed text-white/55">
                Luxury construction and renovation specialists, crafting exceptional homes across
                the Costa del Sol for over 35 years.
              </p>
              <div className="mt-6 flex gap-3">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-500 hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Navigation */}
          <Reveal delay={0.1}>
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wide-2 text-white">
                Navigation
              </h4>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="nav-link text-sm font-light text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Services */}
          <Reveal delay={0.2}>
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wide-2 text-white">
                Services
              </h4>
              <ul className="mt-5 space-y-3">
                {SERVICES.slice(0, 7).map((s) => (
                  <li key={s.title}>
                    <a
                      href="#services"
                      className="nav-link text-sm font-light text-white/60 transition-colors hover:text-white"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.3}>
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wide-2 text-white">
                Contact
              </h4>
              <ul className="mt-5 space-y-4">
                <li>
                  <a
                    href={CONTACT.phonesHref[0]}
                    className="flex items-center gap-3 text-sm font-light text-white/60 transition-colors hover:text-gold"
                  >
                    <Phone className="h-4 w-4 text-gold" /> {CONTACT.phones[0]}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.phonesHref[1]}
                    className="flex items-center gap-3 text-sm font-light text-white/60 transition-colors hover:text-gold"
                  >
                    <Phone className="h-4 w-4 text-gold" /> {CONTACT.phones[1]}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.emailHref}
                    className="flex items-center gap-3 text-sm font-light text-white/60 transition-colors hover:text-gold"
                  >
                    <Mail className="h-4 w-4 text-gold" /> {CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm font-light text-white/60">
                  <MapPin className="h-4 w-4 text-gold" /> {CONTACT.region}
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs font-light tracking-wide text-white/40">
            © {new Date().getFullYear()} Masterbuild Spain. All rights reserved.
          </p>
          <p className="text-xs font-light tracking-wide text-white/40">
            Luxury Construction & Renovation · Costa del Sol
          </p>
        </div>
      </div>
    </footer>
  );
}
