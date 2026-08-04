'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import toast from 'react-hot-toast'
import AppShell from '@/components/ui/AppShell'
import LetterModal from '@/components/ui/LetterModal'
import { LetterContent, LetterPaper } from '@/components/ui/LetterPaper'
import { EmptyState, LoadingCards } from '@/components/ui/States'
import { IconEnvelope, IconHeartStamp, IconSearch, IconWaxSeal } from '@/components/ui/Icons'
import { supabase } from '@/lib/supabase/client'
import type { Message, UserSearchResult } from '@/lib/types'

export default function WallPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [selected, setSelected] = useState<Message | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState<UserSearchResult[]>([])
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [reacted, setReacted] = useState<string[]>([])

  useEffect(() => {
    async function load() {
      const { data: auth } = await supabase.auth.getUser()
      setCurrentUser(auth.user)

      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false })

      if (error) toast.error('চিঠির দেয়াল এখন খোলা যাচ্ছে না')
      setMessages(data || [])

      if (auth.user) {
        const { data: reactions } = await supabase
          .from('message_reactions')
          .select('message_id')
          .eq('user_id', auth.user.id)
        setReacted(reactions?.map((item) => item.message_id) || [])
      }
      setLoading(false)
    }
    void load()
  }, [])

  useEffect(() => {
    if (!search.trim()) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/users/search?q=${encodeURIComponent(search.trim())}`,
          { signal: controller.signal }
        )
        if (response.ok) setUsers(await response.json())
      } catch {
        setUsers([])
      }
    }, 300)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search])

  async function toggleReaction(item: Message) {
    if (!currentUser) {
      router.push('/login')
      return
    }
    const active = reacted.includes(item.id)
    const optimisticNext = Math.max(0, (item.reactions || 0) + (active ? -1 : 1))

    setReacted((prev) => (active ? prev.filter((id) => id !== item.id) : [...prev, item.id]))
    setMessages((prev) =>
      prev.map((msg) => (msg.id === item.id ? { ...msg, reactions: optimisticNext } : msg))
    )

    const { data: rpcData, error: rpcError } = await supabase.rpc('toggle_reaction', {
      target_message_id: item.id,
    })

    if (!rpcError && rpcData && rpcData.length > 0) {
      const res = rpcData[0]
      setMessages((prev) =>
        prev.map((msg) => (msg.id === item.id ? { ...msg, reactions: res.total_reactions } : msg))
      )
      return
    }

    const mutation = active
      ? supabase
          .from('message_reactions')
          .delete()
          .eq('message_id', item.id)
          .eq('user_id', currentUser.id)
      : supabase
          .from('message_reactions')
          .insert({ message_id: item.id, user_id: currentUser.id })

    const { error } = await mutation
    if (error) {
      toast.error('প্রতিক্রিয়াটি রাখা যায়নি')
      setReacted((prev) => (active ? [...prev, item.id] : prev.filter((id) => id !== item.id)))
      setMessages((prev) =>
        prev.map((msg) => (msg.id === item.id ? { ...msg, reactions: item.reactions } : msg))
      )
      return
    }
    await supabase.from('messages').update({ reactions: optimisticNext }).eq('id', item.id)
  }

  return (
    <AppShell>
      {/* Exhibition Header */}
      <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
        <p className="eyebrow">মানুষের না বলা কথারা</p>
        <h1 className="display-title gradient-text mt-2">চিঠির দেয়াল</h1>
        <p className="body-muted mx-auto mt-3 max-w-lg text-sm sm:text-base">
          কিছু চিঠি প্রাপকরা সবার সঙ্গে ভাগ করে নিয়েছেন—নামহীন, কিন্তু অনুভূতিগুলো সত্যি।
        </p>

        {/* Postbox Recipient Lookup */}
        <div className="relative mx-auto mt-6 max-w-lg text-left">
          <label htmlFor="user-search" className="sr-only">
            Username খুঁজুন
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-gray-400">
              <IconSearch size={18} />
            </span>
            <input
              id="user-search"
              className="field !rounded-full !pl-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="কারও চিঠির ঠিকানা খুঁজুন (@username)…"
              autoComplete="off"
            />
          </div>

          {search.trim() && users.length > 0 && (
            <div className="surface absolute inset-x-0 top-full z-30 mt-2 overflow-hidden !rounded-2xl shadow-2xl">
              {users.map((user) => (
                <Link
                  key={user.username}
                  href={`/u/${user.username}`}
                  className="flex min-h-12 items-center border-b soft-divider px-4 text-sm last:border-0 hover:bg-white/[.05]"
                >
                  <IconEnvelope size={16} className="mr-3 text-[#b76f9b]" />
                  <span className="font-semibold text-gray-200">@{user.username}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Gallery Cards Grid */}
      {loading ? (
        <LoadingCards />
      ) : messages.length === 0 ? (
        <EmptyState
          title="দেয়ালটি এখনও শান্ত"
          description="কেউ একটি চিঠি সবার সঙ্গে ভাগ করলে সেটি এখানে প্রদর্শনীতে দেখা যাবে।"
        />
      ) : (
        <section aria-label="Public letters" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {messages.map((item) => {
            const preview =
              item.message.length > 150 ? `${item.message.slice(0, 150)}…` : item.message
            const isLiked = reacted.includes(item.id)

            return (
              <article
                key={item.id}
                className="surface flex min-h-64 flex-col p-5 sm:p-6 transition hover:border-white/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="choice-chip !min-h-0 !py-1 text-xs">
                    {item.vibe}
                  </span>
                  <span className="text-[#c69b59]">
                    <IconWaxSeal size={20} />
                  </span>
                </div>

                <p className="mt-4 flex-1 whitespace-pre-wrap font-serif text-[1.05rem] leading-8 text-[#eee7eb]">
                  {preview}
                </p>

                {item.message.length > 150 && (
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="mt-2 min-h-11 self-start text-sm font-semibold text-[#b76f9b] hover:text-[#e5b4d0]"
                  >
                    পুরো চিঠি পড়ুন →
                  </button>
                )}

                <footer className="mt-5 flex items-center justify-between border-t soft-divider pt-4">
                  <Link
                    href={`/u/${item.receiver_username}`}
                    className="min-w-0 truncate text-xs font-semibold text-gray-400 hover:text-gray-200"
                  >
                    @{item.receiver_username}
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleReaction(item)}
                    aria-label="চিঠিটিতে নীরব ভালোবাসা দিন"
                    aria-pressed={isLiked}
                    className={`inline-flex items-center gap-1.5 min-h-10 rounded-full px-3 text-xs font-semibold transition ${
                      isLiked
                        ? 'bg-[#7c3f68]/30 text-[#efbcd8] border border-[#b76f9b]/40'
                        : 'bg-white/[.04] text-gray-400 hover:bg-white/[.08]'
                    }`}
                  >
                    <IconHeartStamp size={15} />
                    <span>{item.reactions || 0}</span>
                  </button>
                </footer>
              </article>
            )
          })}
        </section>
      )}

      {/* Envelope Unfolding Modal */}
      {selected && (
        <LetterModal title="চিঠি প্রদর্শনী" onClose={() => setSelected(null)}>
          <LetterPaper>
            <LetterContent>
              <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-[#7c3f68]/15 px-3.5 py-1 text-xs font-bold text-[#7c3f68]">
                <IconWaxSeal size={14} />
                {selected.vibe}
              </span>
              <p className="text-lg text-[#2f271f]">{selected.message}</p>
              <div className="mt-8 text-right font-serif text-sm italic text-[#74675a]">
                — কেউ একজন
              </div>
            </LetterContent>
          </LetterPaper>
        </LetterModal>
      )}
    </AppShell>
  )
}
