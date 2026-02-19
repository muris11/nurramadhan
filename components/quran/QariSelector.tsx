'use client';

import {
    Select, SelectContent, SelectItem, SelectTrigger,
    SelectValue,
} from '@/components/ui/SelectFixed';

interface QariSelectorProps {
  selectedQari: string;
  onQariChange: (qariId: string) => void;
}

const QARIS = [
  { id: '01', name: 'Abdullah Al-Juhany' },
  { id: '02', name: 'Abdul Muhsin Al-Qasim' },
  { id: '03', name: 'Abdurrahman as-Sudais' },
  { id: '04', name: 'Ibrahim Al-Dossari' },
  { id: '05', name: 'Misyari Rasyid Al-Afasi' },
];

export function QariSelector({ selectedQari, onQariChange }: QariSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-neutral-500 hidden md:inline-block">Qari:</span>
      <Select value={selectedQari} onValueChange={onQariChange}>
        <SelectTrigger className="w-[180px] md:w-[220px] bg-white border-primary-100 text-primary-900">
          <SelectValue placeholder="Pilih Qari" />
        </SelectTrigger>
        <SelectContent>
          {QARIS.map((qari) => (
            <SelectItem key={qari.id} value={qari.id}>
              {qari.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
