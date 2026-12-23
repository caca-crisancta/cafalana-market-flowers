import React from 'react';
import { twMerge } from 'tailwind-merge';

interface PanelProps {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Panel({ title, description, actions, children, className, bodyClassName }: PanelProps) {
  return (
    <section className={twMerge('overflow-hidden rounded-xl border border-softgray bg-white', className)}>
      {(title || actions) &&
      <div className="flex flex-col gap-3 border-b border-softgray px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            {title && <h2 className="text-sm font-semibold text-charcoal">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      }
      <div className={bodyClassName}>{children}</div>
    </section>);

}