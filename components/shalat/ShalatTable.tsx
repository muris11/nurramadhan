'use client';

import { cn } from '@/lib/utils'; // Assuming cn utility exists, if not use clsx or just template literals
import { ShalatSchedule } from '@/types/shalat';
import { useEffect, useState } from 'react';

interface ShalatTableProps {
  data: ShalatSchedule[];
}

export function ShalatTable({ data }: ShalatTableProps) {
  const [today, setToday] = useState<string>('');

  useEffect(() => {
    // Format today as used in API response if possible, or matches date
    // API date format: "2026-02-11"
    const now = new Date();
    const formatted = now.toISOString().split('T')[0];
    setToday(formatted);
  }, []);

  if (!data || data.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <table className="w-full text-sm text-center">
        <thead>
          <tr className="bg-primary-900 text-white">
            <th className="p-4 font-medium text-left">Tanggal</th>
            <th className="p-4 font-medium">Imsak</th>
            <th className="p-4 font-medium">Subuh</th>
            <th className="p-4 font-medium">Dzuhur</th>
            <th className="p-4 font-medium">Ashar</th>
            <th className="p-4 font-medium">Maghrib</th>
            <th className="p-4 font-medium">Isya</th>
          </tr>
        </thead>
        <tbody className="options-striped">
          {data.map((schedule, index) => {
            const isToday = schedule.date === today;
            return (
              <tr 
                key={index} 
                className={cn(
                  "border-b border-neutral-100 hover:bg-primary-50/50 transition-colors text-neutral-700",
                  isToday ? "bg-primary-50 border-l-4 border-l-primary-500 font-medium text-primary-900" : "odd:bg-white even:bg-neutral-50/30"
                )}
              >
                <td className="p-4 text-left whitespace-nowrap">
                   {schedule.tanggal}
                </td>
                <td className="p-4">{schedule.imsak}</td>
                <td className="p-4">{schedule.subuh}</td>
                <td className="p-4">{schedule.dzuhur}</td>
                <td className="p-4">{schedule.ashar}</td>
                <td className="p-4">{schedule.maghrib}</td>
                <td className="p-4">{schedule.isya}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
