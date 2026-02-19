'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DoaItem } from '@/types/doa_fixed';
import { Copy } from 'lucide-react';
import { useState } from 'react';

interface DoaCardProps {
  doa: DoaItem;
}

export function DoaCard({ doa }: DoaCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = `${doa.judul}\n\n${doa.arab}\n\n${doa.latin}\n\nArtinya: ${doa.terjemah}\n\n(Sumber: ${doa.source})`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="hover:border-primary-200 transition-all duration-300 group">
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="font-display font-bold text-lg text-primary-900 group-hover:text-primary-700 transition-colors">
            {doa.judul}
          </h3>
          <div className="flex gap-1">
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleCopy}
                className="h-8 w-8 text-neutral-400 hover:text-primary-600 rounded-full"
                title="Salin Doa"
             >
                {copied ? <span className="text-xs font-bold text-green-600">✓</span> : <Copy className="w-4 h-4" />}
             </Button>
          </div>
        </div>

        <div className="bg-neutral-50/50 rounded-xl p-4 border border-neutral-100/50">
          <p className="font-arabic text-2xl text-right leading-loose text-neutral-800 mb-3" dir="rtl">
            {doa.arab}
          </p>
          <p className="text-primary-700 font-medium text-sm italic mb-2">
            {doa.latin}
          </p>
          <p className="text-neutral-600 text-sm leading-relaxed">
            {doa.terjemah}
          </p>
        </div>

        <div className="flex justify-between items-center text-xs text-neutral-400 pt-2 border-t border-neutral-100">
           <span>{doa.tag || 'Umum'}</span>
           <span>{doa.source}</span>
        </div>
      </div>
    </Card>
  );
}
