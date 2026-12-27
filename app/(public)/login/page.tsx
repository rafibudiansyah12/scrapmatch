import { redirect } from 'next/navigation';

export default async function LoginAlias({ searchParams }: { searchParams?: Promise<{ reason?: string }> }) { const params = await searchParams; redirect(params?.reason === 'timeout' ? '/masuk?error=Sesi%20login%20Anda%20berakhir%20setelah%2030%20menit%20tidak%20aktif.%20Silakan%20masuk%20kembali.' : '/masuk'); }
