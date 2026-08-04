'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import AppShell from '@/components/ui/AppShell'
import LetterModal from '@/components/ui/LetterModal'
import { LetterContent, LetterPaper } from '@/components/ui/LetterPaper'
import { EmptyState, LoadingCards } from '@/components/ui/States'
import { IconShare, IconWaxSeal, IconLock } from '@/components/ui/Icons'
import { supabase } from '@/lib/supabase/client'
import type { Message, Profile } from '@/lib/types'

const avatars = ['👻', '🌙', '🌸', '🕊️', '🐼', '🐈', '✨', '🎭']

export default function DashboardPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [bio, setBio] = useState('')
  const [avatar, setAvatar] = useState('👻')
  const [selected, setSelected] = useState<Message | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [filterUnread, setFilterUnread] = useState(false)

  const unreadCount = messages.filter((item) => !item.is_read).length
  const displayedMessages = filterUnread ? messages.filter((item) => !item.is_read) : messages

  useEffect(() => {
    async function load() {
      const { data: auth } = await supabase.auth.getUser()
      if (!auth.user) {
        router.replace('/login')
        return
      }

      const [{ data: profileData, error: profileError }, { data: messageData, error: messageError }] =
        await Promise.all([
          supabase.from('users').select('*').eq('id', auth.user.id).single(),
          supabase
            .from('messages')
            .select('*')
            .eq('receiver_id', auth.user.id)
            .order('created_at', { ascending: false }),
        ])

      if (profileError || messageError) {
        toast.error('আপনার চিঠিগুলো এখন খোলা যাচ্ছে না')
      }

      if (profileData) {
        setProfile(profileData)
        setBio(profileData.bio || '')
        setAvatar(profileData.avatar || '👻')
      }
      setMessages(messageData || [])
      setLoading(false)
    }
    void load()
  }, [router])

  async function saveProfile() {
    if (!profile) return
    setSaving(true)
    const { error } = await supabase.from('users').update({ bio, avatar }).eq('id', profile.id)
    setSaving(false)
    if (error) {
      toast.error(error.message)
      return
    }
    setProfile({ ...profile, bio, avatar })
    toast.success('আপনার পাতাটি সুন্দরভাবে সাজানো হয়েছে')
  }

  async function openLetter(item: Message) {
    setSelected(item)
    if (item.is_read) return
    const { error } = await supabase.from('messages').update({ is_read: true }).eq('id', item.id)
    if (!error) {
      setMessages((prev) =>
        prev.map((msg) => (msg.id === item.id ? { ...msg, is_read: true } : msg))
      )
    }
  }

  async function publish(item: Message) {
    const { error } = await supabase.from('messages').update({ is_public: true }).eq('id', item.id)
    if (error) {
      toast.error('চিঠিটি ভাগ করা যায়নি')
      return
    }
    setMessages((prev) =>
      prev.map((msg) => (msg.id === item.id ? { ...msg, is_public: true } : msg))
    )
    toast.success('চিঠিটি দেয়ালে রাখা হয়েছে')
  }

  const profileUrl =
    profile && typeof window !== 'undefined'
      ? `${window.location.origin}/u/${profile.username}`
      : ''

  return (
    <AppShell>
      {/* Header Banner */}
      <header className="mb-7 sm:mb-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">আপনার ব্যক্তিগত চিঠির বাক্স</p>
            <h1 className="mt-2 font-serif text-3xl font-bold gradient-text sm:text-4xl">
              আমার চিঠিগুলো
              {unreadCount > 0 && (
                <span className="ml-3 inline-grid min-w-7 place-items-center rounded-full bg-[#9e3636] px-2.5 py-0.5 align-middle font-sans text-xs font-bold text-white shadow-md">
                  {unreadCount}টি নতুন
                </span>
              )}
            </h1>
            <p className="body-muted mt-2 text-sm">
              এখানে প্রতিটি কথা শুধু আপনার জন্য—যতক্ষণ না আপনি নিজে সবার সঙ্গে ভাগ করেন।
            </p>
          </div>
        </div>
      </header>

      {/* Grid Layout: Sidebar Desk + Received Inbox */}
      <div className="grid gap-6 lg:grid-cols-[20rem_1fr] lg:items-start">
        {/* Personal Desk Sidebar */}
        <aside className="surface p-5 sm:p-6 lg:sticky lg:top-24">
          <div className="text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/[.05] text-4xl shadow-xl">
              {avatar}
            </div>
            <h2 className="mt-4 break-all font-serif text-2xl font-bold text-[#fff7ed]">
              @{profile?.username || '…'}
            </h2>
            <p className="mt-1 flex items-center justify-center gap-1 text-xs text-[#c69b59]">
              <IconLock size={13} />
              <span>ব্যক্তিগত চিঠির পাতা</span>
            </p>
          </div>

          <div className="mt-5">
            <label htmlFor="bio" className="field-label">
              পাতার ছোট্ট পরিচয়
            </label>
            <textarea
              id="bio"
              rows={3}
              maxLength={160}
              className="field resize-none"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="আপনার সম্পর্কে একটি কোমল লাইন…"
            />
            <div className="mt-1 text-right text-xs text-gray-500">{bio.length}/160</div>
          </div>

          <fieldset className="mt-4">
            <legend className="field-label">আপনার চিহ্ন</legend>
            <div className="grid grid-cols-4 gap-2">
              {avatars.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-label={`Avatar ${item}`}
                  aria-pressed={avatar === item}
                  onClick={() => setAvatar(item)}
                  className={`grid min-h-11 place-items-center rounded-xl border text-xl transition ${
                    avatar === item
                      ? 'border-[#b76f9b] bg-[#7c3f68]/30'
                      : 'border-white/[.08] bg-white/[.03] hover:bg-white/[.07]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            disabled={saving}
            onClick={saveProfile}
            className="button-secondary mt-5 w-full text-xs font-semibold"
          >
            {saving ? 'সংরক্ষণ হচ্ছে…' : 'পাতা সংরক্ষণ করুন'}
          </button>

          {/* Shareable Link Box */}
          <div className="mt-5 border-t soft-divider pt-4">
            <p className="truncate rounded-xl bg-black/20 px-3 py-2.5 text-xs text-gray-400">
              {profileUrl || 'আপনার লিংক তৈরি হচ্ছে…'}
            </p>
            <button
              type="button"
              disabled={!profileUrl}
              onClick={async () => {
                await navigator.clipboard.writeText(profileUrl)
                toast.success('শেয়ার লিংক কপি হয়েছে')
              }}
              className="button-primary mt-2.5 w-full text-xs font-bold"
            >
              <IconShare size={15} className="mr-1.5" />
              লিংক কপি করুন
            </button>
            <button
              type="button"
              onClick={async () => {
                await supabase.auth.signOut()
                router.replace('/')
              }}
              className="button-quiet mt-2 w-full text-xs text-gray-400 hover:text-gray-200"
            >
              নিরাপদে বের হন
            </button>
          </div>
        </aside>

        {/* Received Inbox Gallery */}
        <section aria-label="Received letters">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-2xl font-bold">পাওয়া চিঠি</h2>
              <span className="text-xs font-semibold text-gray-400">
                ({messages.length}টি)
              </span>
            </div>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setFilterUnread(!filterUnread)}
                className={`choice-chip !min-h-0 !py-1 text-xs font-semibold ${
                  filterUnread ? 'data-[active=true]' : ''
                }`}
                data-active={filterUnread}
              >
                {filterUnread ? 'সব চিঠি দেখুন' : 'শুধুমাত্র না পড়া চিঠি'}
              </button>
            )}
          </div>

          {loading ? (
            <LoadingCards />
          ) : displayedMessages.length === 0 ? (
            <EmptyState
              title={filterUnread ? 'কোনো না পড়া চিঠি নেই' : 'চিঠির বাক্সটি এখনও শান্ত'}
              description={
                filterUnread
                  ? 'আপনি সব চিঠি পড়া শেষ করেছেন।'
                  : 'আপনার লিংকটি প্রিয় মানুষদের দিন। তাদের না বলা কথাগুলো এখানে এসে পৌঁছাবে।'
              }
              action={
                <button
                  type="button"
                  disabled={!profileUrl}
                  onClick={async () => {
                    await navigator.clipboard.writeText(profileUrl)
                    toast.success('লিংক কপি হয়েছে')
                  }}
                  className="button-primary text-xs font-bold"
                >
                  <IconShare size={15} className="mr-1.5" />
                  লিংক কপি করুন
                </button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {displayedMessages.map((item) => (
                <article
                  key={item.id}
                  className={`surface flex min-h-64 flex-col p-5 sm:p-6 transition ${
                    !item.is_read ? 'border-[#b76f9b]/50 bg-[#7c3f68]/10' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="choice-chip !min-h-0 !py-1 text-xs">
                      {item.vibe}
                    </span>
                    {!item.is_read && (
                      <span className="rounded-full bg-[#9e3636] px-2.5 py-0.5 text-[.65rem] font-bold text-white shadow-sm">
                        নতুন
                      </span>
                    )}
                  </div>

                  <p className="mt-4 line-clamp-4 flex-1 whitespace-pre-wrap font-serif text-[1.05rem] leading-8 text-[#eee7eb]">
                    {item.message}
                  </p>

                  <button
                    type="button"
                    onClick={() => openLetter(item)}
                    className="mt-3 min-h-11 self-start text-sm font-semibold text-[#b76f9b] hover:text-[#e5b4d0]"
                  >
                    চিঠিটি খুলুন →
                  </button>

                  <footer className="mt-3 border-t soft-divider pt-3">
                    {item.is_public ? (
                      <span className="text-xs font-semibold text-[#c69b59]">
                        ✓ দেয়ালে রাখা হয়েছে
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => publish(item)}
                        className="min-h-10 text-xs font-semibold text-gray-400 hover:text-[#b76f9b]"
                      >
                        সবার সঙ্গে ভাগ করুন
                      </button>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Unfolding Read Modal */}
      {selected && (
        <LetterModal title="আপনার গোপন চিঠি" onClose={() => setSelected(null)}>
          <LetterPaper>
            <LetterContent>
              <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-[#7c3f68]/15 px-3.5 py-1 text-xs font-bold text-[#7c3f68]">
                <IconWaxSeal size={14} />
                {selected.vibe}
              </span>
              <p className="text-lg text-[#2f271f] sm:text-xl">{selected.message}</p>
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
