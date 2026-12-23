import React from 'react';
import { InboxIcon } from 'lucide-react';
import { EmptyState } from '../ui/EmptyState';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  caption: string;
  emptyTitle?: string;
  emptyText?: string;
  minWidth?: number;
}

export function DataTable<T>({ columns, rows, rowKey, caption, emptyTitle = 'Belum ada data', emptyText, minWidth = 720 }: DataTableProps<T>) {
  if (rows.length === 0) return <EmptyState icon={InboxIcon} title={emptyTitle} text={emptyText} />;
  return (
    <div className="scrollbar-thin overflow-x-auto">
      <table className="w-full text-sm" style={{ minWidth }}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-softgray bg-ivory">
            {columns.map((c) =>
            <th
              key={c.key}
              scope="col"
              className={`whitespace-nowrap px-4 py-3 text-xs font-medium text-muted ${c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : 'text-left'} ${c.className ?? ''}`}>
              
                {c.header}
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-softgray">
          {rows.map((row) =>
          <tr key={rowKey(row)} className="transition-colors duration-150 hover:bg-ivory">
              {columns.map((c) =>
            <td key={c.key} className={`px-4 py-3 align-middle text-charcoal ${c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : 'text-left'} ${c.className ?? ''}`}>
                  {c.render(row)}
                </td>
            )}
            </tr>
          )}
        </tbody>
      </table>
    </div>);

}