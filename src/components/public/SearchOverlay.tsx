import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, SearchIcon, XIcon } from 'lucide-react';
import { useStorefront } from '../../contexts/StorefrontContext';
import { useStore } from '../../contexts/StoreContext';
import { categoryName } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';

const EASE = [0.23, 1, 0.32, 1] as const;

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, openProduct } = useStorefront();
  const { products } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.
    filter((p) => p.active && `${p.name} ${p.description} ${categoryName(p.category)}`.toLowerCase().includes(q)).
    slice(0, 6);
  }, [query, products]);

  const close = () => {
    setSearchOpen(false);
    setQuery('');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/katalog?q=${encodeURIComponent(query.trim())}`);
    close();
  };

  return (
    <AnimatePresence>
      {searchOpen &&
      <div className="fixed inset-0 z-[65]">
          <motion.div className="absolute inset-0 bg-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} onClick={close} aria-hidden="true" />
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cari produk"
          className="relative mx-auto mt-0 w-full max-w-2xl bg-ivory p-5 shadow-xl sm:mt-20 sm:rounded-2xl sm:p-6"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: EASE }}>
          
            <form onSubmit={submit} className="flex items-center gap-3 border-b border-softgray pb-4">
              <SearchIcon className="h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
              <label htmlFor="global-search" className="sr-only">
                Cari rangkaian bunga
              </label>
              <input
              id="global-search"
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari mawar, wisuda, bunga papan…"
              className="flex-1 bg-transparent font-serif text-2xl text-charcoal placeholder:text-mauve focus:outline-none"
              autoComplete="off" />
            
              <button type="button" onClick={close} className="rounded-full p-2 text-muted hover:bg-mist" aria-label="Tutup pencarian">
                <XIcon className="h-5 w-5" />
              </button>
            </form>
            <div className="pt-3" aria-live="polite">
              {query.trim() && results.length === 0 && <p className="py-6 text-center text-sm text-muted">Tidak ada rangkaian yang cocok dengan "{query}".</p>}
              <ul>
                {results.map((p) =>
              <li key={p.id}>
                    <button
                  type="button"
                  onClick={() => {
                    openProduct(p.id);
                    close();
                  }}
                  className="flex w-full items-center gap-4 rounded-xl p-2 text-left transition-colors duration-150 hover:bg-mist">
                  
                      <img src={p.image} alt="" className="h-14 w-12 shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-charcoal">{p.name}</span>
                        <span className="block text-xs text-muted">{categoryName(p.category)}</span>
                      </span>
                      <span className="text-sm font-semibold text-plum">{formatRupiah(p.price)}</span>
                    </button>
                  </li>
              )}
              </ul>
              {results.length > 0 &&
            <button type="submit" onClick={submit} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-plum hover:bg-mist">
                  Lihat semua hasil di katalog <ArrowRightIcon className="h-4 w-4" />
                </button>
            }
              {!query.trim() && <p className="py-4 text-sm text-muted">Ketik nama produk, kategori, atau jenis bunga.</p>}
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}