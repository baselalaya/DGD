"use client";

import Link from 'next/link';
import { goldRate, utilityNavLinks } from '@/lib/data';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export interface GoldTickerProps {
  onSearchClick: () => void;
}

export function GoldTicker({ onSearchClick }: GoldTickerProps) {
  const isPositive = goldRate.change >= 0;

  return (
    <div className="bg-bg-2 text-sm text-muted-foreground w-full z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10">
        <div className="flex items-center gap-2">
            <span className="text-gold-shimmer font-semibold uppercase">Live Gold Rate (24K):</span>
            <span className="font-bold text-foreground">${goldRate.value.toFixed(2)}</span>
            <div className={cn(
                "flex items-center text-xs",
                isPositive ? "text-green-400" : "text-red-400"
            )}>
                {isPositive ? <TrendingUp size={14} className="mr-0.5" /> : <TrendingDown size={14} className="mr-0.5" />}
                <span>{goldRate.change.toFixed(2)}%</span>
            </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {utilityNavLinks.map((link) => (
            <Link key={link.text} href={link.href} className="hover:text-gold transition-colors uppercase">
              {link.text}
            </Link>
          ))}
          <button onClick={onSearchClick} className="flex items-center hover:text-gold transition-colors uppercase" aria-label="Open search">
            <Search className="h-4 w-4 mr-1" />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
