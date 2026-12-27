import { Header } from '@/components/Header';
import { ArrowRight } from 'lucide-react';

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><Header />{children}<footer className="landing-footer"><div className="landing-container landing-footer-grid"><div><div className="landing-brand"><span className="landing-brand-mark">♻</span><span><b>SCRAPMATCH</b><small>PLATFORM BAHAN SISA</small></span></div><p>Ubah sisa bahan menjadi karya. Tempat sisa produksi menemukan nilainya.</p></div><div><h4>JELAJAHI</h4><a href="/bahan">Katalog Bahan</a><a href="/resep">Inspirasi Karya</a><a href="/drop-jumat">Ambil & Drop</a></div><div><h4>BERPARTISIPASI</h4><a href="/masuk">Jadi Pembeli</a><a href="/masuk?role=pemasok">Jadi Pemasok</a><a href="/papan-dicari">Papan Permintaan</a></div><div><h4>IKUTI PERJALANAN KAMI</h4><p>Dapatkan kabar karya dan dampak terbaru komunitas SCRAPMATCH.</p><div className="landing-email"><span>email@contoh.id</span><ArrowRight size={15}/></div></div></div><div className="landing-container landing-copyright">© 2026 SCRAPMATCH · Platform Bahan Sisa Industri</div></footer></>;
}
