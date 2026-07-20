'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'

const navItems = [
  { href: '/wall', label: 'চিঠির দেয়াল', short: 'দেয়াল', icon: '◫' },
  { href: '/compose', label: 'চিঠি লিখুন', short: 'লিখুন', icon: '✎' },
]

export default function Header() {
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null))
    void fetch('/api/push/config').then((response) => response.json()).then((config) => setNotificationsEnabled(Boolean(config.enabled))).catch(() => undefined)
    return () => data.subscription.unsubscribe()
  }, [])

  const accountHref = user ? '/dashboard' : '/login'
  const accountLabel = user ? 'আমার চিঠি' : 'প্রবেশ'

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#11111a]/88 px-4 pt-[max(.65rem,env(safe-area-inset-top))] pb-2.5 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Link href="/" aria-label="কেউ একজন হোম" className="flex min-h-11 items-center gap-2.5">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl border border-[#d6b072]/30 bg-[#fffaf0] text-lg text-[#6d385b] shadow-lg">✉</span>
            <span className="font-serif text-lg font-bold tracking-tight text-[#fff8ec] sm:text-xl">কেউ একজন</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => <Link key={item.href} href={item.href} data-active={pathname === item.href} className="button-quiet text-sm data-[active=true]:text-[#e5b4d0]">{item.label}</Link>)}
            <Link href={accountHref} className="button-secondary ml-1 text-sm">{accountLabel}</Link>
            {user && notificationsEnabled && <Link href="/notifications" aria-label="Notifications" className="button-quiet !px-3 text-lg">♢</Link>}
            {user && <button type="button" onClick={async () => { await supabase.auth.signOut(); window.location.href = '/' }} className="button-quiet text-sm">বের হন</button>}
          </nav>
        </div>
      </header>

      <nav aria-label="Mobile navigation" className="fixed inset-x-3 bottom-[max(.65rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-stretch rounded-[1.35rem] border border-white/10 bg-[#17151f]/94 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,.45)] backdrop-blur-2xl md:hidden">
        {navItems.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className={`flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-1 text-[.7rem] font-semibold transition ${pathname === item.href ? 'bg-white/[.08] text-[#efc6dd]' : 'text-[#9d95a1]'}`}><span aria-hidden="true" className="text-lg leading-5">{item.icon}</span>{item.short}</Link>)}
        <Link href={accountHref} aria-current={pathname === accountHref ? 'page' : undefined} className={`flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-1 text-[.7rem] font-semibold transition ${pathname === accountHref ? 'bg-white/[.08] text-[#efc6dd]' : 'text-[#9d95a1]'}`}><span aria-hidden="true" className="text-lg leading-5">{user ? '♡' : '○'}</span>{user ? 'আমার' : 'প্রবেশ'}</Link>
        {user && notificationsEnabled && <Link href="/notifications" aria-label="খবর" aria-current={pathname === '/notifications' ? 'page' : undefined} className={`flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-1 text-[.7rem] font-semibold transition ${pathname === '/notifications' ? 'bg-white/[.08] text-[#efc6dd]' : 'text-[#9d95a1]'}`}><span aria-hidden="true" className="text-lg leading-5">♢</span>খবর</Link>}
      </nav>
    </>
  )
}
