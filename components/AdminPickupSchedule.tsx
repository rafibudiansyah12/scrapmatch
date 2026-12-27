'use client';
import { useEffect, useState } from 'react';

type Supplier = { id: string; business_name: string; district?: string };
type Slot = { id: string; method: string; pickup_date: string; start_time: string; end_time: string; status: string; pickup_locations?: { name: string; address: string; district?: string } };

export function AdminPickupSchedule({ suppliers }: { suppliers: Supplier[] }) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [message, setMessage] = useState('');
  async function load() { const response = await fetch('/api/admin/pickup-slots'); if (response.ok) setSlots((await response.json()).data ?? []); }
  useEffect(() => { void load(); }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = await fetch('/api/admin/pickup-slots', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const result = await response.json();
    setMessage(response.ok ? 'Slot berhasil disimpan.' : result.error ?? 'Slot gagal disimpan.');
    if (response.ok) { form.reset(); void load(); }
  }
  async function update(id: string, status: string) { const response = await fetch('/api/admin/pickup-slots', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, values: { status } }) }); if (response.ok) void load(); }
  async function remove(id: string) { const response = await fetch('/api/admin/pickup-slots', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) }); if (response.ok) void load(); }
  return <section className="admin-pickup-schedule"><div className="section-head"><div><div className="eyebrow">Jadwal pengambilan</div><h2>Atur slot operasional</h2></div>{message && <span className="status">{message}</span>}</div><div className="admin-form-grid"><form className="panel" onSubmit={submit}><h3>Buat slot baru</h3><label className="field">Metode<select name="method"><option value="drop_jumat">Titik Drop Terjadwal</option><option value="self_pickup">COD / Ambil Sendiri</option><option value="kurir_mikro">Kurir Mikro</option></select></label><label className="field">Pemasok (opsional)<select name="supplierId"><option value="">Umum</option>{suppliers.map(s => <option value={s.id} key={s.id}>{s.business_name}{s.district ? ` Â· ${s.district}` : ''}</option>)}</select></label><label className="field">Nama titik ambil<input name="locationName" defaultValue="Rumah Kreatif Depok" required/></label><label className="field">Alamat titik ambil<input name="locationAddress" required/></label><label className="field">Kecamatan<input name="locationDistrict" defaultValue="Depok"/></label><label className="field">Tanggal<input name="pickupDate" type="date" required/></label><div className="admin-inline"><label className="field">Mulai<input name="startTime" type="time" required/></label><label className="field">Selesai<input name="endTime" type="time" required/></label></div><label className="field">Kapasitas pesanan<input name="capacity" type="number" min="1" placeholder="Opsional"/></label><label className="field">Catatan<textarea name="notes" placeholder="Informasi untuk pembeli"/></label><button className="btn primary">Simpan slot</button></form><div className="panel"><h3>Slot yang sudah dibuat</h3>{slots.length ? <table className="table"><tbody>{slots.map(slot => <tr key={slot.id}><td><b>{slot.pickup_date}</b><br/><small>{slot.start_time.slice(0, 5)}â€“{slot.end_time.slice(0, 5)} Â· {slot.pickup_locations?.name ?? 'Tanpa titik'}</small></td><td><span className="status">{slot.status}</span><div className="slot-actions"><button className="btn" onClick={() => update(slot.id, slot.status === 'Terjadwal' ? 'Ditunda' : 'Terjadwal')}>{slot.status === 'Terjadwal' ? 'Tunda' : 'Aktifkan'}</button><button className="btn" onClick={() => remove(slot.id)}>Hapus</button></div></td></tr>)}</tbody></table> : <p className="section-note">Belum ada slot. Buat slot pertama untuk ditampilkan di checkout.</p>}</div></div></section>;
}


