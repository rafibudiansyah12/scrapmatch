'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, Search, X } from 'lucide-react';
import { BuyerMenu } from '@/components/BuyerMenu';

const links = [['Home','/'],['Katalog Bahan','/bahan'],['Request Bahan','/papan-dicari'],['Ambil & Drop','/drop-jumat'],['Inspirasi Karya','/resep'],['Tentang Kami','/bantuan']] as const;
const isActive=(path:string,href:string)=>href==='/'?path==='/':path===href||path.startsWith(`${href}/`);

export function PublicNavigation({buyerName}:{buyerName?:string}) {
  const pathname=usePathname();
  const [open,setOpen]=useState(false),[searchOpen,setSearchOpen]=useState(false),[mounted,setMounted]=useState(false),[query,setQuery]=useState('');
  useEffect(()=>setMounted(true),[]);
  useEffect(()=>{setOpen(false);setSearchOpen(false)},[pathname]);
  useEffect(()=>{document.body.style.overflow=open?'hidden':'';return()=>{document.body.style.overflow=''}},[open]);
  const nav=(mobile=false)=><>{links.map(([label,href])=>{const on=isActive(pathname,href);return <Link key={href} href={href} aria-current={on?'page':undefined} onClick={()=>setOpen(false)} className={`${mobile?'public-mobile-link':'public-desktop-link'} ${on?'public-nav-active':'public-nav-idle'}`}>{label}</Link>})}</>;
  const searchPanel=mounted&&searchOpen?createPortal(<div className="public-search-panel"><form action="/bahan" className="public-search-form"><input autoFocus name="q" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari kayu, kain perca, akrilik..."/><button type="submit">Cari</button><button type="button" className="public-search-close" aria-label="Tutup pencarian" onClick={()=>setSearchOpen(false)}><X size={18}/></button></form></div>,document.body):null;
  const drawer=mounted&&open?createPortal(<div className="public-drawer-root"><button className="public-drawer-backdrop" aria-label="Tutup menu" onClick={()=>setOpen(false)}/><aside className="public-drawer"><div className="public-drawer-header"><Link href="/" className="landing-brand" onClick={()=>setOpen(false)}><span className="landing-brand-mark">♻</span><b>SCRAPMATCH</b></Link><button className="public-drawer-close" aria-label="Tutup menu" onClick={()=>setOpen(false)}><X size={20}/></button></div><nav className="public-drawer-links">{nav(true)}</nav><div className="public-drawer-footer"><Link href="/masuk" onClick={()=>setOpen(false)} className="public-drawer-login">Masuk / Daftar</Link><Link href="/masuk?role=pemasok" onClick={()=>setOpen(false)} className="public-drawer-supplier">Daftar Pemasok →</Link></div></aside></div>,document.body):null;
  return <><div className="landing-nav"><Link href="/" className="landing-brand"><span className="landing-brand-mark">♻</span><span><b>SCRAPMATCH</b><small>PLATFORM BAHAN SISA</small></span></Link><nav className="landing-navlinks">{nav()}</nav>{buyerName?<div className="public-desktop-actions"><BuyerMenu name={buyerName}/></div>:<div className="guest-actions public-desktop-actions"><Link href="/masuk" className="pill">Masuk / Daftar</Link><Link href="/masuk?role=pemasok" className="pill primary">Daftar Pemasok →</Link></div>}<div className="public-mobile-actions"><button className="public-icon-button" aria-label="Cari bahan" onClick={()=>setSearchOpen(v=>!v)}><Search size={19}/></button><button className="public-icon-button" aria-label="Buka menu" aria-expanded={open} onClick={()=>setOpen(true)}><Menu size={20}/></button></div></div>{searchPanel}{drawer}</>;
}
