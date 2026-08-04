'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import AppShell from '@/components/ui/AppShell'
import { IconEnvelope, IconLock, IconQuill, IconWaxSeal } from '@/components/ui/Icons'

const vibes = [
  '🌙 না বলা কথা',
  '💗 মনের কথা',
  '✨ রাতের ভাবনা',
  '🫣 স্বীকারোক্তি',
  '🥀 হারিয়ে যাওয়া মানুষ',
]

export default function ComposePage() {
  const [draft] = useState(() => {
    if (typeof window === 'undefined') return null
    try {
      return JSON.parse(localStorage.getItem('message_draft') ?? 'null') as {
        recipient?: string
        message?: string
        vibe?: string
      } | null
    } catch {
      return null
    }
  })

  const [recipient, setRecipient] = useState(draft?.recipient ?? '')
  const [message, setMessage] = useState(draft?.message ?? '')
  const [vibe, setVibe] = useState(draft?.vibe ?? vibes[0])
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem('message_draft', JSON.stringify({ recipient, message, vibe }))
  }, [recipient, message, vibe])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (message.trim().length < 10) {
      toast.error('চিঠিতে অন্তত ১০টি অক্ষর লিখুন।')
      return
    }
    setLoading(true)
    try {
      const response = await fetch('/api/messages/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, message, vibe }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'চিঠি পাঠানো যায়নি')
      setSent(data.token)
      localStorage.removeItem('message_draft')
      setMessage('')
      setRecipient('')
      toast.success('চিঠি পৌঁছে গেছে')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'আবার চেষ্টা করুন।')
    } finally {
      setLoading(false)
    }
  }

  if (sent)
    return (
      <AppShell narrow className="grid items-center">
        <section className="surface overflow-hidden text-center">
          <div className="px-6 py-9 sm:px-10">
            <span
              aria-hidden="true"
              className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#c69b59]/30 bg-[#fffaf0] text-[#7c3f68] shadow-xl"
            >
              <IconEnvelope size={32} />
            </span>
            <p className="eyebrow mt-6">চিঠি পৌঁছে গেছে</p>
            <h1 className="mt-2 font-serif text-3xl font-bold gradient-text">
              আপনার কথাটি এখন নিরাপদে আছে
            </h1>
            <p className="body-muted mx-auto mt-4 max-w-md text-sm">
              কখনও কখনও মনের কথা লিখে ফেলাটাই সবচেয়ে সাহসী ও সুন্দর কাজ।
            </p>

            <div className="mt-7 rounded-2xl border border-white/10 bg-black/20 p-4 text-left">
              <p className="text-[.68rem] font-bold uppercase tracking-widest text-[#c69b59]">
                Private bearer link
              </p>
              <div className="mt-2 flex items-center gap-2">
                <code className="min-w-0 flex-1 truncate text-sm text-[#e5b4d0]">
                  /message/{sent}
                </code>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(
                      `${window.location.origin}/message/${sent}`
                    )
                    toast.success('লিংক কপি হয়েছে')
                  }}
                  className="button-secondary !min-h-10 !px-4 text-xs font-bold"
                >
                  কপি
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSent(null)}
              className="button-primary mt-6 w-full text-sm font-bold"
            >
              আরেকটি চিঠি লিখুন
            </button>
            <Link href="/wall" className="button-quiet mt-2 w-full text-xs text-gray-400">
              চিঠির দেয়ালে ফিরুন
            </Link>
          </div>
        </section>
      </AppShell>
    )

  return (
    <AppShell narrow>
      <header className="mb-6 text-center sm:mb-8">
        <p className="eyebrow">যা বলা হয়ে ওঠেনি</p>
        <h1 className="display-title gradient-text mt-2">একটি চিঠি লিখুন</h1>
        <p className="body-muted mx-auto mt-3 max-w-lg text-sm sm:text-base">
          ধীরে লিখুন। আপনার পরিচয় প্রাপকের কাছে কখনই প্রকাশ করা হবে না।
        </p>

        <div className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#c69b59]/20 bg-[#c69b59]/10 px-3.5 py-1.5 text-xs font-semibold text-[#e5c99e]">
          <IconLock size={14} />
          <span>সম্পূর্ণ গোপনীয় ও সুরক্ষিত</span>
        </div>
      </header>

      <form onSubmit={submit} className="space-y-5">
        <section className="surface p-4 sm:p-6">
          <label htmlFor="recipient" className="field-label">
            চিঠিটি কার জন্য?
          </label>
          <input
            id="recipient"
            className="field"
            required
            maxLength={254}
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Username অথবা email (যেমন: @rahim)"
          />
          <p className="mt-2 text-xs leading-5 text-gray-500">
            যার কাছে পৌঁছাবে, শুধু তার ঠিকানাটি সঠিকভাবে লিখুন।
          </p>
        </section>

        <fieldset className="surface p-4 sm:p-6">
          <legend className="field-label px-1 flex items-center gap-1.5">
            <IconWaxSeal size={16} className="text-[#c69b59]" />
            <span>এই চিঠির অনুভূতি</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {vibes.map((item) => (
              <button
                type="button"
                key={item}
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
              আপনার না বলা কথা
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
              placeholder={'প্রিয় তুমি,\n\nঅনেকদিন ধরে একটি কথা বলতে চেয়েছি…'}
            />
          </div>

          <p className="mt-3 px-1 text-center text-xs leading-5 text-gray-500">
            চিঠিটি পাঠানোর আগে একবার হৃদয় দিয়ে পড়ে নিন—কথাগুলো কোমল ও সম্মানজনক রাখুন।
          </p>
        </section>

        <button
          disabled={loading || message.trim().length < 10}
          className="button-primary w-full !min-h-14 text-base font-bold"
        >
          <IconQuill size={20} className="mr-1" />
          {loading ? 'চিঠি পৌঁছে দিচ্ছি…' : 'পরিচয় গোপন রেখে পাঠান'}
        </button>
      </form>
    </AppShell>
  )
}
