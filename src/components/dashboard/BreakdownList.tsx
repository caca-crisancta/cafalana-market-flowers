import React from 'react';
import { formatRupiah } from '../../utils/currency';

interface BreakdownListProps {
  items: {name: string;value: number;}[];
  color?: string;
  emptyText?: string;
  format?: (v: number) => string;
}

/** Accessible horizontal bar breakdown — doubles as its own readable table. */
export function BreakdownList({ items, color = '#76558F', emptyText = 'Belum ada data.', format = formatRupiah }: BreakdownListProps) {
  const max = Math.max(...items.map((i) => i.value), 0);
  const total = items.reduce((s, i) => s + i.value, 0);
  if (items.length === 0 || total === 0) return <p className="px-5 py-6 text-sm text-muted">{emptyText}</p>;
  return (
    <ul className="space-y-3 px-5 py-4">
      {items.map((i) =>
      <li key={i.name}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate text-charcoal">{i.name}</span>
            <span className="shrink-0 tabular-nums text-charcoal">
              {format(i.value)} <span className="text-xs text-muted">({Math.round(i.value / total * 100)}%)</span>
            </span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-mist" aria-hidden="true">
            <div className="h-2 rounded-full" style={{ width: `${max ? i.value / max * 100 : 0}%`, backgroundColor: color }} />
          </div>
        </li>
      )}
    </ul>);

}