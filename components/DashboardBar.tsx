'use client';
import Link from 'next/link';
import { LogOut, Menu, Recycle, Settings } from 'lucide-react';
import { useState } from 'react';

export function DashboardBar({ role, name }: { role: string; name: string }) {
  const [open, setOpen] = useState(false);
  async function logout() { await fetch('/api/auth/logout', { method: 'POST' }); window.location.assign('/'); }
  const initial = name.trim().charAt(0).toUpperCase() || 'A';
  return <header className="dashboard-bar"><button className="dashboard-hamburger" onClick={() => window.dispatchEvent(new Event('toggle-admin-sidebar'))} aria-label="Buka menu"><Menu size={20}/></button><Link href="/" className="dashboard-brand"><span className="brand-mark"><Recycle size={17}/></span> SCRAPMATCH</Link><div className="dashboard-context"><span>Dashboard</span><span className="role-chip">{role}</span></div><div className="dashboard-profile"><button className="dashboard-profile-trigger" onClick={() => setOpen(value => !value)}><span className="dashboard-avatar">{initial}</span><span className="dashboard-profile-copy"><b>{name}</b><small>{role === 'admin' ? 'Admin' : role}</small></span></button>{open && <div className="dashboard-profile-menu"><Link href="/lengkapi-profil"><Settings size={14}/> Pengaturan Profil</Link><button onClick={logout}><LogOut size={14}/> Keluar</button></div>}</div></header>;
}
