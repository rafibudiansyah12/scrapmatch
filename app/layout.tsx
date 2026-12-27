import type { Metadata } from 'next';
import './globals.css';
import './drop.css';
import { SessionIdleTimeout } from '@/components/SessionIdleTimeout';

export const metadata: Metadata = { title: 'SCRAPMATCH — Sisa Produksi Menemukan Karyanya', description: 'Marketplace sisa produksi mikro industri dan UMKM.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><SessionIdleTimeout/>{children}</body></html>;
}
