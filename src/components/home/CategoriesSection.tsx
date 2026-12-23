import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { SectionHeading } from '../public/SectionHeading';
import { categories } from '../../data/categories';
import { useStore } from '../../contexts/StoreContext';

export function CategoriesSection() {
  const { products } = useStore();

  return (
    <section
      id="kategori"
      className="scroll-mt-20 bg-[#fffcfa]"
      aria-labelledby="categories-title"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">

        {/* SECTION HEADING */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <SectionHeading
            id="categories-title"
            title="Rangkaian untuk Setiap Cerita"
            text="Sepuluh kategori pilihan — dari ungkapan cinta hingga penghormatan penuh doa."
          />

          <Link
            to="/katalog"
            className="inline-flex items-center gap-1 text-sm font-medium text-plum transition-colors hover:text-plum-dark hover:underline"
          >
            Lihat semua katalog
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>

        </div>

        {/* CATEGORIES GRID */}
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">

          {categories.map((c) => {
            const count = products.filter(
              (p) => p.category === c.slug && p.active
            ).length;

            return (
              <li key={c.slug}>
                <Link
                  to={`/katalog?kategori=${c.slug}`}
                  className="group block"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-gray-50">
                    <img
                      src={c.image}
                      alt={c.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-charcoal transition-colors group-hover:text-plum">
                    {c.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-sm text-muted">
                    {c.description}
                  </p>

                  <p className="mt-1.5 text-xs font-medium text-plum">
                    {count} rangkaian
                  </p>
                </Link>
              </li>
            );
          })}

        </ul>

      </div>
    </section>
  );
}