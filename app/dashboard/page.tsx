'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'

export default function DashboardPage() {

  const router = useRouter()

  const [messages, setMessages] =
    useState<any[]>([])

  const [loading, setLoading] =
    useState(true)
    const [profile, setProfile] =
  useState<any>(null)

  useEffect(() => {

    async function loadMessages() {

      const {
        data: authData,
      } = await supabase.auth.getUser()

      const user =
        authData.user

      if (!user) {

        router.push('/login')

        return
      }

      const { data: profileData } =
  await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

setProfile(profileData)
      const { data } =
        await supabase
          .from('messages')
          .select('*')
          .eq(
            'receiver_id',
            user.id
          )
          .order(
            'created_at',
            {
              ascending: false,
            }
          )

      setMessages(data || [])
await supabase

  .from('messages')

  .update({
    is_read: true,
  })

  .eq(
    'receiver_id',
    user.id
  )

  .eq(
    'is_read',
    false
  )
      setLoading(false)
    }

    loadMessages()

  }, [router])

  return (

    <main className="
  relative
  min-h-screen
  overflow-hidden
  px-4
  md:px-6
  pt-32
  pb-24
">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
  w-full
  max-w-5xl
  mx-auto
  relative
  z-10
">

        <div className="
          flex
          items-center
          justify-between
          mb-10
        ">

          <div>

            <h1 className="
            text-3xl
            md:text-5xl
              font-bold
              gradient-text
              mb-2
            ">
              Your Inbox 🌙
            </h1>

            <p className="
              text-gray-400
            ">
              কেউ একজন কিছু বলতে চেয়েছিল 😭
            </p>
 {
  profile && (

    <div className="
      mt-6
      glass
      rounded-[32px]
      p-6
      border
      border-white/10
      max-w-xl
    ">

      <p className="
        text-sm
        text-gray-400
        mb-4
      ">
        Your Inbox Link 🌙
      </p>

      <div className="
        flex
        flex-col
        sm:flex-row
        gap-4
      ">

        <div className="
          flex-1
          px-4
          py-3
          rounded-2xl
          bg-white/5
          border
          border-white/10
          text-purple-200
          break-all
          text-sm
        ">

          {window.location.origin}/u/{profile.username}

        </div>

        <button

          onClick={() => {

            navigator.clipboard.writeText(
              `${window.location.origin}/u/${profile.username}`
            )

            alert('Link copied 😄')
          }}

          className="
            px-6
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-purple-500
            to-pink-500
            text-sm
            font-medium
            whitespace-nowrap
          "
        >

          Copy Link

        </button>

      </div>

    </div>
  )
}

          </div>

        </div>

        {
          loading

          ? (

            <div className="
              text-gray-400
            ">
              Loading...
            </div>
          )

          : messages.length === 0

          ? (

            <div className="
              glass
              rounded-[32px]
              p-10
              text-center
              text-gray-400
            ">
              এখনও কেউ কিছু লেখেনি 😔
            </div>
          )

          : (

            <div className="
              space-y-8
            ">

              {messages.map(
                (item) => (

                  <div

                    key={item.id}

                    className="
  glass
rounded-[32px]
p-8
border
border-white/10
backdrop-blur-xl
transition-all
hover:border-pink-500/20
"
                  >
{
  !item.is_read && (

    <div className="
      mb-4
      inline-flex
      items-center
      gap-2
      rounded-full
      bg-pink-500/15
      border
      border-pink-500/20
      px-3
      py-1
      text-xs
      text-pink-300
    ">

      ● New Message

    </div>
  )
}
                    <div className="
                      inline-block
                      mb-4
                      px-4
                      py-2
                      rounded-full
                      bg-purple-500/20
                      text-purple-300
                      text-sm
                    ">
                      🌙 {item.vibe}
                    </div>

                    <p className="
                      text-xl
                        md:text-2xl
                      leading-relaxed
                      text-gray-100
                      whitespace-pre-wrap
                    ">
                      {item.message}
                    </p>

                    <div className="
  mt-6
  flex
  items-center
  justify-between
  gap-4
">

  <div className="
    text-sm
    text-gray-500
  ">
    সম্পূর্ণ anonymous 😄
  </div>

  <button

    onClick={async () => {

      const { error } =
        await supabase
          .from('messages')
          .update({
            is_public: true,
          })
          .eq('id', item.id)

      if (!error) {

        alert(
          'Shared to wall 😭🔥'
        )
      }
    }}

    className="
      px-4
      py-2
      rounded-xl
      bg-gradient-to-r
      from-purple-500
      to-pink-500
      text-sm
    "
  >

    🌙 Share to Wall

  </button>

</div>

                  </div>
                )
              )}

            </div>
          )
        }

      </div>

    </main>
  )
}