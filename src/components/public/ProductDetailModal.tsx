import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { ProductPurchasePanel } from './ProductPurchasePanel';
import { useStorefront } from '../../contexts/StorefrontContext';
import { useStore } from '../../contexts/StoreContext';
import { categoryName } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';

export function ProductDetailModal() {
  const { activeProductId, closeProduct } = useStorefront();
  const { products } = useStore();
  const product = products.find((p) => p.id === activeProductId && p.active);

  return (
    <Modal open={!!product} onClose={closeProduct} title="Detail Produk" size="xl" bodyClassName="p-0 sm:p-0">
      {product &&
      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="aspect-[4/5] bg-mist md:aspect-auto">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="p-5 sm:p-7">
            <p className="text-xs text-muted">{categoryName(product.category)}</p>
            <h3 className="mt-1 font-serif text-3xl font-semibold leading-tight text-charcoal">{product.name}</h3>
            <p className="mt-2 text-lg font-semibold text-plum">{formatRupiah(product.price)}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>
            <p className="mt-3 rounded-lg bg-mist px-3 py-2 text-xs text-muted">Ketersediaan bunga, biaya pengiriman, dan total akhir dikonfirmasi melalui WhatsApp.</p>
            <div className="mt-6 border-t border-softgray pt-5">
              <ProductPurchasePanel product={product} onAdded={closeProduct} />
            </div>
            <Link to={`/produk/${product.id}`} onClick={closeProduct} className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-plum hover:underline">
              Buka halaman produk <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      }
    </Modal>);

}