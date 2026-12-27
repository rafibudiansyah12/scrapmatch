'use client';
import { useEffect, useState } from 'react';

export function CostBreakdown({ subtotal, initialShippingFee = 0 }: { subtotal: number; initialShippingFee?: number }) {
  const [shippingFee, setShippingFee] = useState(initialShippingFee); const [fees, setFees] = useState({ under: 1500, over: 2000 });
  useEffect(() => { fetch('/api/app-settings').then(response => response.ok ? response.json() : null).then(data => data && setFees({ under: Number(data.service_fee_under_100k ?? 1500), over: Number(data.service_fee_over_100k ?? 2000) })).catch(() => undefined); }, []);
  const serviceFee = subtotal < 100000 ? fees.under : fees.over;
  return <div className="panel cost-breakdown"><h3>Rincian biaya</h3><div className="ingredient"><span>Subtotal barang</span><b>Rp {subtotal.toLocaleString('id-ID')}</b></div><div className="ingredient"><span>Biaya layanan pembeli</span><b>Rp {serviceFee.toLocaleString('id-ID')}</b></div><label className="field">Ongkos kirim<select value={shippingFee} onChange={e => setShippingFee(Number(e.target.value))}><option value="0">Ambil sendiri / Drop Jumat · Gratis</option><option value="15000">Kurir Mikro / Ekspedisi · Rp 15.000</option></select></label><div className="ingredient total-row"><b>Total dibayar pembeli</b><b>Rp {(subtotal + serviceFee + shippingFee).toLocaleString('id-ID')}</b></div><p className="section-note">Komisi platform dibebankan kepada pemasok sesuai tingkat layanan, bukan ditambahkan ke total pembeli.</p></div>;
}
