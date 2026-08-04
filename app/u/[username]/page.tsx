'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import toast from 'react-hot-toast'
import AppShell from '@/components/ui/AppShell'
import { EmptyState } from '@/components/ui/States'
import { IconEnvelope, IconLock, IconQuill, IconWaxSeal } from '@/components/ui/Icons'
import type { Profile } from '@/lib/types'
import { supabase } from '@/lib/supabase/client'

const vibes = [
  '🌙 না বলা কথা',
  '💗 মনের কথা',
  '✨ রাতের ভাবনা',
  '🫣 স্বীকারোক্তি',
  '🥀 পুরোনো স্মৃতি',
]

export default function UserInboxPage() {
  const username = useParams<{ username: string }>().username
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [message, setMessage] = useState('')
  const [vibe, setVibe] = useState(vibes[0])
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    void supabase
      .from('users')
      .select('id,username,bio,avatar')
      .eq('username', username)
      .single()
      .then(({ data }) => {
        setProfile(data)
        setLoadingProfile(false)
      })
  }, [username])

  async function send(event: React.FormEvent) {
    event.preventDefault()
    if (!profile || message.trim().length < 10) return
    setSending(true)
    try {
      const response = await fetch('/api/messages/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient: profile.username, message: message.trim(), vibe }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'চিঠি পাঠানো যায়নি')
      setMessage('')
      setSent(true)
      toast.success('চিঠি পৌঁছে গেছে')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'আবার চেষ্টা করুন।')
    } finally {
      setSending(false)
    }
  }

  if (loadingProfile)
    return (
      <AppShell narrow>
        <div className="surface mx-auto mt-12 p-6 text-center">
          <div className="skeleton mx-auto h-20 w-20 rounded-full" />
          <div className="skeleton mx-auto mt-5 h-7 w-40 rounded" />
          <div className="skeleton mx-auto mt-3 h-4 w-64 max-w-full rounded" />
        </div>
      </AppShell>
    )

  if (!profile)
    return (
      <AppShell narrow className="grid items-center">
        <EmptyState
          title="এই ঠিকানাটি পাওয়া যায়নি"
          description="লিংকটি ঠিক আছে কি না দেখে আবার চেষ্টা করুন।"
        />
      </AppShell>
    )

  if (sent)
    return (
      <AppShell narrow className="grid items-center">
        <section className="surface p-7 text-center sm:p-10">
          <span
            aria-hidden="true"
            className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#c69b59]/30 bg-[#fffaf0] text-[#7c3f68] shadow-xl"
          >
            <IconEnvelope size={32} />
          </span>
          <p className="eyebrow mt-6">নিরাপদে পৌঁছেছে</p>
          <h1 className="mt-2 font-serif text-3xl font-bold gradient-text">
            @{profile.username} আপনার চিঠিটি পাবে
          </h1>
          <p className="body-muted mt-4">আপনার পরিচয় চিঠির সঙ্গে কখনই প্রকাশ করা হবে না।</p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="button-primary mt-7 w-full text-sm font-bold"
          >
            আরেকটি চিঠি লিখুন
          </button>
        </section>
      </AppShell>
    )

  return (
    <AppShell narrow>
      {/* Profile Desk Header */}
      <section className="mb-6 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/[.05] text-4xl shadow-xl">
          {profile.avatar || '👻'}
        </div>
        <p className="eyebrow mt-5">একটি চিঠি অপেক্ষা করছে</p>
        <h1 className="mt-2 break-all font-serif text-3xl font-bold gradient-text">
          @{profile.username}
        </h1>
        {profile.bio && (
          <p className="body-muted mx-auto mt-3 max-w-md text-sm">{profile.bio}</p>
        )}
        <div className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#c69b59]/20 bg-[#c69b59]/10 px-3.5 py-1.5 text-xs font-semibold text-[#e5c99e]">
          <IconLock size={14} />
          <span>আপনার পরিচয় গোপন থাকবে</span>
        </div>
      </section>

      <form onSubmit={send} className="space-y-5">
        <fieldset className="surface p-4 sm:p-5">
          <legend className="field-label px-1 flex items-center gap-1.5 justify-center">
            <IconWaxSeal size={16} className="text-[#c69b59]" />
            <span>চিঠির অনুভূতি</span>
          </legend>
          <div className="flex flex-wrap justify-center gap-2">
            {vibes.map((item) => (
              <button
                key={item}
                type="button"
                className="choice-chip"
                data-active={vibe === item}
                aria-pressed={vibe === item}
                onClick={() => setVibe(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <section>
          <div className="mb-2 flex items-end justify-between px-1">
            <label htmlFor="letter" className="field-label !mb-0">
              আপনার চিঠি
            </label>
            <span className="text-xs text-gray-500">{message.length}/2000</span>
          </div>

          <div className="paper">
            <textarea
              id="letter"
              className="paper-editor"
              required
              minLength={10}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={'প্রিয় তুমি,\n\nতোমাকে একটা কথা বলতে চাই…'}
            />
          </div>
        </section>

        <button
          disabled={sending || message.trim().length < 10}
          className="button-primary w-full !min-h-14 text-base font-bold"
        >
          <IconQuill size={20} className="mr-1" />
          {sending ? 'চিঠি পৌঁছে দিচ্ছি…' : 'পরিচয় গোপন রেখে পাঠান'}
        </button>
      </form>
    </AppShell>
  )
}
