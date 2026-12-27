'use client';
import Link from 'next/link';
import { ShoppingCart, UserCircle, LogOut } from 'lucide-react';
import { useState } from 'react';

export function BuyerMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  async function logout() { await fetch('/api/auth/logout', { method: 'POST' }); window.location.assign('/'); }
  const initial = name.trim().charAt(0).toUpperCase() || 'P';
  return <div className="buyer-nav-actions"><Link href="/keranjang" className="cart-link" aria-label="Keranjang"><ShoppingCart size={19}/></Link><div className="profile-menu"><button className="profile-trigger" onClick={() => setOpen(value => !value)}><span className="profile-avatar">{initial}</span><span className="profile-name">{name}</span></button>{open && <div className="profile-dropdown"><Link href="/dashboard/pembeli">Pesanan Saya</Link><Link href="/papan-dicari">Papan Dicari Saya</Link><Link href="/bantuan">Komplain / Bantuan</Link><Link href="/lengkapi-profil">Pengaturan Profil</Link><button onClick={logout}><LogOut size={14}/> Keluar</button></div>}</div></div>;
}
