import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { JadwalHarian } from '@/types/imsakiyah';

interface ScheduleTableProps {
  data: JadwalHarian[];
}

export function ScheduleTable({ data }: ScheduleTableProps) {
  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-neutral-200 shadow-sm bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-primary-600 text-white uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4 font-semibold">Tanggal</th>
              <th className="px-6 py-4 font-semibold">Imsak</th>
              <th className="px-6 py-4 font-semibold">Subuh</th>
              <th className="px-6 py-4 font-semibold text-white/70">Terbit</th>
              <th className="px-6 py-4 font-semibold text-white/70">Dhuha</th>
              <th className="px-6 py-4 font-semibold">Dzuhur</th>
              <th className="px-6 py-4 font-semibold">Ashar</th>
              <th className="px-6 py-4 font-semibold bg-primary-800 border-l border-primary-700">Maghrib</th>
              <th className="px-6 py-4 font-semibold">Isya</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {data.map((row, idx) => (
              <tr 
                key={idx} 
                className={cn(
                  'hover:bg-primary-50/50 transition-colors',
                  idx % 2 === 0 ? 'bg-white' : 'bg-cream-50/30'
                )}
              >
                <td className="px-6 py-4 font-medium text-primary-900 border-r border-neutral-100 bg-neutral-50/30">
                  {row.tanggal}
                </td>
                <td className="px-6 py-4 text-primary-700 font-bold">{row.imsak}</td>
                <td className="px-6 py-4 text-neutral-700">{row.subuh}</td>
                <td className="px-6 py-4 text-neutral-400">{row.terbit}</td>
                <td className="px-6 py-4 text-neutral-400">{row.dhuha}</td>
                <td className="px-6 py-4 text-neutral-700">{row.dzuhur}</td>
                <td className="px-6 py-4 text-neutral-700">{row.ashar}</td>
                <td className="px-6 py-4 text-white font-bold bg-primary-600 shadow-inner">{row.maghrib}</td>
                <td className="px-6 py-4 text-neutral-700">{row.isya}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {data.map((row, idx) => (
          <Card key={idx} className="p-4 bg-white border-neutral-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary-500"></div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-neutral-100">
              <span className="font-bold text-primary-900">{row.tanggal}</span>
              <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-1 rounded-full">1447 H</span>
            </div>
            
            <div className="grid grid-cols-3 gap-y-4 gap-x-2 text-center">
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Imsak</span>
                <span className="font-bold text-primary-700">{row.imsak}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Subuh</span>
                <span className="font-bold text-neutral-700">{row.subuh}</span>
              </div>
              <div className="flex flex-col relative">
                {/* Highlight Maghrib */}
                <div className="absolute inset-0 bg-primary-50 rounded-lg -m-1 z-0"></div>
                <span className="text-[10px] text-primary-600 uppercase tracking-wider mb-1 relative z-10 font-bold">Maghrib</span>
                <span className="font-bold text-primary-800 relative z-10">{row.maghrib}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Dzuhur</span>
                <span className="font-medium text-neutral-600">{row.dzuhur}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Ashar</span>
                <span className="font-medium text-neutral-600">{row.ashar}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Isya</span>
                <span className="font-medium text-neutral-600">{row.isya}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
