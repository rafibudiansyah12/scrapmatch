import Link from 'next/link';
import { Filter, MapPin, Package, SlidersHorizontal } from 'lucide-react';
import { categories } from '@/lib/data';
import { getMaterials } from '@/lib/materials';

const districts = ['Beji', 'Cimanggis', 'Sawangan', 'Sukmajaya', 'Tapos', 'Pancoran Mas'];

export default async function Materials({ searchParams }: { searchParams?: Promise<{ kecamatan?: string }> }) {
  const params = await searchParams;
  const district = params?.kecamatan;
  const materials = await getMaterials(district);
  return <main className="container layout"><aside className="filters"><h3><SlidersHorizontal size={16}/> Filter bahan</h3><h4>Kategori</h4>{categories.slice(0, 5).map(x => <label key={x}><input type="checkbox" defaultChecked={x === 'Kayu'}/>{x}</label>)}<h4>Kecamatan Depok</h4>{districts.map(x => <label key={x}><input type="checkbox" defaultChecked={district === x}/><Link href={`/bahan?kecamatan=${encodeURIComponent(x)}`}>{x}</Link></label>)}<h4>Skala jumlah</h4>{['Di bawah 5 kg', '5–15 kg', '15–30 kg'].map(x => <label key={x}><input type="checkbox"/>{x}</label>)}<h4>Metode ambil</h4>{['Self pick-up', 'Titik Drop Terjadwal', 'Kurir Mikro'].map(x => <label key={x}><input type="checkbox"/>{x}</label>)}<h4>Rentang harga</h4><label><input type="range" min="0" max="100000" defaultValue="65000"/></label></aside><section><div className="section-head"><div><div className="eyebrow">Marketplace bahan sisa</div><h2>Katalog bahan bekas produksi</h2><p className="section-note">{materials.length} bahan tersedia · data Supabase</p></div><button className="btn"><Filter size={15}/> Urutkan: Terbaru</button></div><div className="notice"><MapPin size={15}/> Menampilkan bahan dari {district ?? 'Depok dan sekitarnya'}.</div><div className="catalog-grid">{materials.map(m => <Link href={`/bahan/${m.id}`} className="card" key={m.id}><div className="visual" style={{ backgroundImage: `url(${m.image})` }}/><div className="card-body"><span className="tag">{m.category} · Grade {m.grade}</span><h3>{m.name}</h3><p>{m.condition}</p><p style={{ marginTop: 8 }}><Package size={13}/> Stok: <b>{m.stock}</b></p><p className="section-note">Stok diperbarui: {m.lastStockUpdatedAt ? new Date(m.lastStockUpdatedAt).toLocaleString('id-ID') : 'belum tersedia'}</p><div className="price">{m.price}</div><p style={{ marginTop: 8, color: '#398263', fontWeight: 700 }}>📍 {m.location}</p><span className="btn" style={{ width: '100%', marginTop: 12 }}>Lihat detail</span></div></Link>)}</div></section></main>;
}
