import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRightIcon, FlowerIcon } from 'lucide-react';
import { ProductPurchasePanel } from '../components/public/ProductPurchasePanel';
import { ProductCard } from '../components/public/ProductCard';
import { EmptyState } from '../components/ui/EmptyState';
import { useStore } from '../contexts/StoreContext';
import { getCategory } from '../utils/catalog';
import { formatRupiah } from '../utils/currency';

export function ProductDetail() {
  const { id } = useParams();
  const { products } = useStore();
  const product = products.find((p) => p.id === id && p.active);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24">
        <EmptyState
          icon={FlowerIcon}
          title="Produk tidak ditemukan"
          text="Produk ini mungkin sudah tidak ditampilkan."
          action={
          <Link to="/katalog" className="inline-flex h-10 items-center rounded-full bg-plum px-5 text-sm font-medium text-white">
              Kembali ke katalog
            </Link>
          } />
        
      </div>);

  }

  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id && p.active).slice(0, 4);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-muted">
          <Link to="/" className="hover:text-plum">
            Home
          </Link>
          <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
          <Link to={`/katalog?kategori=${product.category}`} className="hover:text-plum">
            {category?.name}
          </Link>
          <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
          <span className="text-charcoal">{product.name}</span>
        </nav>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-mist">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div>
            {product.badge && <p className="text-xs font-medium text-plum">{product.badge}</p>}
            <h1 className="mt-2 font-serif text-5xl font-medium leading-tight tracking-tight text-charcoal">{product.name}</h1>
            <p className="mt-3 text-2xl font-semibold text-plum">{formatRupiah(product.price)}</p>
            <p className="mt-5 text-base leading-relaxed text-muted">{product.description}</p>
            <p className="mt-2 text-sm text-muted">{category?.description}</p>
            <p className="mt-5 rounded-xl bg-mist px-4 py-3 text-sm text-muted">
              Harga belum termasuk biaya pengiriman. Ketersediaan bunga dan total akhir akan dikonfirmasi melalui WhatsApp.
            </p>
            <div className="mt-8 border-t border-softgray pt-6">
              <ProductPurchasePanel product={product} />
            </div>
          </div>
        </div>

        {related.length > 0 &&
        <section className="mt-20 border-t border-softgray pt-14" aria-labelledby="related-title">
            <h2 id="related-title" className="font-serif text-3xl font-medium text-charcoal">
              Rangkaian Lain di {category?.name}
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p) =>
            <ProductCard key={p.id} product={p} />
            )}
            </div>
          </section>
        }
      </div>
    </div>);

}