"use client";

import { useCountUp } from '@/hooks/useCountUp';
import { stats } from '@/lib/data';
import { cn } from '@/lib/utils';
import Image from 'next/image';

function StatItem({ value, label }: { value: number | string, label: string }) {
  const isNumeric = typeof value === 'number';
  const { count, ref } = isNumeric ? useCountUp(value, 2000) : { count: value, ref: null };

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl md:text-5xl font-bold text-gold">
        {isNumeric ? count.toLocaleString() : value}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function StatsStrip() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="flex justify-center">
          <div className="bg-background rounded-lg p-8 shadow-lg max-w-sm w-full">
            <div className="flex items-center gap-4">
              <Image src="/tripadvisor.svg" alt="TripAdvisor Logo" width={50} height={50} />
              <div>
                <h3 className="text-xl font-bold text-foreground">Traveller's Choice</h3>
                <p className="text-muted-foreground">2023 Best of the Best</p>
              </div>
            </div>
            <div className="flex mt-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-green-500 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">"An absolute paradise for jewellery lovers. The craftsmanship is beyond compare."</p>
            <p className="mt-2 text-sm font-semibold text-foreground">- Frequent Visitor</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat) => (
            <StatItem key={stat.id} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </div>
  );
}
