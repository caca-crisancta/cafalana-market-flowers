import React from 'react';

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, required, optional, error, hint, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-charcoal">
        {label}
        {required &&
        <span className="text-danger" aria-hidden="true">
            *
          </span>
        }
        {optional && <span className="text-xs font-normal text-muted">(opsional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error &&
      <p className="mt-1 text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      }
    </div>);

}