import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.orderId || !body.grossAmount) return NextResponse.json({ error: 'orderId dan grossAmount wajib diisi.' }, { status: 400 });
  if (!process.env.MIDTRANS_SERVER_KEY) return NextResponse.json({ error: 'MIDTRANS_SERVER_KEY belum diisi. Tambahkan key Sandbox di .env.local.', demo: true }, { status: 503 });
  const auth = Buffer.from(`${process.env.MIDTRANS_SERVER_KEY}:`).toString('base64');
  const response = await fetch('https://app.sandbox.midtrans.com/snap/v1/transactions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` }, body: JSON.stringify({ transaction_details: { order_id: body.orderId, gross_amount: body.grossAmount }, item_details: body.items ?? [], customer_details: body.customerDetails ?? {} }) });
  return NextResponse.json(await response.json(), { status: response.status });
}
