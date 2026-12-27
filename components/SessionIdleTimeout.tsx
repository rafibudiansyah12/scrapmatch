'use client';
import { useEffect } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

const IDLE_LIMIT = 30 * 60 * 1000;
const ACTIVITY_KEY = 'scrapmatch:lastActivity';

export function SessionIdleTimeout() {
  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let lastWrite = 0;
    const markActivity = () => { const now = Date.now(); if (now - lastWrite < 1000) return; lastWrite = now; localStorage.setItem(ACTIVITY_KEY, String(now)); };
    if (!localStorage.getItem(ACTIVITY_KEY)) markActivity();
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, markActivity, { passive: true }));
    const checkIdle = async () => { const { data } = await supabase.auth.getSession(); if (!data.session) return; const last = Number(localStorage.getItem(ACTIVITY_KEY) ?? Date.now()); if (Date.now() - last >= IDLE_LIMIT) { await supabase.auth.signOut(); localStorage.removeItem(ACTIVITY_KEY); window.location.assign('/login?reason=timeout'); } };
    const timer = window.setInterval(() => { void checkIdle(); }, 5000);
    const syncActivity = (_event: StorageEvent) => undefined;
    window.addEventListener('storage', syncActivity);
    return () => { events.forEach(name => window.removeEventListener(name, markActivity)); window.clearInterval(timer); window.removeEventListener('storage', syncActivity); };
  }, []);
  return null;
}
