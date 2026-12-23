import React from 'react';
import { ShoppingBagIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../../contexts/CartContext';
import { useStorefront } from '../../contexts/StorefrontContext';
import { categoryName } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';
import type { Product } from '../../types/catalog';

export function ProductCard({ product }: {product: Product;}) {
  const { addItem } = useCart();
  const { openProduct, setCartOpen } = useStorefront();

  const add = () => {
    addItem(product, 1, []);
    toast.success(`${product.name} ditambahkan ke keranjang`, { action: { label: 'Lihat', onClick: () => setCartOpen(true) } });
  };

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => openProduct(product.id)}
        className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-mist"
        aria-label={`Lihat detail ${product.name}`}>
        
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-plum">{product.badge}</span>}
      </button>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="truncate text-xs text-muted">{categoryName(product.category)}</p>
        <h3 className="mt-0.5 line-clamp-2 min-h-[2.5em] font-serif text-lg font-semibold leading-tight text-charcoal">{product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-plum">{formatRupiah(product.price)}</p>
        <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-3">
          <button
            type="button"
            onClick={() => openProduct(product.id)}
            className="h-9 rounded-full border border-softgray bg-white text-xs font-medium text-charcoal transition-colors duration-150 hover:border-plum/40 hover:text-plum">
            
            Detail
          </button>
          <button
            type="button"
            onClick={add}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-plum px-3 text-xs font-medium text-white transition-colors duration-150 hover:bg-plum-dark"
            aria-label={`Tambah ${product.name} ke keranjang`}>
            
            <ShoppingBagIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Tambah</span>
          </button>
        </div>
      </div>
    </article>);

}