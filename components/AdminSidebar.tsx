'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, CalendarDays, ClipboardList, FileText, LayoutDashboard, Package, Scale, ShieldCheck, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const items = [
  ['/dashboard/admin', 'Admin Panel', LayoutDashboard],
  ['/dashboard/admin/akun', 'Manajemen Akun', Users],
  ['/dashboard/admin/pendataan', 'Pendataan Material', Package],
  ['/dashboard/admin/jadwal-pengambilan', 'Jadwal Pengambilan', CalendarDays],
  ['/dashboard/admin/kalender', 'Kalender Pendataan', ClipboardList],
  ['/dashboard/admin/komisi', 'Laporan Komisi', FileText],
  ['/dashboard/admin/statistik', 'Statistik Pemanfaatan', BarChart3],
  ['/dashboard/admin/dampak', 'Laporan Dampak', Scale],
] as const;

export function AdminSidebar() {
  const pathname = usePathname(); const [open, setOpen] = useState(false);
  useEffect(() => { const handler = () => setOpen(value => !value); window.addEventListener('toggle-admin-sidebar', handler); return () => window.removeEventListener('toggle-admin-sidebar', handler); }, []);
  return <aside className={`admin-sidebar ${open ? 'open' : ''}`}><div className="admin-sidebar-title"><ShieldCheck size={18}/> Admin SCRAPMATCH</div><nav>{items.map(([href, label, Icon]) => { const active = pathname === href || (href !== '/dashboard/admin' && pathname.startsWith(`${href}/`)); return <Link className={active ? 'active' : ''} href={href} key={href} onClick={() => setOpen(false)}><Icon size={16}/>{label}</Link>; })}</nav></aside>;
}
