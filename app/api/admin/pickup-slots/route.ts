import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function adminClient() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.rpc('is_admin');
  return data ? supabase : null;
}

export async function GET() {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { data, error } = await supabase.from('pickup_slots').select('id,method,pickup_date,start_time,end_time,capacity,booked_count,status,notes,pickup_locations(id,name,address,district,city)').order('pickup_date').order('start_time');
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  if (!body.method || !body.pickupDate || !body.startTime || !body.endTime) return NextResponse.json({ error: 'Metode, tanggal, jam mulai, dan jam selesai wajib diisi.' }, { status: 400 });
  const { data: auth } = await supabase.auth.getUser();
  let locationId = body.locationId || null;
  if (!locationId && body.locationName && body.locationAddress) {
    const { data: location, error: locationError } = await supabase.from('pickup_locations').insert({ name: body.locationName, address: body.locationAddress, district: body.locationDistrict, city: body.locationCity || 'Depok', notes: body.locationNotes, created_by: auth.user?.id }).select('id').single();
    if (locationError) return NextResponse.json({ error: locationError.message }, { status: 400 });
    locationId = location.id;
  }
  const { data, error } = await supabase.from('pickup_slots').insert({ location_id: locationId, supplier_id: body.supplierId || null, method: body.method, pickup_date: body.pickupDate, start_time: body.startTime, end_time: body.endTime, capacity: body.capacity ? Number(body.capacity) : null, status: body.status || 'Terjadwal', notes: body.notes, created_by: auth.user?.id }).select('id').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  const { data, error } = await supabase.from('pickup_slots').update(body.values ?? {}).eq('id', body.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function DELETE(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { id } = await request.json();
  const { error } = await supabase.from('pickup_slots').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
