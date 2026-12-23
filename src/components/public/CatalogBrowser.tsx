import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchIcon, SearchXIcon, SparklesIcon } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { EmptyState } from '../ui/EmptyState';
import { useStore } from '../../contexts/StoreContext';
import { categories } from '../../data/categories';
import { categoryName } from '../../utils/catalog';

type SortKey = 'rekomendasi' | 'termurah' | 'termahal' | 'nama';

interface FilterState {
  q: string;
  cat: string;
  sort: SortKey;
  featured: boolean;
}

const PAGE = 12;

export function CatalogBrowser({ syncWithUrl = false }: {syncWithUrl?: boolean;}) {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [local, setLocal] = useState<FilterState>({ q: '', cat: 'semua', sort: 'rekomendasi', featured: false });
  const [limit, setLimit] = useState(PAGE);

  const state: FilterState = syncWithUrl ?
  { q: params.get('q') ?? '', cat: params.get('kategori') ?? 'semua', sort: params.get('urut') as SortKey || 'rekomendasi', featured: params.get('pilihan') === '1' } :
  local;

  const update = (patch: Partial<FilterState>) => {
    setLimit(PAGE);
    if (!syncWithUrl) {
      setLocal((s) => ({ ...s, ...patch }));
      return;
    }
    const next = new URLSearchParams(params);
    const merged = { ...state, ...patch };
    merged.q ? next.set('q', merged.q) : next.delete('q');
    merged.cat !== 'semua' ? next.set('kategori', merged.cat) : next.delete('kategori');
    merged.sort !== 'rekomendasi' ? next.set('urut', merged.sort) : next.delete('urut');
    merged.featured ? next.set('pilihan', '1') : next.delete('pilihan');
    setParams(next, { replace: true });
  };

  const active = useMemo(() => products.filter((p) => p.active), [products]);

  const filtered = useMemo(() => {
    const tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = active.filter((p) => {
      if (state.cat !== 'semua' && p.category !== state.cat) return false;
      if (state.featured && !p.featured) return false;
      const hay = `${p.name} ${p.description} ${categoryName(p.category)}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
    const sorted = [...list];
    if (state.sort === 'termurah') sorted.sort((a, b) => a.price - b.price);
    if (state.sort === 'termahal') sorted.sort((a, b) => b.price - a.price);
    if (state.sort === 'nama') sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (state.sort === 'rekomendasi') sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [active, state.q, state.cat, state.sort, state.featured]);

  const chip = (selected: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-150 ${
  selected ? 'border-plum bg-plum text-white' : 'border-softgray bg-white text-charcoal hover:border-plum/40 hover:text-plum'}`;


  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve" aria-hidden="true" />
          <label htmlFor={`catalog-search-${syncWithUrl ? 'page' : 'home'}`} className="sr-only">
            Cari di katalog
          </label>
          <input
            id={`catalog-search-${syncWithUrl ? 'page' : 'home'}`}
            value={state.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Cari nama rangkaian atau jenis bunga"
            className="h-12 w-full rounded-full border border-softgray bg-white pl-11 pr-4 text-sm text-charcoal placeholder:text-mauve focus:border-plum focus:outline-none focus:ring-2 focus:ring-lavender/60" />
          
        </div>
        <div className="flex gap-2">
          <label htmlFor={`catalog-sort-${syncWithUrl ? 'page' : 'home'}`} className="sr-only">
            Urutkan
          </label>
          <select
            id={`catalog-sort-${syncWithUrl ? 'page' : 'home'}`}
            value={state.sort}
            onChange={(e) => update({ sort: e.target.value as SortKey })}
            className="h-12 flex-1 rounded-full border border-softgray bg-white px-4 text-sm text-charcoal focus:border-plum focus:outline-none md:flex-none">
            
            <option value="rekomendasi">Urutkan: Rekomendasi</option>
            <option value="termurah">Harga terendah</option>
            <option value="termahal">Harga tertinggi</option>
            <option value="nama">Nama A–Z</option>
          </select>
          <button
            type="button"
            onClick={() => update({ featured: !state.featured })}
            aria-pressed={state.featured}
            className={`inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm transition-colors duration-150 ${
            state.featured ? 'border-plum bg-mist text-plum' : 'border-softgray bg-white text-charcoal hover:text-plum'}`
            }>
            
            <SparklesIcon className="h-4 w-4" aria-hidden="true" /> Pilihan Cafalana
          </button>
        </div>
      </div>

      <div className="scrollbar-thin -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="group" aria-label="Filter kategori">
        <button type="button" className={chip(state.cat === 'semua')} aria-pressed={state.cat === 'semua'} onClick={() => update({ cat: 'semua' })}>
          Semua
        </button>
        {categories.map((c) =>
        <button key={c.slug} type="button" className={chip(state.cat === c.slug)} aria-pressed={state.cat === c.slug} onClick={() => update({ cat: c.slug })}>
            {c.name}
          </button>
        )}
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Menampilkan {Math.min(limit, filtered.length)} dari {filtered.length} rangkaian
      </p>

      {filtered.length === 0 ?
      <EmptyState
        icon={SearchXIcon}
        title="Rangkaian tidak ditemukan"
        text="Coba kata kunci lain atau pilih kategori berbeda."
        action={
        <button type="button" onClick={() => update({ q: '', cat: 'semua', featured: false })} className="h-10 rounded-full bg-plum px-5 text-sm font-medium text-white">
              Reset filter
            </button>
        } /> :


      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.slice(0, limit).map((p) =>
        <ProductCard key={p.id} product={p} />
        )}
        </div>
      }

      {filtered.length > limit &&
      <div className="mt-12 flex justify-center">
          <button
          type="button"
          onClick={() => setLimit((l) => l + PAGE)}
          className="h-11 rounded-full border border-plum px-6 text-sm font-medium text-plum transition-colors duration-150 hover:bg-plum hover:text-white">
          
            Tampilkan lebih banyak ({filtered.length - limit} lagi)
          </button>
        </div>
      }
    </div>);

}