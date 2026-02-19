export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch('https://equran.id/api/v2/imsakiyah/kabkota', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ code: 500, message: 'Internal Server Error', error }, { status: 500 });
  }
}
