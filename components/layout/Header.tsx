'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'
import { IconHome, IconQuill, IconUser, IconNotification, IconEnvelope } from '@/components/ui/Icons'

export default function Header() {
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [unreadNotifications, setUnreadNotifications] = useState(0)

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      if (data.user) {
        void supabase
          .from('notifications')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', data.user.id)
          .is('read_at', null)
          .then(({ count }) => setUnreadNotifications(count || 0))
      }
    })

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const accountHref = user ? '/dashboard' : '/login'

  return (
    <>
      {/* Top App Bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#0a0a12]/90 px-4 pt-[max(.65rem,env(safe-area-inset-top))] pb-2.5 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Link href="/" aria-label="কেউ একজন হোম" className="flex min-h-11 items-center gap-2.5">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl border border-[#c69b59]/30 bg-[#fffaf0] text-[#7c3f68] shadow-md">
              <IconEnvelope size={18} />
            </span>
            <span className="font-serif text-lg font-bold tracking-tight text-[#f8f1e7] sm:text-xl">কেউ একজন</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            <Link
              href="/wall"
              data-active={pathname === '/wall'}
              className="button-quiet text-sm data-[active=true]:text-[#b76f9b]"
            >
              চিঠির দেয়াল
            </Link>
            <Link
              href="/compose"
              data-active={pathname === '/compose'}
              className="button-quiet text-sm data-[active=true]:text-[#b76f9b]"
            >
              চিঠি লিখুন
            </Link>
            <Link href={accountHref} className="button-secondary ml-1 text-sm">
              {user ? 'আমার চিঠি' : 'প্রবেশ'}
            </Link>

            {user && (
              <Link
                href="/notifications"
                aria-label="খবর"
                className="relative button-quiet !px-3 text-lg"
              >
                <IconNotification size={19} />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#9e3636] px-1 text-[.65rem] font-bold text-white">
                    {unreadNotifications}
                  </span>
                )}
              </Link>
            )}

            {user && (
              <button
                type="button"
                onClick={async () => {
                  await supabase.auth.signOut()
                  window.location.href = '/'
                }}
                className="button-quiet text-sm text-gray-400 hover:text-gray-200"
              >
                বের হন
              </button>
            )}
          </nav>

          {/* Mobile Notification Shortcut in Top Header */}
          {user && (
            <Link
              href="/notifications"
              aria-label="খবর"
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-gray-300 md:hidden"
            >
              <IconNotification size={18} />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#9e3636] px-1 text-[.6rem] font-bold text-white">
                  {unreadNotifications}
                </span>
              )}
            </Link>
          )}
        </div>
      </header>

      {/* 3-Destination Mobile Bottom App Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-[max(.65rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center justify-around rounded-[1.4rem] border border-white/10 bg-[#12111c]/94 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,.5)] backdrop-blur-2xl md:hidden"
      >
        {/* 1. Home / Gallery */}
        <Link
          href="/wall"
          aria-current={pathname === '/wall' || pathname === '/' ? 'page' : undefined}
          className={`flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-1 text-[.7rem] font-semibold transition ${
            pathname === '/wall' || pathname === '/'
              ? 'bg-white/[.08] text-[#b76f9b]'
              : 'text-gray-400'
          }`}
        >
          <IconHome size={20} className="mb-0.5" />
          দেয়াল
        </Link>

        {/* 2. Floating Action: Compose / Write */}
        <Link
          href="/compose"
          aria-current={pathname === '/compose' ? 'page' : undefined}
          className="flex min-h-12 min-w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#7c3f68] to-[#b76f9b] text-white shadow-lg transition active:scale-95 mx-1"
        >
          <IconQuill size={20} />
          <span className="sr-only">চিঠি লিখুন</span>
        </Link>

        {/* 3. Me / Profile Inbox */}
        <Link
          href={accountHref}
          aria-current={pathname === accountHref ? 'page' : undefined}
          className={`flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-1 text-[.7rem] font-semibold transition ${
            pathname === accountHref
              ? 'bg-white/[.08] text-[#b76f9b]'
              : 'text-gray-400'
          }`}
        >
          <IconUser size={20} className="mb-0.5" />
          {user ? 'আমার' : 'প্রবেশ'}
        </Link>
      </nav>
    </>
  )
}
