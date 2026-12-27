'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BuyerMenu } from '@/components/BuyerMenu';

const links = [
  ['Home', '/'],
  ['Katalog Bahan', '/bahan'],
  ['Request Bahan', '/papan-dicari'],
  ['Ambil & Drop', '/drop-jumat'],
  ['Inspirasi Karya', '/resep'],
  ['Tentang Kami', '/bantuan'],
] as const;

function active(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicNavigation({ buyerName }: { buyerName?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle('public-menu-open', open);
    return () => document.body.classList.remove('public-menu-open');
  }, [open]);

  const navLink = (label: string, href: string, mobile = false) => {
    const selected = active(pathname, href);
    return <Link key={href} href={href} aria-current={selected ? 'page' : undefined} onClick={() => setOpen(false)} className={`${mobile ? 'public-mobile-link' : 'public-desktop-link'} ${selected ? 'public-nav-active' : 'public-nav-idle'}`}>{label}</Link>;
  };

  return <>
    <div className="landing-nav"><Link href="/" className="landing-brand"><span className="landing-brand-mark">♻</span><span><b>SCRAPMATCH</b><small>PLATFORM BAHAN SISA</small></span></Link>
      <nav className="landing-navlinks" aria-label="Navigasi utama">{links.map(([label, href]) => navLink(label, href))}</nav>
      {buyerName ? <div className="public-desktop-actions"><BuyerMenu name={buyerName}/></div> : <div className="guest-actions public-desktop-actions"><Link href="/masuk" className="pill">Masuk / Daftar</Link><Link href="/masuk?role=pemasok" className="pill primary">Daftar Pemasok <span>→</span></Link></div>}
      <button type="button" className="public-menu-trigger" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={21}/></button>
    </div>
    {open && <div className="public-drawer-root"><button className="public-drawer-backdrop" aria-label="Tutup menu" onClick={() => setOpen(false)}/><aside className="public-drawer" aria-label="Menu navigasi mobile"><div className="public-drawer-header"><Link href="/" className="landing-brand" onClick={() => setOpen(false)}><span className="landing-brand-mark">♻</span><span><b>SCRAPMATCH</b><small>PLATFORM BAHAN SISA</small></span></Link><button type="button" className="public-drawer-close" aria-label="Tutup menu" onClick={() => setOpen(false)}><X size={20}/></button></div><nav className="public-drawer-links">{links.map(([label, href]) => navLink(label, href, true))}</nav><div className="public-drawer-footer"><Link href="/masuk" onClick={() => setOpen(false)} className="public-drawer-login">Masuk / Daftar</Link><Link href="/masuk?role=pemasok" onClick={() => setOpen(false)} className="public-drawer-supplier">Daftar Pemasok →</Link></div></aside></div>}
  </>;
}
