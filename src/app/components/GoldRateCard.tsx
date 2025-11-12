import { TrendingUp, TrendingDown } from 'lucide-react';
import { goldRate } from '@/lib/data';
import { cn } from '@/lib/utils';

export function GoldRateCard() {
  const isPositive = goldRate.change >= 0;

  return (
    <div className="bg-background/50 rounded-lg p-4 w-full sm:w-auto">
      <p className="text-sm uppercase text-muted-foreground mb-1">Today's Gold Rate (24K)</p>
      <p className="text-2xl font-bold text-foreground">${goldRate.value.toFixed(2)}</p>
      <div className={cn(
        "flex items-center text-sm mt-1",
        isPositive ? "text-green-400" : "text-red-400"
      )}>
        {isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
        <span>{goldRate.change.toFixed(2)}%</span>
      </div>
    </div>
  );
}
