import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { can } from '../../utils/permissions';

interface Result {
  label: string;
  meta: string;
  to: string;
}

export function GlobalSearch({
  area
}: {
  area: 'admin' | 'manager' | 'owner';
}) {
  const { orders, products } = useStore();
  const { suppliers, employees, inventory } = useBusiness();
  const { user } = useAuth();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const results = useMemo<Result[]>(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    const base = area === 'admin' ? '/admin' : '/manager';
    const out: Result[] = [];
    orders.
    filter((o) => `${o.id} ${o.customerName}`.toLowerCase().includes(term)).
    slice(0, 4).
    forEach((o) => out.push({ label: o.id, meta: `Pesanan · ${o.customerName}`, to: `${base}/pesanan/${o.id}` }));
    if (area === 'admin') {
      products.
      filter((p) => p.name.toLowerCase().includes(term)).
      slice(0, 4).
      forEach((p) => out.push({ label: p.name, meta: 'Produk', to: `/admin/produk?q=${encodeURIComponent(p.name)}` }));
    } else {
  if (can(user?.role, 'suppliers.manage')) {
    suppliers
      .filter((s) => s.name.toLowerCase().includes(term))
      .slice(0, 3)
      .forEach((s) =>
        out.push({
          label: s.name,
          meta: 'Pemasok',
          to: `/manager/pemasok/${s.id}`
        })
      );
  }

  if (can(user?.role, 'employees.manage')) {
    employees
      .filter((e) => e.name.toLowerCase().includes(term))
      .slice(0, 3)
      .forEach((e) =>
        out.push({
          label: e.name,
          meta: `Karyawan · ${e.position}`,
          to: `/manager/karyawan?q=${encodeURIComponent(e.name)}`
        })
      );
  }

  if (can(user?.role, 'inventory.manage')) {
    inventory
      .filter((i) => i.name.toLowerCase().includes(term))
      .slice(0, 3)
      .forEach((i) =>
        out.push({
          label: i.name,
          meta: 'Persediaan',
          to: `/manager/persediaan?q=${encodeURIComponent(i.name)}`
        })
      );
  }
}
    return out.slice(0, 10);
  }, [q, area, orders, products, suppliers, employees, inventory, user?.role]);

  return (
    <div className="relative w-full max-w-md" ref={ref}>
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve" aria-hidden="true" />
      <label htmlFor="dash-search" className="sr-only">
        Cari
      </label>
      <input
        id="dash-search"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        placeholder={area === 'admin' ? 'Cari pesanan, pelanggan, produk…' : 'Cari pesanan, pemasok, karyawan…'}
        className="h-10 w-full rounded-lg border border-softgray bg-ivory pl-9 pr-3 text-sm text-charcoal placeholder:text-mauve focus:border-plum focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender/60"
        autoComplete="off" />
      
      {open && q.trim().length >= 2 &&
      <div className="absolute left-0 right-0 top-12 z-40 rounded-xl border border-softgray bg-white p-1.5 shadow-lg">
          {results.length === 0 ?
        <p className="px-3 py-3 text-sm text-muted">Tidak ada hasil untuk "{q}".</p> :

        results.map((r) =>
        <Link
          key={r.to + r.label}
          to={r.to}
          onClick={() => {
            setOpen(false);
            setQ('');
          }}
          className="block rounded-lg px-3 py-2 hover:bg-mist">
          
                <span className="block truncate text-sm font-medium text-charcoal">{r.label}</span>
                <span className="block text-xs text-muted">{r.meta}</span>
              </Link>
        )
        }
        </div>
      }
    </div>);

}