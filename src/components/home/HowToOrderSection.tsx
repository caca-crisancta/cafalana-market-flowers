import React from 'react';
import { useSectionNav } from '../../hooks/useSectionNav';
import { orderSteps } from '../../data/siteContent';

export function HowToOrderSection() {
  const go = useSectionNav();
  return (
    <section id="cara-pemesanan" className="scroll-mt-20 bg-ivory" aria-labelledby="howto-title">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="howto-title" className="font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl">
            Pesan Bunga dalam 3 Langkah
          </h2>
          <button
            type="button"
            onClick={() => go('/#katalog')}
            className="inline-flex h-12 items-center self-start rounded-full bg-plum px-7 text-sm font-medium text-white transition-colors duration-150 hover:bg-plum-dark md:self-auto">
            
            Mulai Pilih Bunga
          </button>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {orderSteps.map((step, i) =>
          <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-plum font-serif text-xl text-plum">{i + 1}</span>
                {i < orderSteps.length - 1 && <span className="hidden h-px flex-1 bg-lavender md:block" aria-hidden="true" />}
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-charcoal">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          )}
        </ol>
      </div>
    </section>);

}