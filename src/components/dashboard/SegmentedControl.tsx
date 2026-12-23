import React from 'react';

interface SegmentedControlProps<T extends string> {
  options: {id: T;label: string;}[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}

export function SegmentedControl<T extends string>({ options, value, onChange, label }: SegmentedControlProps<T>) {
  return (
    <div className="inline-flex rounded-lg border border-softgray bg-white p-0.5" role="group" aria-label={label}>
      {options.map((o) =>
      <button
        key={o.id}
        type="button"
        aria-pressed={value === o.id}
        onClick={() => onChange(o.id)}
        className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${value === o.id ? 'bg-mist text-plum' : 'text-muted hover:text-plum'}`}>
        
          {o.label}
        </button>
      )}
    </div>);

}