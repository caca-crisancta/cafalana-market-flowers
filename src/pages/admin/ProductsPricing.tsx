import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { PencilIcon, SaveIcon, SearchIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { ProductEditDialog } from '../../components/admin/ProductEditDialog';
import { Switch } from '../../components/ui/Switch';
import { Button } from '../../components/ui/Button';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { categories } from '../../data/categories';
import { categoryName } from '../../utils/catalog';
import { formatDate } from '../../utils/date';
import { inputClass } from '../../utils/styles';
import type { Product } from '../../types/catalog';

const PAGE = 20;

export function ProductsPricing() {
  const { products, updateProduct } = useStore();
  const { user } = useAuth();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [cat, setCat] = useState('semua');
  const [visibility, setVisibility] = useState('semua');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Product | null>(null);
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter(
      (p) =>
      (cat === 'semua' || p.category === cat) && (
      visibility === 'semua' || (visibility === 'aktif' ? p.active : !p.active)) && (
      !term || `${p.id} ${p.name}`.toLowerCase().includes(term))
    );
  }, [products, q, cat, visibility]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE));
  const rows = filtered.slice(page * PAGE, page * PAGE + PAGE);

  const draftError = (p: Product): string | null => {
    const raw = drafts[p.id];
    if (raw === undefined) return null;
    if (raw.trim() === '') return 'Wajib diisi';
    const n = Number(raw);
    if (!Number.isFinite(n) || !Number.isInteger(n)) return 'Angka bulat';
    if (n < 0) return 'Tidak boleh negatif';
    return null;
  };

  const dirtyIds = Object.keys(drafts).filter((id) => {
    const p = products.find((x) => x.id === id);
    return p && Number(drafts[id]) !== p.price;
  });

  const savePrice = (p: Product) => {
    if (!user || draftError(p)) return;
    const price = Number(drafts[p.id]);
    if (updateProduct(p.id, { price }, user.name)) {
      toast.success(`Harga ${p.name} disimpan`);
      setDrafts((d) => {
        const { [p.id]: _, ...rest } = d;
        return rest;
      });
    }
  };

  const saveAll = () => {
    const valid = dirtyIds.filter((id) => !draftError(products.find((p) => p.id === id)!));
    valid.forEach((id) => updateProduct(id, { price: Number(drafts[id]) }, user!.name));
    setDrafts((d) => Object.fromEntries(Object.entries(d).filter(([id]) => !valid.includes(id))));
    toast.success(`${valid.length} harga disimpan`);
  };

  const columns: Column<Product>[] = [
  { key: 'img', header: 'Gambar', render: (p) => <img src={p.image} alt="" className="h-12 w-10 rounded-md object-cover" /> },
  {
    key: 'name',
    header: 'Nama Produk',
    render: (p) =>
    <div>
          <p className="font-medium text-charcoal">{p.name}</p>
          <p className="text-xs text-muted">
            {p.id}
            {p.featured ? ' · Pilihan Cafalana' : ''}
          </p>
        </div>

  },
  { key: 'cat', header: 'Kategori', render: (p) => <span className="text-xs text-muted">{categoryName(p.category)}</span> },
  {
    key: 'price',
    header: 'Harga Saat Ini (Rp)',
    render: (p) => {
      const err = draftError(p);
      const value = drafts[p.id] ?? String(p.price);
      const dirty = drafts[p.id] !== undefined && Number(drafts[p.id]) !== p.price;
      return (
        <div className="flex items-start gap-1.5">
            <div>
              <label htmlFor={`price-${p.id}`} className="sr-only">
                Harga {p.name}
              </label>
              <input
              id={`price-${p.id}`}
              type="number"
              min={0}
              step={1000}
              className={`${inputClass} w-32 tabular-nums`}
              value={value}
              aria-invalid={!!err}
              onChange={(e) => setDrafts((d) => ({ ...d, [p.id]: e.target.value }))} />
            
              {err && <p className="mt-0.5 text-[11px] font-medium text-danger">{err}</p>}
            </div>
            {dirty &&
          <Button size="sm" className="mt-0.5" onClick={() => savePrice(p)} disabled={!!err} aria-label={`Simpan harga ${p.name}`}>
                <SaveIcon className="h-3.5 w-3.5" />
              </Button>
          }
          </div>);

    }
  },
  {
    key: 'visible',
    header: 'Visibilitas',
    render: (p) =>
    <div className="flex items-center gap-2">
          <Switch
        checked={p.active}
        label={`Tampilkan ${p.name}`}
        onChange={(v) => {
          updateProduct(p.id, { active: v }, user!.name);
          toast.success(v ? `${p.name} ditampilkan di katalog` : `${p.name} disembunyikan dari katalog`);
        }} />
      
          <span className="text-xs text-muted">{p.active ? 'Tampil' : 'Disembunyikan'}</span>
        </div>

  },
  {
    key: 'updated',
    header: 'Terakhir Diperbarui',
    render: (p) =>
    <div className="text-xs">
          <p className="text-charcoal">{formatDate(p.updatedAt, true)}</p>
          <p className="text-muted">{p.updatedBy}</p>
        </div>

  },
  {
    key: 'action',
    header: 'Aksi',
    align: 'right',
    render: (p) =>
    <Button variant="ghost" size="sm" icon={<PencilIcon className="h-3.5 w-3.5" />} onClick={() => setEditing(p)}>
          Edit
        </Button>

  }];


  return (
    <div>
      <PageHeader
        title="Produk & Harga"
        subtitle="Kelola harga, informasi, dan visibilitas produk di katalog. Perubahan tercatat di log aktivitas."
        actions={
        dirtyIds.length > 0 &&
        <Button icon={<SaveIcon className="h-4 w-4" />} onClick={saveAll}>
              Simpan Semua ({dirtyIds.length})
            </Button>

        } />
      
      <Panel
        title={`${filtered.length} produk`}
        actions={
        <div className="flex w-full flex-col gap-2 sm:flex-row">
            <div className="relative sm:w-60">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve" aria-hidden="true" />
              <label htmlFor="prod-q" className="sr-only">
                Cari produk
              </label>
              <input
              id="prod-q"
              className={`${inputClass} pl-9`}
              placeholder="Cari produk"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(0);
              }} />
            
            </div>
            <label htmlFor="prod-cat" className="sr-only">
              Kategori
            </label>
            <select
            id="prod-cat"
            className={`${inputClass} sm:w-56`}
            value={cat}
            onChange={(e) => {
              setCat(e.target.value);
              setPage(0);
            }}>
            
              <option value="semua">Semua kategori</option>
              {categories.map((c) =>
            <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
            )}
            </select>
            <label htmlFor="prod-vis" className="sr-only">
              Visibilitas
            </label>
            <select
            id="prod-vis"
            className={`${inputClass} sm:w-40`}
            value={visibility}
            onChange={(e) => {
              setVisibility(e.target.value);
              setPage(0);
            }}>
            
              <option value="semua">Semua</option>
              <option value="aktif">Tampil</option>
              <option value="nonaktif">Disembunyikan</option>
            </select>
          </div>
        }>
        
        <DataTable columns={columns} rows={rows} rowKey={(p) => p.id} caption="Daftar produk dan harga" minWidth={980} emptyTitle="Produk tidak ditemukan" />
        {pageCount > 1 &&
        <div className="flex items-center justify-between border-t border-softgray px-5 py-3 text-sm">
            <span className="text-muted">
              Halaman {page + 1} dari {pageCount}
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                Sebelumnya
              </Button>
              <Button variant="outline" size="sm" disabled={page >= pageCount - 1} onClick={() => setPage((p) => p + 1)}>
                Berikutnya
              </Button>
            </div>
          </div>
        }
      </Panel>
      <p className="mt-3 text-xs text-muted">Harga adalah nilai contoh yang dapat diedit, bukan harga bisnis terverifikasi. Admin tidak dapat mengubah pengaturan keuangan tingkat Owner.</p>
      <ProductEditDialog product={editing} onClose={() => setEditing(null)} />
    </div>);

}