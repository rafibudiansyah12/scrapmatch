import { Header } from '@/components/Header';
import { ArrowRight } from 'lucide-react';

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><Header />{children}<footer className="footer"><div className="container footer-grid"><div className="footer-brand"><div className="brand"><span className="brand-mark">♻</span> SCRAPMATCH</div><p>Bukan toko limbah. Tempat sisa produksi menemukan karyanya.</p><small>© 2026 SCRAPMATCH · Platform Bahan Sisa Industri</small></div><div><h4>Jelajahi</h4><a href="/resep">Resep Karya</a><a href="/bahan">Katalog Bahan</a><a href="/drop-jumat">Drop Jumat</a></div><div><h4>Berpartisipasi</h4><a href="/masuk">Jadi Pembeli</a><a href="/masuk">Jadi Pemasok</a><a href="/papan-dicari">Papan Dicari</a></div><div><h4>Ikuti perjalanan kami</h4><p>Ikuti update karya dan dampak terbaru dari komunitas SCRAPMATCH.</p><div className="footer-email"><span>email@contoh.id</span><ArrowRight size={15}/></div></div></div></footer></>;
}
