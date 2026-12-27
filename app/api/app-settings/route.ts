import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET() { const supabase = await createSupabaseServerClient(); const { data: auth } = await supabase.auth.getUser(); if (!auth.user) return NextResponse.json({ error: 'Login diperlukan.' }, { status: 401 }); const { data, error } = await supabase.from('app_settings').select('key,value'); if (error) return NextResponse.json({ error: error.message }, { status: 400 }); return NextResponse.json(Object.fromEntries((data ?? []).map(item => [item.key, Number(item.value)]))); }
