import Link from 'next/link';
import { MapPin, Clock } from 'lucide-react';
import { goldRate, utilityNavLinks } from '@/lib/data';

export function GoldTicker() {
  const tickerText = `Live Gold Rate: 24K $${goldRate.value.toFixed(2)} (${goldRate.change > 0 ? '+' : ''}${goldRate.change.toFixed(2)}%)`;

  return (
    <div className="bg-bg-2 text-sm text-muted-foreground w-full z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10">
        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-scroll">
            <span className="text-gold-shimmer mr-8">{tickerText}</span>
            <span className="text-gold-shimmer mr-8">{tickerText}</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {utilityNavLinks.map((link) => (
            <Link key={link.text} href={link.href} className="hover:text-gold transition-colors">
              {link.text}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
