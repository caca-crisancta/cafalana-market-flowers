import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../public/SectionHeading';
import { ProductCard } from '../public/ProductCard';
import { useStore } from '../../contexts/StoreContext';

export function FeaturedSection() {
  const { products } = useStore();

  const featured = products
    .filter((p) => p.featured && p.active)
    .slice(0, 8);

  if (featured.length === 0) return null;

  return (
    <section
      className="featured-gradient-section relative isolate"
      aria-labelledby="featured-title"
    >
      {/* Animated lavender and pink glow */}
      <div className="featured-glow" aria-hidden="true" />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <SectionHeading
            id="featured-title"
            eyebrow="Curated for You"
            title="Pilihan Favorit dari Cafalana"
            text="Temukan rangkaian pilihan untuk menemani hari-hari yang berarti."
          />

          <Link
            to="/katalog"
            className="inline-flex h-11 shrink-0 items-center self-start rounded-full border border-plum px-6 text-sm font-medium text-plum transition-all duration-300 hover:bg-plum hover:text-white md:self-auto"
          >
            Lihat Semua Koleksi
          </Link>

        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

      </div>
    </section>
  );
}