'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileCheck2, FileText, LayoutDashboard, Settings, ShieldCheck, WalletCards, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const items = [
  ['/dashboard/admin', 'Admin Panel', '', LayoutDashboard],
  ['/dashboard/admin/akun', 'Manajemen Akun', 'Pemasok, Pembeli, Banding', Users],
  ['/dashboard/admin/moderasi-produk', 'Moderasi Produk', 'ACC / Tolak Produk Baru', FileCheck2],
  ['/dashboard/admin/pencairan', 'Pencairan Dana', 'Escrow siap cair ke UMKM', WalletCards],
  ['/dashboard/admin/laporan', 'Laporan & Dampak', 'Komisi, Daur Ulang, CSV', FileText],
  ['/dashboard/admin/pengaturan', 'Pengaturan Platform', 'Komisi & biaya layanan', Settings],
] as const;

export function AdminSidebar() {
  const pathname = usePathname(); const [open, setOpen] = useState(false); const [badges, setBadges] = useState<Record<string, number>>({});
  useEffect(() => { fetch('/api/admin/badges').then(response => response.ok ? response.json() : {}).then(setBadges).catch(() => undefined); }, []);
  useEffect(() => { const handler = () => setOpen(value => !value); window.addEventListener('toggle-admin-sidebar', handler); return () => window.removeEventListener('toggle-admin-sidebar', handler); }, []);
  return <aside className={`admin-sidebar ${open ? 'open' : ''}`}><div className="admin-sidebar-head"><b>SCRAPMATCH TIM ADMIN</b><small>Operasional Jabodetabek</small></div><nav>{items.map(([href, label, description, Icon]) => { const active = pathname === href || (href !== '/dashboard/admin' && pathname.startsWith(`${href}/`)); const badge = href === '/dashboard/admin/akun' ? badges.accounts : href === '/dashboard/admin/moderasi-produk' ? badges.products : href === '/dashboard/admin/pencairan' ? badges.payouts : 0; return <Link className={active ? 'active' : ''} href={href} key={href} onClick={() => setOpen(false)}><Icon size={17}/><span><b>{label}</b>{description && <small>{description}</small>}</span>{badge > 0 && <strong className={`sidebar-badge ${href.includes('moderasi') ? 'warning' : ''}`}>{badge}{href === '/dashboard/admin/akun' ? ' Verifikasi' : ''}</strong>}</Link>; })}</nav><div className="admin-sidebar-bottom"><small className="admin-sidebar-footer">SCRAPMATCH • Platform Bahan Sisa Industri<br/>© 2026 • Operasional Jabodetabek</small></div></aside>;
}
