import React from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  label?: string;
}

export function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'md', label = 'Jumlah' }: QuantitySelectorProps) {
  const h = size === 'sm' ? 'h-8' : 'h-11';
  const w = size === 'sm' ? 'w-8' : 'w-10';
  return (
    <div className={`inline-flex items-center rounded-full border border-softgray bg-white ${h}`} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`flex ${h} ${w} items-center justify-center rounded-full text-charcoal transition-colors duration-150 hover:text-plum disabled:opacity-40`}
        aria-label="Kurangi jumlah">
        
        <MinusIcon className="h-3.5 w-3.5" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isFinite(n)) onChange(Math.max(min, Math.min(max, Math.floor(n))));
        }}
        className="w-9 bg-transparent text-center text-sm font-medium text-charcoal [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        aria-label={label} />
      
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`flex ${h} ${w} items-center justify-center rounded-full text-charcoal transition-colors duration-150 hover:text-plum disabled:opacity-40`}
        aria-label="Tambah jumlah">
        
        <PlusIcon className="h-3.5 w-3.5" />
      </button>
    </div>);

}