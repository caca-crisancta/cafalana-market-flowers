import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { CatalogBrowser } from '../components/public/CatalogBrowser';
import { getCategory } from '../utils/catalog';

export function Catalog() {
  const [params] = useSearchParams();
  const category = getCategory(params.get('kategori'));

  return (
    <div className="bg-white">
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted">
              <Link to="/" className="hover:text-plum">
                Home
              </Link>
              <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
              <Link to="/katalog" className="hover:text-plum">
                Katalog Bunga
              </Link>
              {category &&
              <>
                  <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
                  <span className="text-charcoal">{category.name}</span>
                </>
              }
            </nav>
            <h1 className="mt-4 font-serif text-5xl font-medium leading-tight tracking-tight text-charcoal sm:text-6xl">{category ? category.name : 'Katalog Bunga'}</h1>
            <p className="mt-3 max-w-xl text-base text-muted">
              {category ? category.description : 'Seluruh koleksi rangkaian Cafalana Market Flowers — 10 kategori untuk setiap momen.'}
            </p>
          </div>
          {category && <img src={category.image} alt="" className="hidden h-40 w-32 rounded-t-full object-cover md:block" />}
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <CatalogBrowser syncWithUrl />
      </div>
    </div>);

}