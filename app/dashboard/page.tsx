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

  const [bio, setBio] =
    useState('')

  const [avatar, setAvatar] =
    useState('👻')

  useEffect(() => {

    async function loadDashboard() {

      const {
        data: authData,
      } = await supabase.auth.getUser()

      const user =
        authData.user

      if (!user) {

        router.push('/login')

        return
      }

      // profile

      const { data: profileData } =
        await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()

      setProfile(profileData)

      if (profileData) {

        setBio(
          profileData.bio || ''
        )

        setAvatar(
          profileData.avatar || '👻'
        )
      }

      // messages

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

      // mark as read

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

    loadDashboard()

  }, [router])

  return (

    <main className="
      relative
      min-h-screen
      overflow-hidden
      px-4
      md:px-6
      pt-28
      pb-24
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
        max-w-5xl
        mx-auto
        relative
        z-10
      ">

        {/* top profile section */}

        <div className="
          glass
          rounded-[36px]
          border
          border-white/10
          p-6
          md:p-8
          mb-10
        ">

          <div className="
            flex
            flex-col
            md:flex-row
            items-start
            md:items-center
            justify-between
            gap-8
          ">

            {/* left */}

            <div className="
              flex
              items-start
              gap-5
            ">

              {/* avatar */}

              <div className="
                text-6xl
                shrink-0
              ">
                {avatar}
              </div>

              {/* user info */}

              <div>

                <h1 className="
                  text-3xl
                  md:text-4xl
                  font-bold
                  gradient-text
                  mb-2
                ">
                  @{profile?.username}
                </h1>

                <p className="
                  text-gray-400
                  text-sm
                  mb-4
                ">
                  Your anonymous inbox
                </p>

                {/* bio input */}

                <input

                  type="text"

                  value={bio}

                  onChange={(e) =>
                    setBio(
                      e.target.value
                    )
                  }

                  placeholder="
                    Add a public bio...
                  "

                  className="
                    w-full
                    md:w-[320px]
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-4
                    py-3
                    text-sm
                    text-white
                    placeholder:text-gray-500
                    outline-none
                  "
                />

              </div>

            </div>

            {/* right */}

<div className="
  w-full
  md:w-[340px]
  mt-6
">

  {/* profile link */}

  <div className="
    px-4
    py-4
    rounded-2xl
    bg-white/[0.04]
    border
    border-white/10
    text-purple-200
    text-sm
    break-all
    mb-4
  ">

    {window.location.origin}/u/{profile?.username}

  </div>

  {/* buttons */}

  <div className="
    flex
    flex-wrap
    gap-3
  ">

    <button

      onClick={() => {

        navigator.clipboard.writeText(
          `${window.location.origin}/u/${profile?.username}`
        )

        alert(
          'Link copied 😄'
        )
      }}

      className="
        flex-1
        px-5
        py-3
        rounded-2xl
        bg-gradient-to-r
        from-purple-500
        to-pink-500
        text-sm
        font-medium
      "
    >

      Copy Link

    </button>

    <button

      onClick={async () => {

        const {
          data: authData,
        } = await supabase
          .auth
          .getUser()

        if (!authData.user)
          return

        await supabase

          .from('users')

          .update({
            bio,
            avatar,
          })

          .eq(
            'id',
            authData.user.id
          )

        alert(
          'Profile updated 😄'
        )
      }}

      className="
        flex-1
        px-5
        py-3
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        text-sm
      "
    >

      Save

    </button>

  </div>

</div>

              
          </div>

          {/* avatar picker */}

          <div className="
            mt-8
            flex
            flex-wrap
            gap-3
          ">

            {
              [
                '👻',
                '😶',
                '🖤',
                '🫣',
                '🐼',
                '🎭',
                '🌸',
                '✨',
                '🐈',
                '🕊️',
              ].map((emoji) => (

                <button

                  key={emoji}

                  onClick={() =>
                    setAvatar(emoji)
                  }

                  className={`
                    text-2xl
                    p-3
                    rounded-2xl
                    border
                    transition

                    ${
                      avatar === emoji

                      ? `
                        border-pink-500
                        bg-pink-500/10
                      `

                      : `
                        border-white/10
                        bg-white/[0.03]
                      `
                    }
                  `}
                >

                  {emoji}

                </button>
              ))
            }

          </div>

        </div>

        {/* messages */}

        {
          loading

          ? (

            <div className="
              text-center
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

              {
                messages.map(
                  (item) => (

                    <div

                      key={item.id}

                      className="
                        glass
                        rounded-[32px]
                        p-6
                        md:p-8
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
                        {item.vibe}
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
                          anonymous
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
                                'Shared to wall 😄'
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

                          Share to Wall

                        </button>

                      </div>

                    </div>
                  )
                )
              }

            </div>
          )
        }

      </div>

    </main>
  )
}