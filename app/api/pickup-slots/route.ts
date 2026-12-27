import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return NextResponse.json({ data: [] });
  const { searchParams } = new URL(request.url);
  const supabase = await createSupabaseServerClient();
  let query = supabase.from('pickup_slots').select('id,method,pickup_date,start_time,end_time,capacity,booked_count,status,notes,pickup_locations(id,name,address,district,city)').eq('status', 'Terjadwal').gte('pickup_date', new Date().toISOString().slice(0, 10)).order('pickup_date').order('start_time');
  const method = searchParams.get('method');
  if (method) query = query.eq('method', method);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data: data ?? [] });
}
