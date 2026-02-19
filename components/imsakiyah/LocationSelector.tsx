'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/SelectFixed';
import { getKabKota, getProvinsi } from '@/lib/api/imsakiyah';
import { getSavedLocation, saveLocation } from '@/lib/storage';
import { MapPin, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LocationSelectorProps {
  onLocationChange: (provinsi: string, kabkota: string) => void;
}

export function LocationSelector({ onLocationChange }: LocationSelectorProps) {
  const [provinces, setProvinces] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  
  const [selectedProv, setSelectedProv] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load provinces on mount
  useEffect(() => {
    const fetchProvinces = async () => {
      const data = await getProvinsi();
      setProvinces(data);
    };
    fetchProvinces();

    // Check saved location
    const saved = getSavedLocation();
    if (saved) {
      setSelectedProv(saved.provinsi);
      setSelectedCity(saved.kabkota);
      // We need to fetch cities for the saved province
      getKabKota(saved.provinsi).then(setCities);
      // Trigger parent update
      onLocationChange(saved.provinsi, saved.kabkota);
    }
  }, []);

  // Fetch cities when province changes
  const handleProvChange = async (prov: string) => {
    setSelectedProv(prov);
    setSelectedCity('');
    setIsLoading(true);
    
    const cityData = await getKabKota(prov);
    setCities(cityData);
    setIsLoading(false);
  };

  const handleSearch = () => {
    if (selectedProv && selectedCity) {
      onLocationChange(selectedProv, selectedCity);
      saveLocation({ provinsi: selectedProv, kabkota: selectedCity });
    }
  };

  return (
    <Card className="p-6 mb-8">
      <div className="flex items-center gap-2 mb-4 text-gold-400">
        <MapPin className="w-5 h-5" />
        <h3 className="font-bold text-lg">Pilih Lokasi</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-600">Provinsi</label>
            <Select value={selectedProv} onValueChange={(val) => handleProvChange(val)}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih Provinsi" />
                </SelectTrigger>
                <SelectContent>
                    {provinces.map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        
        <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-600">Kabupaten/Kota</label>
            <Select value={selectedCity} onValueChange={setSelectedCity} disabled={!selectedProv || isLoading}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder={isLoading ? 'Memuat...' : 'Pilih Kota'} />
                </SelectTrigger>
                <SelectContent>
                    {cities.map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

        <Button 
          onClick={handleSearch} 
          disabled={!selectedProv || !selectedCity}
          className="w-full"
        >
          <Search className="w-4 h-4 mr-2" />
          Tampilkan Jadwal
        </Button>
      </div>
    </Card>
  );
}
