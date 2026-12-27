'use client';
import { useEffect } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

const IDLE_LIMIT = 300_000;
const ACTIVITY_KEY = 'scrapmatch:lastActivity';

export function SessionIdleTimeout() {
  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    const markActivity = () => { const now = String(Date.now()); if (localStorage.getItem(ACTIVITY_KEY) !== now) localStorage.setItem(ACTIVITY_KEY, now); };
    if (!localStorage.getItem(ACTIVITY_KEY)) markActivity();
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, markActivity, { passive: true }));
    const checkIdle = async () => { const { data } = await supabase.auth.getSession(); if (!data.session) return; const last = Number(localStorage.getItem(ACTIVITY_KEY) ?? Date.now()); if (Date.now() - last >= IDLE_LIMIT) { await supabase.auth.signOut(); window.location.assign('/masuk?error=Sesi%20berakhir%20karena%20tidak%20ada%20aktivitas%20selama%205%20menit.'); } };
    const timer = window.setInterval(() => { void checkIdle(); }, 5000);
    const syncActivity = (event: StorageEvent) => { if (event.key === ACTIVITY_KEY && event.newValue) return; };
    window.addEventListener('storage', syncActivity);
    return () => { events.forEach(name => window.removeEventListener(name, markActivity)); window.clearInterval(timer); window.removeEventListener('storage', syncActivity); };
  }, []);
  return null;
}
