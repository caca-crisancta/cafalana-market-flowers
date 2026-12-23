import React from 'react';
import { ConstructionIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';

export function ComingSoon({ title, subtitle }: {title: string;subtitle: string;}) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <Panel>
        <div className="flex flex-col items-center px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mist text-plum">
            <ConstructionIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-4 text-base font-semibold text-charcoal">Modul sedang disiapkan</p>
          <p className="mt-1 max-w-md text-sm text-muted">Halaman ini belum tersedia di prototipe. Data contoh terkait sudah disiapkan dan akan ditampilkan di sini.</p>
        </div>
      </Panel>
    </div>);

}