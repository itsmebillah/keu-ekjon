import Link from 'next/link'
import AppShell from '@/components/ui/AppShell'
export default function NotFound(){return <AppShell narrow className="grid items-center"><section className="surface p-8 text-center"><div className="text-5xl">🍂</div><p className="eyebrow mt-5">404</p><h1 className="mt-2 font-serif text-3xl font-bold gradient-text">এই পাতাটি হারিয়ে গেছে</h1><p className="body-muted mt-3">হয়তো চিঠির ঠিকানাটি বদলে গেছে, অথবা লিংকটি ঠিক নেই।</p><Link href="/" className="button-primary mt-6">চিঠির দেয়ালে ফিরুন</Link></section></AppShell>}
