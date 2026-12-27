'use client';
import { useEffect, useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';

type PickupSlot = { id: string; pickup_date: string; start_time: string; end_time: string; notes?: string; pickup_locations?: { name: string; address: string; district?: string; city?: string } };

export function PickupScheduleForm() {
  const [method, setMethod] = useState('drop_jumat');
  const [slots, setSlots] = useState<PickupSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  useEffect(() => {
    if (method !== 'drop_jumat') { setSlots([]); return; }
    setLoading(true);
    fetch('/api/pickup-slots?method=drop_jumat').then(response => response.json()).then(result => setSlots(result.data ?? [])).catch(() => setSlots([])).finally(() => setLoading(false));
  }, [method]);
  return <div className="pickup-schedule-form"><label className="field">Metode pengambilan<select name="pickupMethod" value={method} onChange={event => setMethod(event.target.value)}><option value="drop_jumat">Drop Jumat</option><option value="self_pickup">COD / Ambil Sendiri</option><option value="kurir_mikro">Kurir Mikro</option></select></label>{method === 'drop_jumat' ? <label className="field">Slot Drop Jumat<select name="pickupSlotId" required>{loading && <option>Memuat slot...</option>}{!loading && !slots.length && <option value="">Belum ada slot yang dibuat Admin</option>}{slots.map(slot => <option value={slot.id} key={slot.id}>{new Date(`${slot.pickup_date}T00:00:00`).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · {slot.start_time.slice(0, 5)}–{slot.end_time.slice(0, 5)} · {slot.pickup_locations?.name ?? 'Titik ambil'}{slot.pickup_locations?.district ? `, ${slot.pickup_locations.district}` : ''}</option>)}</select></label> : <><label className="field">Tanggal pengambilan/pengiriman<input type="date" name="pickupDate" min={today} required/></label><div className="admin-inline"><label className="field">Mulai jam<input type="time" name="pickupStartTime" required/></label><label className="field">Selesai jam<input type="time" name="pickupEndTime" required/></label></div><p className="section-note">{method === 'self_pickup' ? 'Tanggal dan jam mengikuti jam operasional pemasok.' : 'Tanggal dan jam menjadi estimasi penjemputan/pengiriman Kurir Mikro.'}</p></>}<div className="notice"><CalendarDays size={15}/> Untuk Drop Jumat, pilihan hanya berasal dari slot yang dibuat Admin. COD dan Kurir Mikro dapat diatur bebas oleh pembeli.</div></div>;
}
