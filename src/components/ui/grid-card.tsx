import * as React from 'react';
import { cn } from '@/src/lib/utils';

export function GridCard({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-xl border bg-card p-4 text-card-foreground shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
