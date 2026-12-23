import React from 'react';
import { SectionHeading } from '../public/SectionHeading';
import { CatalogBrowser } from '../public/CatalogBrowser';

export function CatalogSection() {
  return (
    <section id="katalog" className="scroll-mt-20 border-t border-softgray bg-white" aria-labelledby="catalog-title">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading id="catalog-title" title="Katalog Bunga" text="Jelajahi seluruh koleksi kami. Gunakan pencarian, filter kategori, dan urutan harga untuk menemukan rangkaian yang tepat." />
        <div className="mt-10">
          <CatalogBrowser />
        </div>
      </div>
    </section>);

}