import Link from 'next/link';
import { CalendarDays, MapPin } from 'lucide-react';
import { getScheduleCalendar } from '@/lib/reports';
import { requireRole } from '@/lib/auth';

export default async function ScheduleCalendar() {
  await requireRole(['admin']);
  const schedules = await getScheduleCalendar();
  return <main className="container section calendar-page"><div className="section-head"><div><div className="eyebrow">Operasional tim</div><h1>Kalender Pendataan Pemasok</h1><p className="sub" style={{ margin: 0 }}>Jadwal kunjungan dan pembaruan stok berdasarkan data jadwal pemasok.</p></div><Link href="/dashboard/admin" className="btn">Kembali ke Admin</Link></div><div className="calendar-grid">{schedules.map((item: any) => <article className="panel schedule-card" key={item.id}><div className="schedule-date"><CalendarDays size={20}/><b>{new Date(`${item.scheduled_for}T00:00:00`).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</b></div><span className="status">{item.status}</span><h3>{item.suppliers?.business_name ?? 'Pemasok'}</h3><p className="section-note"><MapPin size={14}/> Kecamatan {item.suppliers?.district ?? '-'} · {item.frequency ?? 'Satu kali'}</p>{item.notes && <p>{item.notes}</p>}</article>)}</div>{!schedules.length && <div className="notice">Belum ada jadwal pendataan.</div>}</main>;
}
