import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { Clock, Moon, Sun, Sunrise, Sunset } from 'lucide-react';

interface PrayerTimeCardProps {
  name: string;
  time: string;
  isActive?: boolean;
}

const getIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'imsak': return Clock;
    case 'subuh': return Sunrise; // Or Moon with cloud
    case 'terbit': return Sunrise;
    case 'dhuha': return Sun;
    case 'dzuhur': return Sun;
    case 'ashar': return Sun;
    case 'maghrib': return Sunset;
    case 'isya': return Moon;
    default: return Clock;
  }
};

export function PrayerTimeCard({ name, time, isActive }: PrayerTimeCardProps) {
  const Icon = getIcon(name);

  return (
    <Card
      glass
      className={cn(
        'flex flex-col items-center justify-center p-4 min-w-[100px] flex-1 transition-all',
        isActive ? 'bg-gold-500/20 border-gold-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)] scale-105' : 'hover:bg-white/10'
      )}
    >
      <Icon className={cn('w-6 h-6 mb-2', isActive ? 'text-gold-400' : 'text-white/50')} />
      <span className="text-xs uppercase tracking-wider text-white/70 mb-1">{name}</span>
      <span className={cn('text-xl font-bold font-display', isActive ? 'text-white' : 'text-white/90')}>
        {time}
      </span>
    </Card>
  );
}
