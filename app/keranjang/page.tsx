import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { CostBreakdown } from '@/components/CostBreakdown';
import { PickupScheduleForm } from '@/components/PickupScheduleForm';

export default function Cart() {
  return <main className="container checkout"><section className="panel"><div className="eyebrow">Keranjang & pengambilan</div><h2>Formulir Pemesanan</h2><label className="field">Nama penerima<input defaultValue="Bima Fadillah"/></label><label className="field">Nomor WhatsApp<input defaultValue="08xx-xxxx-xxxx"/></label><PickupScheduleForm/></section><aside><div className="panel" style={{ textAlign: 'center' }}><h3>Pembayaran QRIS</h3><div className="qr"/><p className="section-note">Midtrans Sandbox · QRIS / Virtual Account</p><button className="btn primary" style={{ width: '100%', marginTop: 15 }}>Konfirmasi pembayaran</button></div><CostBreakdown subtotal={18000}/><div className="panel"><p className="section-note"><ShieldCheck size={14}/> Nomor kontak pemasok tampil setelah pembayaran.</p><Link href="/dashboard/pembeli" className="btn" style={{ width: '100%', marginTop: 8 }}>Lihat status pesanan</Link></div></aside></main>;
}
