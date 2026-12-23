import React from 'react';

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}

export function Tabs({ tabs, value, onChange, label }: TabsProps) {
  return (
    <div className="scrollbar-thin -mb-px flex gap-1 overflow-x-auto" role="tablist" aria-label={label}>
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors duration-150 ${
            active ? 'border-plum font-medium text-plum' : 'border-transparent text-muted hover:text-charcoal'}`
            }>
            
            {t.label}
            {t.count !== undefined && <span className={`rounded-full px-1.5 text-[11px] ${active ? 'bg-mist text-plum' : 'bg-softgray/70 text-muted'}`}>{t.count}</span>}
          </button>);

      })}
    </div>);

}