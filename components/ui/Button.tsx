import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50 active:scale-95 disabled:active:scale-100',
          {
            // Primary: Deep Emerald
            'bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-lg shadow-primary-900/10 hover:shadow-primary-900/20 hover:-translate-y-0.5 hover:brightness-110': variant === 'primary',
            
            // Gold: Premium Accent
            'bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-lg shadow-gold-900/10 hover:shadow-gold-900/20 hover:-translate-y-0.5 hover:brightness-105': variant === 'gold',
            
            // Secondary: White/Cream Surface
            'bg-white text-primary-900 border border-neutral-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-cream-50': variant === 'secondary',
            
            // Outline
            'border-2 border-primary-200 bg-transparent text-primary-700 hover:border-primary-600 hover:bg-primary-50': variant === 'outline',
            
            // Ghost
            'bg-transparent text-neutral-600 hover:text-primary-700 hover:bg-primary-50/50': variant === 'ghost',
            
            'h-9 px-4 text-sm': size === 'sm',
            'h-12 px-6 text-base': size === 'md',
            'h-14 px-8 text-lg font-semibold tracking-wide': size === 'lg',
            'h-10 w-10': size === 'icon',
          },
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button };
