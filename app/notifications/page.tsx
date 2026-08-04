'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import AppShell from '@/components/ui/AppShell'
import { EmptyState } from '@/components/ui/States'
import PushToggle from '@/components/notifications/PushToggle'
import { IconEnvelope } from '@/components/ui/Icons'
import { supabase } from '@/lib/supabase/client'
import type { AppNotification } from '@/lib/types'

export default function NotificationsPage() {
  const router = useRouter()
  const [items, setItems] = useState<AppNotification[]>([])
  const [loading, setLoading] = useState(true)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    void supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        router.replace('/login')
        return
      }
      const { data: notifications, error } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) setAvailable(false)
      setItems(notifications ?? [])
      setLoading(false)
    })
  }, [router])

  async function markAllRead() {
    const unreadIds = items.filter((item) => !item.read_at).map((item) => item.id)
    if (!unreadIds.length) return
    const now = new Date().toISOString()
    const { error } = await supabase
      .from('notifications')
      .update({ read_at: now })
      .in('id', unreadIds)

    if (error) {
      toast.error('খবরগুলো এখন পড়া হিসেবে রাখা গেল না')
      return
    }
    setItems((current) =>
      current.map((item) => ({ ...item, read_at: item.read_at ?? now }))
    )
  }

  return (
    <AppShell narrow>
      <header className="mb-6">
        <p className="eyebrow">শুধু প্রয়োজনীয় খবর</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold gradient-text">আপনার খবর</h1>
            <p className="body-muted mt-2 text-sm">
              নতুন চিঠির ছোট্ট সংকেত—কোনো অপ্রয়োজনীয় শব্দ নয়।
            </p>
          </div>
          {items.some((item) => !item.read_at) && (
            <button
              type="button"
              onClick={markAllRead}
              className="button-quiet shrink-0 text-xs font-semibold text-[#b76f9b]"
            >
              সব পড়েছি
            </button>
          )}
        </div>
      </header>

      <section className="surface mb-5 p-5">
        <PushToggle />
      </section>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="surface p-5">
              <div className="skeleton h-4 w-2/3 rounded" />
              <div className="skeleton mt-3 h-3 w-full rounded" />
            </div>
          ))}
        </div>
      ) : !available ? (
        <EmptyState
          title="Notification setup বাকি"
          description="Database migration ও production push credentials যুক্ত হলে এই কেন্দ্রটি সম্পূর্ণ সক্রিয় হবে।"
        />
      ) : items.length === 0 ? (
        <EmptyState
          title="এখনও কোনো নতুন খবর নেই"
          description="নতুন চিঠি এলে এখানে শান্তভাবে জানানো হবে।"
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => {
                if (!item.read_at) {
                  void supabase
                    .from('notifications')
                    .update({ read_at: new Date().toISOString() })
                    .eq('id', item.id)
                }
              }}
              className={`surface block p-5 transition ${
                item.read_at ? 'opacity-65' : 'border-[#b76f9b]/40 bg-[#7c3f68]/10'
              }`}
            >
              <div className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#7c3f68]/20 text-[#b76f9b]"
                >
                  <IconEnvelope size={18} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold text-gray-200">{item.title}</h2>
                    {!item.read_at && (
                      <span className="h-2 w-2 rounded-full bg-[#9e3636]" />
                    )}
                  </div>
                  <p className="body-muted mt-1 text-sm">{item.body}</p>
                  <time
                    className="mt-2 block text-xs text-gray-500"
                    dateTime={item.created_at}
                  >
                    {new Intl.DateTimeFormat('bn-BD', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    }).format(new Date(item.created_at))}
                  </time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AppShell>
  )
}
