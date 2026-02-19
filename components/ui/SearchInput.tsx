import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import { InputHTMLAttributes, forwardRef } from 'react';

export interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 pointer-events-none" />
        <input
          ref={ref}
          type="text"
          className={cn(
            'flex h-12 w-full rounded-2xl border border-neutral-200 bg-white px-12 py-2 text-base ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-100 focus-visible:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 shadow-sm hover:border-primary-200',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';

export { SearchInput };
