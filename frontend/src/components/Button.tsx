import React from 'react';
import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  to?: string;
  fullWidth?: boolean;
}

const base =
'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-strong',
  dark: 'bg-ink text-white hover:bg-ink/85',
  secondary: 'border border-line bg-surface text-ink hover:border-ink/30',
  ghost: 'text-ink hover:bg-ink/5',
  danger: 'bg-danger text-white hover:bg-danger/90'
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-[15px]'
};

export function Button({ variant = 'primary', size = 'md', to, fullWidth, className, children, ...rest }: ButtonProps) {
  const classes = twMerge(base, variants[variant], sizes[size], fullWidth && 'w-full', className);
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>);

  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>);

}