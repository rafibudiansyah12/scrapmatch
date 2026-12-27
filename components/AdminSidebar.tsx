'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileCheck2, FileText, LayoutDashboard, Recycle, Settings, ShieldCheck, WalletCards, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const items = [
  ['/dashboard/admin', 'Admin Panel', LayoutDashboard],
  ['/dashboard/admin/akun', 'Manajemen Akun', Users],
  ['/dashboard/admin/moderasi-produk', 'Moderasi Produk', FileCheck2],
  ['/dashboard/admin/pencairan', 'Pencairan Dana', WalletCards],
  ['/dashboard/admin/laporan', 'Laporan & Dampak', FileText],
  ['/dashboard/admin/pengaturan', 'Pengaturan Platform', Settings],
] as const;

export function AdminSidebar() {
  const pathname = usePathname(); const [open, setOpen] = useState(false); const [badges, setBadges] = useState<Record<string, number>>({});
  useEffect(() => { fetch('/api/admin/badges').then(response => response.ok ? response.json() : {}).then(setBadges).catch(() => undefined); }, []);
  useEffect(() => { const handler = () => setOpen(value => !value); window.addEventListener('toggle-admin-sidebar', handler); return () => window.removeEventListener('toggle-admin-sidebar', handler); }, []);
 return <><button className={`admin-sidebar-backdrop ${open ? 'visible' : ''}`} onClick={() => setOpen(false)} aria-label="Tutup menu"/><aside className={`admin-sidebar ${open ? 'open' : ''}`}><div className="admin-drawer-brand"><div className="admin-drawer-brand-copy"><span className="admin-brand-mark"><Recycle size={19}/></span><span><b>SCRAPMATCH</b><small>ADMIN PLATFORM</small></span></div><button className="admin-sidebar-close" onClick={() => setOpen(false)} aria-label="Tutup menu"><X size={19}/></button></div><nav>{items.map(([href, label, Icon]) => { const active = pathname === href || (href !== '/dashboard/admin' && pathname.startsWith(`${href}/`)); const badge = href === '/dashboard/admin/akun' ? badges.accounts : href === '/dashboard/admin/moderasi-produk' ? badges.products : href === '/dashboard/admin/pencairan' ? badges.payouts : 0; return <Link className={active ? 'active' : ''} href={href} key={href} onClick={() => setOpen(false)}><Icon size={17}/><span><b>{label}</b></span>{badge > 0 && <strong className={`sidebar-badge ${href.includes('moderasi') ? 'warning' : ''}`}>{badge}{href === '/dashboard/admin/akun' ? ' Verifikasi' : ''}</strong>}</Link>; })}</nav><div className="admin-sidebar-bottom"><small className="admin-sidebar-footer">SCRAPMATCH • Platform Bahan Sisa Industri<br/>© 2026 SCRAPMATCH</small></div></aside></>;
}
