let items = [{ id: '1', name: 'Sample Item', createdAt: new Date().toISOString() }];
export async function GET() { return Response.json(items); }
export async function POST(request: Request) {
  const body = await request.json();
  const id = Math.random().toString(36).slice(2);
  const item = { id, name: String(body?.name || 'Untitled'), createdAt: new Date().toISOString() };
  items.push(item);
  return Response.json(item, { status: 201 });
}