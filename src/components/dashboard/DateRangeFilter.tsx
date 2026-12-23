import React from 'react';
import { presetRange, type DateRange, type RangePreset } from '../../utils/date';
import { inputClass } from '../../utils/styles';

const PRESETS: {id: RangePreset;label: string;}[] = [
{ id: 'today', label: 'Hari ini' },
{ id: '7d', label: '7 hari' },
{ id: 'month', label: 'Bulan ini' },
{ id: 'last_month', label: 'Bulan lalu' },
{ id: 'custom', label: 'Kustom' }];


interface DateRangeFilterProps {
  preset: RangePreset;
  range: DateRange;
  onChange: (preset: RangePreset, range: DateRange) => void;
}

export function DateRangeFilter({ preset, range, onChange }: DateRangeFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex rounded-lg border border-softgray bg-white p-0.5" role="group" aria-label="Rentang tanggal">
        {PRESETS.map((p) =>
        <button
          key={p.id}
          type="button"
          aria-pressed={preset === p.id}
          onClick={() => onChange(p.id, p.id === 'custom' ? range : presetRange(p.id))}
          className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${preset === p.id ? 'bg-plum text-white' : 'text-muted hover:text-plum'}`}>
          
            {p.label}
          </button>
        )}
      </div>
      {preset === 'custom' &&
      <div className="flex items-center gap-1.5">
          <label htmlFor="range-from" className="sr-only">
            Dari tanggal
          </label>
          <input id="range-from" type="date" className={`${inputClass} h-9 w-auto py-1`} value={range.from} max={range.to} onChange={(e) => e.target.value && onChange('custom', { ...range, from: e.target.value })} />
          <span className="text-xs text-muted">–</span>
          <label htmlFor="range-to" className="sr-only">
            Sampai tanggal
          </label>
          <input id="range-to" type="date" className={`${inputClass} h-9 w-auto py-1`} value={range.to} min={range.from} onChange={(e) => e.target.value && onChange('custom', { ...range, to: e.target.value })} />
        </div>
      }
    </div>);

}