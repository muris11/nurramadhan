const https = require('https');
const fs = require('fs');

console.log('Fetching Surah data...');

https.get('https://equran.id/api/v2/surat', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      if (!json.data) throw new Error('No data found');
      
      const surahs = json.data;
      const output = surahs.map(s => ({
        nomor: s.nomor,
        nama: s.nama,
        namaLatin: s.namaLatin,
        arti: s.arti,
        jumlahAyat: s.jumlahAyat,
        tempatTurun: s.tempatTurun
      }));
      
      const fileContent = `export interface Surah fastMeta {
  nomor: number;
  nama: string;
  namaLatin: string;
  arti: string;
  jumlahAyat: number;
  tempatTurun: string;
}

export const SURAH_DETAILS: SurahFastMeta[] = ${JSON.stringify(output, null, 2)};`;

      fs.writeFileSync('c:\\Users\\rifqy\\Documents\\KULIAH\\BELAJAR\\NEXT JS\\ramadhan2026\\data\\surah-details.ts', fileContent);
      console.log('Successfully wrote data/surah-details.ts');
    } catch (e) {
      console.error('Error parsing JSON:', e.message);
      console.log('Raw data:', data.substring(0, 100));
    }
  });
}).on('error', (e) => {
  console.error('Error fetching:', e.message);
});
