'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-sm', className)}>
      <Link
        href="/"
        className="flex items-center gap-1 text-navy-700 hover:text-ink transition-colors text-sm"
      >
        <Home className="h-3.5 w-3.5" />
        <span className="sr-only">Home</span>
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-navy-500" aria-hidden="true" />
          {item.href ? (
            <Link
              href={item.href}
              className="text-navy-700 hover:text-ink transition-colors text-sm"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground text-sm font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
