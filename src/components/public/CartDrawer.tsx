import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircleIcon, ShoppingBagIcon, Trash2Icon, XIcon } from 'lucide-react';
import { QuantitySelector } from './QuantitySelector';
import { useCart } from '../../contexts/CartContext';
import { useStorefront } from '../../contexts/StorefrontContext';
import { useSectionNav } from '../../hooks/useSectionNav';
import { categoryName } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';

const EASE = [0.23, 1, 0.32, 1] as const;

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useStorefront();
  const { items, subtotal, count, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const go = useSectionNav();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [cartOpen, setCartOpen]);

  const browse = () => {
    setCartOpen(false);
    go(location.pathname === '/' ? '/#katalog' : '/katalog');
  };

  return (
    <AnimatePresence>
      {cartOpen &&
      <div className="fixed inset-0 z-[60]">
          <motion.div className="absolute inset-0 bg-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setCartOpen(false)} aria-hidden="true" />
          <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang belanja"
          className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-xl"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.28, ease: EASE }}>
          
            <div className="flex items-center justify-between border-b border-softgray px-5 py-4">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Keranjang <span className="font-sans text-sm font-normal text-muted">({count} item)</span>
              </h2>
              <button type="button" onClick={() => setCartOpen(false)} className="rounded-full p-2 hover:bg-mist" aria-label="Tutup keranjang" autoFocus>
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ?
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mist text-plum">
                  <ShoppingBagIcon className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="mt-5 font-serif text-2xl font-semibold text-charcoal">Keranjangmu Masih Kosong</p>
                <p className="mt-2 text-sm text-muted">Yuk, temukan rangkaian bunga yang cocok untuk momen istimewamu.</p>
                <button type="button" onClick={browse} className="mt-6 h-11 rounded-full bg-plum px-6 text-sm font-medium text-white hover:bg-plum-dark">
                  Jelajahi Katalog
                </button>
              </div> :

          <>
                <ul className="flex-1 divide-y divide-softgray overflow-y-auto px-5">
                  {items.map((item) =>
              <li key={item.lineId} className="flex gap-4 py-4">
                      <img src={item.image} alt="" className="h-24 w-20 shrink-0 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-charcoal">{item.name}</p>
                            <p className="text-xs text-muted">{categoryName(item.category)}</p>
                          </div>
                          <button type="button" onClick={() => removeItem(item.lineId)} className="rounded-full p-1.5 text-muted hover:bg-danger-bg hover:text-danger" aria-label={`Hapus ${item.name}`}>
                            <Trash2Icon className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-muted">{formatRupiah(item.price)} / item</p>
                        {item.customization.length > 0 &&
                  <dl className="mt-2 space-y-0.5 rounded-lg bg-mist px-2.5 py-2 text-[11px] leading-snug text-muted">
                            {item.customization.map((c) =>
                    <div key={c.key}>
                                <dt className="inline font-medium text-charcoal">{c.label}: </dt>
                                <dd className="inline">{c.value}</dd>
                              </div>
                    )}
                          </dl>
                  }
                        {item.unavailable &&
                  <p className="mt-2 flex items-center gap-1 text-xs font-medium text-danger">
                            <AlertCircleIcon className="h-3.5 w-3.5" /> Produk tidak tersedia saat ini
                          </p>
                  }
                        <div className="mt-3 flex items-center justify-between">
                          <QuantitySelector size="sm" value={item.quantity} onChange={(q) => updateQuantity(item.lineId, q)} label={`Jumlah ${item.name}`} />
                          <p className="text-sm font-semibold text-charcoal">{formatRupiah(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    </li>
              )}
                </ul>
                <div className="border-t border-softgray bg-white px-5 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-muted">Subtotal produk</span>
                    <span className="font-serif text-2xl font-semibold text-charcoal">{formatRupiah(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Biaya pengiriman akan dikonfirmasi melalui WhatsApp.</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button type="button" onClick={browse} className="h-11 rounded-full border border-softgray bg-white text-sm font-medium text-charcoal hover:border-plum/40">
                      Lanjut Belanja
                    </button>
                    <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="h-11 rounded-full bg-plum text-sm font-medium text-white hover:bg-plum-dark">
                  
                      Checkout
                    </button>
                  </div>
                </div>
              </>
          }
          </motion.aside>
        </div>
      }
    </AnimatePresence>);

}