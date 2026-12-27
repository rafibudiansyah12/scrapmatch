'use client';
import Link from 'next/link';
import { LogOut, Recycle } from 'lucide-react';

export function DashboardBar({ role }: { role: string }) {
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.assign('/');
  }
  return <header className="dashboard-bar"><Link href="/" className="dashboard-brand"><span className="brand-mark"><Recycle size={17}/></span> SCRAPMATCH</Link><div className="dashboard-context"><span>Dashboard</span><span className="role-chip">{role}</span>{role === 'admin' && <Link href="/dashboard/admin/accounts" className="dashboard-admin-link">Manajemen Akun</Link>}</div><button className="dashboard-logout" onClick={logout}><LogOut size={15}/> Keluar</button></header>;
}
