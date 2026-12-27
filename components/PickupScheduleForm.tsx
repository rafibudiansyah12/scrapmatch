'use client';
import { useEffect, useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';

type PickupSlot = { id: string; pickup_date: string; start_time: string; end_time: string; notes?: string; pickup_locations?: { name: string; address: string; district?: string; city?: string } };

export function PickupScheduleForm() {
  const [method, setMethod] = useState('drop_point');
  const [slots, setSlots] = useState<PickupSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  useEffect(() => {
    if (method !== 'drop_point') { setSlots([]); return; }
    setLoading(true);
    fetch('/api/pickup-slots?method=drop_jumat').then(response => response.json()).then(result => setSlots(result.data?.length ? result.data : [{ id: 'demo-drop-1', pickup_date: '2026-12-29', start_time: '10:00', end_time: '16:00', pickup_locations: { name: 'Titik Kumpul Margonda Depok', address: '' } }, { id: 'demo-drop-2', pickup_date: '2026-12-31', start_time: '10:00', end_time: '16:00', pickup_locations: { name: 'Titik Kumpul Cimanggis Depok', address: '' } }, { id: 'demo-drop-3', pickup_date: '2027-01-02', start_time: '09:00', end_time: '15:00', pickup_locations: { name: 'Titik Kumpul Sentul / Bogor', address: '' } }])).catch(() => setSlots([])).finally(() => setLoading(false));
  }, [method]);
  return <div className="pickup-schedule-form"><label className="field">Metode pengambilan<select name="pickupMethod" value={method} onChange={event => setMethod(event.target.value)}><option value="drop_point">Titik Drop Terjadwal (Multi-Hari)</option><option value="self_pickup">Ambil Sendiri / COD</option><option value="kurir_mikro">Kurir Mikro & Kargo</option></select></label>{method === 'drop_point' ? <label className="field">Pilih Jadwal & Titik Drop<select name="pickupSlotId" required>{loading && <option>Memuat slot...</option>}{slots.map(slot => <option value={slot.id} key={slot.id}>{new Date(`${slot.pickup_date}T00:00:00`).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })} · {slot.start_time.slice(0, 5)}–{slot.end_time.slice(0, 5)} · {slot.pickup_locations?.name ?? 'Titik ambil'}</option>)}</select></label> : <><label className="field">Tanggal pengambilan/pengiriman<input type="date" name="pickupDate" min={today} required/></label><div className="admin-inline"><label className="field">Mulai jam<input type="time" name="pickupStartTime" required/></label><label className="field">Selesai jam<input type="time" name="pickupEndTime" required/></label></div><p className="section-note">{method === 'self_pickup' ? 'Tanggal dan jam mengikuti jam operasional pemasok.' : 'Tanggal dan jam menjadi estimasi penjemputan/pengiriman Kurir Mikro & Kargo.'}</p></>}<div className="notice"><CalendarDays size={15}/> Untuk Titik Drop Terjadwal, pilih jadwal & lokasi mingguan yang tersedia. COD dan Kurir Mikro/Kargo dapat diatur fleksibel sesuai jam operasional mitra.</div></div>;
}
