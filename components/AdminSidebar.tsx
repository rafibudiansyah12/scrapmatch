'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileCheck2, FileText, LayoutDashboard, ShieldCheck, WalletCards, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const items = [
  ['/dashboard/admin', 'Admin Panel', LayoutDashboard],
  ['/dashboard/admin/akun', 'Manajemen Akun', Users],
  ['/dashboard/admin/moderasi-produk', 'Moderasi Produk', FileCheck2],
  ['/dashboard/admin/laporan', 'Laporan & Dampak', FileText],
  ['/dashboard/admin/pencairan', 'Pencairan Dana', WalletCards],
] as const;

export function AdminSidebar() {
  const pathname = usePathname(); const [open, setOpen] = useState(false); const [badges, setBadges] = useState<Record<string, number>>({});
  useEffect(() => { fetch('/api/admin/badges').then(response => response.ok ? response.json() : null).then(result => result && setBadges(result)).catch(() => undefined); }, []);
  useEffect(() => { const handler = () => setOpen(value => !value); window.addEventListener('toggle-admin-sidebar', handler); return () => window.removeEventListener('toggle-admin-sidebar', handler); }, []);
  return <aside className={`admin-sidebar ${open ? 'open' : ''}`}><div className="admin-sidebar-title"><ShieldCheck size={18}/> Panel Admin</div><nav>{items.map(([href, label, Icon]) => { const active = pathname === href || (href !== '/dashboard/admin' && pathname.startsWith(`${href}/`)); const badge = href === '/dashboard/admin/akun' ? badges.accounts : href === '/dashboard/admin/moderasi-produk' ? badges.products : href === '/dashboard/admin/pencairan' ? badges.payouts : 0; return <Link className={active ? 'active' : ''} href={href} key={href} onClick={() => setOpen(false)}><Icon size={16}/><span>{label}</span>{badge > 0 && <b className="sidebar-badge">{badge}</b>}</Link>; })}</nav></aside>;
}
