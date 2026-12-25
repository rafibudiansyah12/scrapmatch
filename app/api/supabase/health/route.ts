import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.json({ connected: false, error: 'Supabase env belum diisi.', required: ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_ANON_KEY'] }, { status: 503 });
  }
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from('categories').select('id,name,slug').limit(10);
    if (error) return NextResponse.json({ connected: false, error: error.message, hint: 'Pastikan supabase/schema.sql sudah dijalankan.' }, { status: 502 });
    return NextResponse.json({ connected: true, categories: data?.length ?? 0, data });
  } catch (error) {
    return NextResponse.json({ connected: false, error: error instanceof Error ? error.message : 'Supabase connection failed.' }, { status: 500 });
  }
}
