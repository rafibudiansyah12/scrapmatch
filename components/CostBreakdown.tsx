'use client';
import { useState } from 'react';

export function CostBreakdown({ subtotal }: { subtotal: number }) {
  const [pickupFee, setPickupFee] = useState(0);
  const platformFee = Math.round(subtotal * 0.1);
  return <div className="panel cost-breakdown"><h3>Rincian biaya</h3><div className="ingredient"><span>Subtotal</span><b>Rp {subtotal.toLocaleString('id-ID')}</b></div><div className="ingredient"><span>Komisi platform 10%</span><b>Rp {platformFee.toLocaleString('id-ID')}</b></div><label className="field">Biaya ambil/kirim<select defaultValue="0" onChange={e => setPickupFee(Number(e.target.value))}><option value="0">Drop Jumat / Ambil sendiri · Gratis</option><option value="15000">Kurir Mikro · Rp 15.000</option></select></label><div className="ingredient total-row"><b>Total bayar</b><b>Rp {(subtotal + platformFee + pickupFee).toLocaleString('id-ID')}</b></div></div>;
}
