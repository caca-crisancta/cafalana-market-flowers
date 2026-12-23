import React from 'react';
import { Link } from 'react-router-dom';
import { galleryItems } from '../../data/siteContent';
import { categoryImages } from '../../data/siteImages';

export function GallerySection() {
  return (
    <section className="bg-ivory" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <h2 id="gallery-title" className="font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl">
          Sedikit Keindahan untuk Harimu
        </h2>
        <ul className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {galleryItems.map((g, i) =>
          <li key={g.label} className={i === 0 ? 'row-span-2' : i === 3 ? 'md:row-span-2' : ''}>
              <Link to={`/katalog?kategori=${g.category}`} className="group relative block h-full overflow-hidden rounded-2xl bg-mist">
                <img src={categoryImages[g.category][g.variant]} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-charcoal">{g.label}</span>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>);

}