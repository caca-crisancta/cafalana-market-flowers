import React from 'react';
import { CalendarHeartIcon, HeartIcon, MessageCircleIcon, PaletteIcon } from 'lucide-react';
import { whyFeatures } from '../../data/siteContent';

const ICONS = { calendar: CalendarHeartIcon, heart: HeartIcon, palette: PaletteIcon, message: MessageCircleIcon } as const;

export function WhySection() {
  return (
    <section className="bg-ivory" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
        <div>
          <h2 id="why-title" className="font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl">
            Lebih dari Sekadar Bunga
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">Kami ingin setiap rangkaian menjadi bagian dari cerita yang berarti.</p>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {whyFeatures.map((f) => {
            const Icon = ICONS[f.icon as keyof typeof ICONS];
            return (
              <li key={f.title} className="border-t border-softgray pt-6">
                <Icon className="h-5 w-5 text-plum" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </li>);

          })}
        </ul>
      </div>
    </section>);

}