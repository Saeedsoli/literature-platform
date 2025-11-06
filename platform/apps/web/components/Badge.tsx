import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning';
}

function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
  const variantStyles = {
    primary: 'border-transparent bg-brand-light text-brand-dark',
    secondary: 'border-transparent bg-slate-100 text-text-secondary',
    success: 'border-transparent bg-green-100 text-green-800',
    warning: 'border-transparent bg-amber-100 text-amber-800',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };