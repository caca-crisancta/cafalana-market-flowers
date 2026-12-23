import React from 'react';
import { Loader2Icon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: React.ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-plum text-white hover:bg-plum-dark',
  secondary: 'bg-mist text-plum hover:bg-lavender/40',
  outline: 'border border-softgray bg-white text-charcoal hover:border-plum/40 hover:text-plum',
  ghost: 'text-muted hover:bg-mist hover:text-plum',
  danger: 'bg-danger text-white hover:bg-danger/90',
  success: 'bg-ok text-white hover:bg-ok/90'
};

const SIZES: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-sm'
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string): string {
  return twMerge(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className
  );
}

export function Button({ variant = 'primary', size = 'md', loading, icon, className, children, disabled, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" /> : icon}
      {children}
    </button>);

}