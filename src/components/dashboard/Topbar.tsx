import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BellIcon, MenuIcon } from 'lucide-react';
import { GlobalSearch } from './GlobalSearch';
import { DemoBadge } from '../ui/DemoBadge';
import { useAuth } from '../../contexts/AuthContext';
import { useStore } from '../../contexts/StoreContext';
import { useBusiness } from '../../contexts/BusinessContext';
import { can } from '../../utils/permissions';
import { formatLongDate, todayLocal } from '../../utils/date';

interface TopbarProps {
  area: 'admin' | 'manager' | 'owner';
  title: string;
  onMenu: () => void;
}

interface Notice {
  text: string;
  to: string;
}

export function Topbar({ area, title, onMenu }: TopbarProps) {
  const { user } = useAuth();
  const { orders } = useStore();
  const { requests, expenses, inventory } = useBusiness();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const notices = useMemo<Notice[]>(() => {
    const list: Notice[] = [];
    if (area === 'admin') {
      const fresh = orders.filter((o) => o.status === 'pesanan_masuk');
      const confirm = orders.filter((o) => o.status === 'menunggu_konfirmasi');
      if (fresh.length) list.push({ text: `${fresh.length} pesanan baru belum ditinjau`, to: '/admin/pesanan-masuk' });
      if (confirm.length) list.push({ text: `${confirm.length} pesanan menunggu konfirmasi`, to: '/admin/pesanan-masuk' });
    } else {
      const pendingReq = requests.filter((r) => r.status === 'menunggu_persetujuan');
      const pendingExp = expenses.filter((e) => e.approval === 'menunggu');
      const low = inventory.filter((i) => i.minStock !== null && i.stock < i.minStock);
      if (pendingReq.length && can(user?.role, 'procurement.approve')) {
  list.push({
    text: `${pendingReq.length} permintaan pengadaan menunggu persetujuan`,
    to: '/manager/pengadaan'
  });
}

if (pendingExp.length && can(user?.role, 'expenses.approve')) {
  list.push({
    text: `${pendingExp.length} pengeluaran menunggu persetujuan`,
    to: '/manager/pengeluaran'
  });
}

if (low.length) {
  list.push({
    text: `${low.length} item persediaan di bawah batas minimum`,
    to: '/manager/persediaan'
  });
}
    }
    return list;
  }, [area, orders, requests, expenses, inventory, user?.role]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-softgray bg-white/95 backdrop-blur no-print">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button type="button" onClick={onMenu} className="rounded-lg p-2 text-charcoal hover:bg-mist lg:hidden" aria-label="Buka navigasi">
          <MenuIcon className="h-5 w-5" />
        </button>
        <div className="hidden min-w-0 md:block">
          <p className="truncate text-sm font-semibold text-charcoal">{title}</p>
          <p className="text-xs text-muted">{formatLongDate(todayLocal())}</p>
        </div>
        <div className="flex flex-1 justify-end md:justify-center">
          <GlobalSearch area={area} />
        </div>
        <div className="hidden sm:block">
          <DemoBadge label="Mode Demo" />
        </div>
        <div className="relative" ref={ref}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="relative rounded-lg p-2 text-charcoal hover:bg-mist"
            aria-label={`Notifikasi, ${notices.length} baru`}
            aria-expanded={open}>
            
            <BellIcon className="h-5 w-5" />
            {notices.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-petal ring-2 ring-white" aria-hidden="true" />}
          </button>
          {open &&
          <div className="absolute right-0 top-12 w-80 rounded-xl border border-softgray bg-white p-2 shadow-lg" role="menu">
              <p className="px-3 py-2 text-xs font-semibold text-muted">Notifikasi</p>
              {notices.length === 0 ?
            <p className="px-3 py-4 text-sm text-muted">Tidak ada notifikasi baru.</p> :

            notices.map((n) =>
            <Link key={n.text} to={n.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-charcoal hover:bg-mist" role="menuitem">
                    {n.text}
                  </Link>
            )
            }
            </div>
          }
        </div>
        {user &&
        <Link
          to={
  area === 'admin'
    ? '/admin/profil'
    : area === 'manager'
      ? '/manager'
      : '/owner'
}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-sm font-semibold text-plum"
          aria-label={`Profil ${user.name}`}>
          
            {user.name.charAt(0)}
          </Link>
        }
      </div>
    </header>);

}