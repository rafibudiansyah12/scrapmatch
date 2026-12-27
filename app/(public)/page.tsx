import Link from 'next/link';
import { ArrowRight, Check, CircleCheck, Clock3, LockKeyhole, MapPin, PackageCheck, Recycle, Search, ShieldCheck, ShoppingBag, Store, Truck, Users } from 'lucide-react';
import { getMaterials } from '@/lib/materials';
import { materials as demoMaterials } from '@/lib/data';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

const categoryImages = [
  ['Potongan Kayu', '620+ Item · Grade A & B', '/images/landing/kayu-jati.jpg'],
  ['Kain Perca', '380+ Item', '/images/landing/kain-perca.jpg'],
  ['Bundling Serbuk Gergaji', '140+ Item · Hemat 3 Karung', '/images/landing/serbuk-gergaji.jpg'],
  ['Akrilik & Kulit', '210+ Item', '/images/landing/akrilik-kulit.jpg'],
];

function landingImageFor(material: any, index: number) {
  const category = String(material.category ?? '').toLowerCase();
  if (category.includes('kain')) return '/images/landing/kain-perca.jpg';
  if (category.includes('serbuk')) return '/images/landing/serbuk-gergaji.jpg';
  if (category.includes('akrilik') || category.includes('kulit')) return '/images/landing/akrilik-kulit.jpg';
  return index === 3 ? '/images/landing/pengrajin.jpg' : '/images/landing/kayu-jati.jpg';
}

const handoffMethods: any[] = [
  ['Ambil Sendiri / COD (Senin–Sabtu)', 'Ambil langsung ke workshop pemasok tanpa ongkir, sesuai jam operasional mitra.', MapPin],
  ['Titik Drop Terjadwal (Multi-Hari)', 'Drop/ambil terjadwal di lokasi kumpul terpusat Jabodetabek dengan jadwal mingguan fleksibel.', Clock3],
  ['Kurir Mikro & Kargo (Setiap Hari)', 'Pengiriman instan via GoSend, Lalamove, atau kargo volume besar langsung ke alamat.', Truck],
];

export default async function Home({ searchParams }: { searchParams?: Promise<{ code?: string }> }) {
  const code = (await searchParams)?.code;
  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) redirect(`/masuk?error=${encodeURIComponent(error.message)}`);
    const { data: auth } = await supabase.auth.getUser();
    const { data: profile } = auth.user ? await supabase.from('users').select('role').eq('id', auth.user.id).maybeSingle() : { data: null };
    redirect(profile?.role === 'admin' ? '/dashboard/admin' : profile?.role === 'pemasok' ? '/dashboard/pemasok' : '/dashboard/pembeli');
  }
  const liveMaterials = await getMaterials();
  const featured: any[] = (liveMaterials.length ? liveMaterials : demoMaterials).slice(0, 4);

  return <main className="landing-page public-landing-page">
    <section className="landing-hero"><div className="landing-container landing-hero-grid">
      <div className="landing-hero-copy"><span className="landing-kicker">🌱 PLATFORM BAHAN SISA PRODUKSI #1 · JABODETABEK & NASIONAL</span><h1><span className="hero-line-primary">Ubah Sisa Bahan Produksi</span><span className="hero-line-accent">Jadi Nilai Baru</span></h1><p>Beli potongan kayu, kain perca, akrilik, kulit, dan serbuk gergaji langsung dari workshop & UMKM terdekat. Hemat s/d 60%, transaksi 100% aman via Escrow.</p>
        <div className="landing-search"><Search size={18}/><input placeholder="Cari kayu jati, kain perca, sisa akrilik..."/><Link href="/bahan" className="landing-button">Cari Bahan</Link></div><small className="landing-popular">Populer: Potongan Jati · Perca Katun · Serbuk Mahoni · Akrilik 3mm</small>
        <div className="landing-stats"><div><Recycle size={17}/><b>420+ kg</b><small>Bahan Tersalurkan</small></div><div><MapPin size={17}/><b>Jabodetabek & Nasional</b><small>Jangkauan Layanan</small></div><div><Users size={17}/><b>18+ Mitra</b><small>Workshop Terverifikasi</small></div></div>
      </div>
      <div className="landing-collage"><div className="collage-main" style={{ backgroundImage: `url(${categoryImages[0][2]})` }}/><div className="collage-small collage-cloth" style={{ backgroundImage: `url(${categoryImages[1][2]})` }}/><div className="collage-small collage-acrylic" style={{ backgroundImage: `url(${categoryImages[3][2]})` }}/><span className="collage-badge badge-grade">Grade A · Kayu Jati · Rp 18.000/kg</span><span className="collage-badge badge-verified"><CircleCheck size={13}/> Pemasok Terverifikasi</span><span className="collage-badge badge-escrow"><LockKeyhole size={13}/> Dana Ditahan Escrow 24 Jam</span><span className="collage-label">Mebel Kayu Depok</span></div>
    </div></section>

    <section className="landing-container landing-section escrow-section"><div className="landing-section-title centered"><small>ALUR TRANSAKSI</small><h2>3 Langkah Mudah dari Bahan Sisa ke Karya</h2></div><div className="escrow-steps"><article><span>01</span><ShieldCheck size={18}/><h3>Pesan & Bayar Escrow</h3><p>Pembeli pesan bahan & bayar via platform. Dana ditahan aman di Escrow SCRAPMATCH + Biaya Layanan Rp1.500.</p></article><article><span>02</span><Clock3 size={18}/><h3>Serah Terima & Cek (24 Jam)</h3><p>Barang diambil atau dikirim. Pembeli punya waktu 24 jam untuk mengecek kesesuaian bahan.</p></article><article><span>03</span><PackageCheck size={18}/><h3>Dana Diteruskan ke Pemasok</h3><p>Jika sesuai, dana diteruskan ke pemasok UMKM, dipotong komisi 5%–10%.</p></article></div></section>

    <section className="landing-container landing-section"><div className="landing-section-title"><div><small>CARI BERDASARKAN BAHAN</small><h2>Kategori Bahan & Paket Bundling Hemat</h2></div><Link href="/bahan">Lihat semua katalog <ArrowRight size={15}/></Link></div><div className="landing-category-grid">{categoryImages.map(([title, meta, image]) => <Link href="/bahan" className="landing-category" key={title} style={{ backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(6,78,59,.86)), url(${image})` }}><div><h3>{title}</h3><span>{meta}</span></div></Link>)}</div></section>

    <section className="landing-container landing-section"><div className="landing-section-title"><div><small>METODE PENYERAHAN</small><h2>Ambil & Drop Kapan Saja, Lebih Fleksibel</h2><p>Tidak terbatas satu hari saja—atur penyerahan sesuai jadwal dan kebutuhan Anda.</p></div></div><div className="landing-methods">{handoffMethods.map(([title, description, Icon]) => <article key={String(title)}><div className="method-icon"><Icon size={17}/></div><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>

    <section className="landing-container landing-section wanted-section"><div className="landing-section-title"><div><small>REQUEST BAHAN</small><h2>Crafter Butuh Bahan Apa? Bantu Sediakan</h2><p>Pengrajin memposting kebutuhan spesifik, UMKM pemasok langsung tawarkan bahan sisa.</p></div><Link href="/papan-dicari" className="landing-button wanted-cta-button bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold px-4 py-2.5 rounded-xl whitespace-nowrap inline-flex items-center justify-center gap-2 shrink-0">Buat Request <ArrowRight size={16}/></Link></div><div className="wanted-grid grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">{[['Potongan Kayu Pinus Offcuts', 'Min. 15 kg', 'Sanggar Kriya Kayu', 'Rp 12.000/kg'], ['Kain Perca Katun Polos Gelap', 'Min. 8 kg', 'Crafter Tas Perca', 'Rp 10.000/kg'], ['Sisa Akrilik Transparan 2–4mm', 'Min. 5 kg', 'Workshop Gantungan Kunci', 'Rp 20.000/kg']].map(([need, minimum, owner, budget]) => <article className="wanted-card w-full h-full flex flex-col p-5 bg-white/90 border border-slate-200/80 rounded-2xl shadow-sm" key={need}><div className="wanted-top w-full flex items-start gap-3"><div className="wanted-avatar">{owner.charAt(0)}</div><div className="wanted-copy min-w-0 flex-1"><div className="wanted-title-row flex flex-wrap items-center gap-2"><b>{need}</b><span>{minimum}</span></div><small>{owner}</small></div></div><div className="wanted-bottom w-full mt-auto pt-3.5 border-t border-slate-100 flex items-center justify-between gap-4"><div><small>Budget</small><strong>{budget}</strong></div><Link href="/papan-dicari" className="bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0">Tawarkan Stok</Link></div></article>)}</div></section>

    <section className="landing-container landing-section"><div className="landing-section-title"><div><small>BAHAN SISA PILIHAN</small><h2>Rekomendasi Terpopuler Minggu Ini</h2></div><Link href="/bahan">Lihat semua bahan <ArrowRight size={15}/></Link></div><div className="landing-products">{featured.map((material, index) => <Link href={`/bahan/${material.id}`} className="landing-product" key={material.id}><div className="landing-product-image" style={{ backgroundImage: `url(${landingImageFor(material, index)})` }}><span className="product-grade">Grade {String(material.grade).replace('Grade ', '').split('/')[0]}</span></div><div><span>{material.category} · Grade {String(material.grade).replace('Grade ', '')}</span><h3>{material.name}</h3><small>{material.supplier} · {material.location}</small><div className="product-price-row"><b>{material.price}</b><em>{index === 2 ? '✓ Bundling Hemat' : '✓ Escrow Aman'}</em></div></div></Link>)}</div></section>

    <section className="landing-container landing-section landing-bottom-grid"><article className="value-panel"><span className="glass-eyebrow">MENGAPA SCRAPMATCH?</span><h2>Nilai Lebih untuk Pembeli & Pemasok</h2><div className="value-grid"><div className="value-subcard buyer"><div className="value-subhead"><span><ShoppingBag size={16}/></span><h3>Untuk Pembeli</h3></div><p><i><Check size={12}/></i><span className="value-point-text"><strong>Hemat s/d 60%</strong> dibanding bahan baru</span></p><p><i><Check size={12}/></i><span className="value-point-text"><strong>Kualitas terstandarisasi</strong> Grade A/B/C</span></p><p><i><Check size={12}/></i><span className="value-point-text"><strong>Jaminan Escrow 24 Jam</strong> Aman</span></p></div><div className="value-subcard supplier"><div className="value-subhead"><span><Store size={16}/></span><h3>Untuk Pemasok UMKM</h3></div><p><i><Check size={12}/></i><span className="value-point-text"><strong>Ubah sisa produksi</strong> jadi pendapatan tambahan</span></p><p><i><Check size={12}/></i><span className="value-point-text"><strong>Penyerahan fleksibel</strong> (Drop/Ambil/Kurir)</span></p><p><i><Check size={12}/></i><span className="value-point-text"><strong>Pencairan dana</strong> langsung & pasti</span></p></div></div><div className="value-trust"><span>Transaksi Escrow Aman</span><span>Mitra Terverifikasi</span><span>Tanpa Biaya Tersembunyi</span></div></article><article className="story-panel"><span className="glass-eyebrow">CERITA MITRA</span><h2>Dampak Nyata Bersama SCRAPMATCH</h2><div className="story-grid"><blockquote><div className="story-avatar">PJ</div>“Bahan sisa workshop yang biasanya menumpuk kini jadi pendapatan rutin bulanan.”<footer>Pak Joko · Pemilik Workshop Mebel, Depok</footer></blockquote><blockquote><div className="story-avatar">IN</div>“Biaya bahan baku kerajinan kami berkurang hingga 50% berkat kain perca di SCRAPMATCH.”<footer>Ibu Nina · Pengrajin Kriya Kain, Jakarta</footer></blockquote></div><div className="story-stats"><b>420+ kg <small>Material Terselamatkan</small></b><b>Rp 5,4 Juta <small>Tambahan Omset UMKM</small></b></div></article></section>

    <section className="landing-container landing-cta"><div><small>UNTUK WORKSHOP & UMKM</small><h2>Jadikan sisa produksimu lebih berarti.</h2><p>Unggah bahan, temukan pembeli, kurangi limbah.</p></div><Link href="/masuk?role=pemasok" className="landing-light-button">Jual Bahan Sisa <ArrowRight size={15}/></Link></section>
  </main>;
}
