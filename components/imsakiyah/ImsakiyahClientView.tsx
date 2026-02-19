'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/SelectFixed';
import { getJadwalImsakiyah, getKabKota, getProvinsi } from '@/lib/api/imsakiyah';
import { ImsakiyahData } from '@/types/imsakiyah';
import { MapPin, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';

import { ScheduleTable } from '@/components/imsakiyah/ScheduleTable';

export function ImsakiyahClientView() {
  const [provinces, setProvinces] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [schedule, setSchedule] = useState<ImsakiyahData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const data = await getProvinsi();
        setProvinces(data);
      } catch (error) {
        console.error('Failed to fetch provinces:', error);
      }
    };
    fetchProvinces();
  }, []);

  useEffect(() => {
    const fetchCities = async () => {
      if (!selectedProvince) return;
      try {
        const data = await getKabKota(selectedProvince);
        setCities(data);
        setSchedule(null); // Reset schedule when province changes
      } catch (error) {
        console.error('Failed to fetch cities:', error);
      }
    };
    fetchCities();
  }, [selectedProvince]);

  useEffect(() => {
    const fetchSchedule = async () => {
      if (!selectedCity) return;
      setLoading(true);
      try {
        const data = await getJadwalImsakiyah(selectedProvince, selectedCity);
        setSchedule(data);
      } catch (error) {
        console.error('Failed to fetch schedule:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, [selectedProvince, selectedCity]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-primary-900 mb-4">
          Jadwal Imsakiyah
        </h1>
        <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
          Simpan dan bagikan jadwal imsakiyah Ramadhan 1447 H untuk wilayah Anda.
        </p>
      </div>

      <Card className="p-6 md:p-8 mb-12 bg-white shadow-lg border-neutral-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
            <div className="space-y-2">
            <label className="text-sm font-bold text-primary-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-600" />
              Pilih Provinsi
            </label>
            <Select 
              value={selectedProvince} 
              onValueChange={setSelectedProvince} 
              disabled={loading}
            >
              <SelectTrigger className="bg-cream-50 border-primary-100 focus:ring-primary-200">
                <SelectValue placeholder="-- Pilih Provinsi --" />
              </SelectTrigger>
              <SelectContent>
                {provinces.map((prov) => (
                  <SelectItem key={prov} value={prov}>
                    {prov}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-primary-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-600" />
              Pilih Kota/Kabupaten
            </label>
            <Select 
              value={selectedCity} 
              onValueChange={setSelectedCity} 
              disabled={!selectedProvince || loading}
            >
              <SelectTrigger className="bg-cream-50 border-primary-100 focus:ring-primary-200">
                <SelectValue placeholder="-- Pilih Kota --" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
             <Button 
               onClick={handlePrint} 
               disabled={!schedule} 
               variant="outline" 
               className="w-full text-primary-700 border-primary-200 hover:bg-primary-50 gap-2"
             >
               <Printer className="w-4 h-4" />
               Cetak Jadwal
             </Button>
          </div>
        </div>
      </Card>

      {schedule && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 print:animate-none">
          {/* Print Header - Visible only when printing */}
          <div className="hidden print:block text-center mb-8 border-b-2 border-black pb-4">
             <h1 className="text-3xl font-bold uppercase tracking-wider mb-2">Jadwal Imsakiyah Ramadhan 1447 H</h1>
             <h2 className="text-xl">{selectedProvince}, {selectedCity}</h2>
             <p className="text-sm mt-2">Sumber: Kemenag RI | Diunduh dari: nurramadhan.vercel.app</p>
          </div>

          <div className="mb-8 p-4 bg-primary-50 border border-primary-100 rounded-xl flex items-center justify-between flex-wrap gap-4 print:hidden">
             <div>
               <h3 className="font-bold text-primary-900 text-lg">{selectedProvince}, {selectedCity}</h3>
               <p className="text-sm text-neutral-600">Ramadhan 1447 H / 2026 M</p>
             </div>
             <div className="text-right">
                <span className="text-xs text-neutral-500 block">Sumber Data:</span>
                <span className="font-medium text-primary-700">Kemenag RI</span>
             </div>
          </div>

          <div className="print:block"> 
             {/* Note: The ScheduleTable itself needs to respond to print. 
                 Since we just updated it, it has a desktop view table. 
                 Mobile view is hidden on md+. Print ignores screen size but usually takes desktop styles if width ample.
                 We will ensure the table is visible on print. */}
             <div className="hidden print:block">
                {/* Print-specific table override if needed, otherwise rely on desktop table */}
             </div>
             {/* Render standard component which now handles responsive */}
             <div className="print:shadow-none print:border-none">
                <ScheduleTable data={schedule.imsakiyah} />
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
