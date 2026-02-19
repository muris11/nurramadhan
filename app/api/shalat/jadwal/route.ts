export async function POST(request: Request) {
  try {
    const { cityId } = await request.json();
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1; // JS month is 0-indexed
    const day = new Date().getDate(); // get current day to support filtering if needed, but endpoint returns whole month usually or specific day?
    
    // api.myquran.com/v2/sholat/jadwal/{cityId}/{year}/{month}/{date} gets specifics
    // User needs full month ideally? No, current usage seems to just display "Next Prayer" or today's schedule.
    // Let's check types/shalat.ts usage. LocationSelector usage: setScheduleData(data).
    // TodaySchedule.tsx usage: finds today's schedule.
    // If we use specific date endpoint, we get one day.
    
    // Let's use the monthly endpoint if possible, or just fetch today's date if we only need today?
    // But typical usage in prayer apps is "Monthly Schedule".
    // `api.myquran.com` monthly: /v2/sholat/jadwal/{id}/{year}/{month}
    
    const res = await fetch(`https://api.myquran.com/v2/sholat/jadwal/${cityId}/${year}/${month}`);
    const data = await res.json();

    if (!data.status) {
         return Response.json({ code: 404, message: 'Not Found' }, { status: 404 });
    }

    // Transform data to match our internal `ShalatData` interface if needed.
    // MyQuran returns: { status: true, data: { id, lokasi, daerah, koordinat: { lat, lon, ... }, jadwal: [ { tanggal: "...", ... } ] } }
    // Our `ShalatData` matches this structure almost exactly (see types/shalat.ts)
    // types/shalat.ts: { id: number, lokasi: string, daerah: string, koordinat: ..., jadwal: ShalatSchedule[] }
    // MyQuran `id` is string in JSON, but our type says number. we might need to cast or ignore.
    
    return Response.json({ data: data.data });
  } catch (error) {
    // console.log(error);
    return Response.json({ code: 500, message: 'Internal Server Error', error }, { status: 500 });
  }
}
