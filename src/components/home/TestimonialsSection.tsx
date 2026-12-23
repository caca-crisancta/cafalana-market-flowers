import React from 'react';
import { QuoteIcon } from 'lucide-react';
import { testimonials } from '../../data/siteContent';
import { waLink } from '../../utils/whatsapp';

export function TestimonialsSection() {
  return (
    <section className="border-t border-softgray bg-white" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <h2 id="testimonials-title" className="font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl">
          Cerita Bahagia dari Pelanggan
        </h2>
        {testimonials.length > 0 ?
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) =>
          <li key={t.name + t.quote} className="flex flex-col border-t border-softgray pt-6">
                <QuoteIcon className="h-5 w-5 text-petal" aria-hidden="true" />
                <p className="mt-4 font-serif text-xl leading-snug text-charcoal">{t.quote}</p>
                <p className="mt-auto pt-6 text-sm font-medium text-charcoal">{t.name}</p>
                <p className="text-xs text-muted">{t.occasion}</p>
              </li>
          )}
          </ul> :

        <div className="mt-10 flex flex-col items-start gap-6 rounded-[28px] bg-mist p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex gap-4">
              <QuoteIcon className="mt-1 h-6 w-6 shrink-0 text-plum" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl text-charcoal">Ruang ini kami siapkan untuk cerita pelanggan Cafalana.</p>
                <p className="mt-2 max-w-xl text-sm text-muted">Ulasan akan ditampilkan setelah kami menerima masukan asli beserta izin dari pelanggan.</p>
              </div>
            </div>
            <a
            href={waLink('Halo Cafalana Market Flowers! 🌸\n\nSaya ingin berbagi cerita tentang pesanan bunga saya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center rounded-full border border-plum px-6 text-sm font-medium text-plum transition-colors duration-150 hover:bg-plum hover:text-white">
            
              Bagikan Ceritamu
            </a>
          </div>
        }
      </div>
    </section>);

}