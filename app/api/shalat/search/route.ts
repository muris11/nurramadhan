export async function POST(request: Request) {
  try {
    const { keyword } = await request.json();
    // Proxy to api.myquran.com
    const res = await fetch(`https://api.myquran.com/v2/sholat/kota/cari/${encodeURIComponent(keyword)}`);
    const data = await res.json();
    
    // api.myquran.com returns { status: true, data: [...] } or { status: false, message: ... }
    if (!data.status) {
        return Response.json({ data: [] });
    }
    
    return Response.json({ data: data.data });
  } catch (error) {
    return Response.json({ code: 500, message: 'Internal Server Error', error }, { status: 500 });
  }
}
