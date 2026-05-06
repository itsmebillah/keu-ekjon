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

      setLoading(false)
    }

    loadDashboard()

  }, [router])

  return (

    <main className="
      relative
      min-h-screen
      overflow-hidden
      px-4 md:px-8 lg:px-12
      pt-28
      pb-24
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
        relative
        z-10
        max-w-7xl
        mx-auto
      ">

        {/* profile card */}

        <div className="
          glass
          rounded-[36px]
          w-full
          border
          border-white/10
          p-8
          text-center
          mb-10
        ">

          {/* avatar */}

          <div className="
            text-7xl
            mb-5
          ">
            {avatar}
          </div>

          {/* username */}

          <h1 className="
            text-4xl
            font-bold
            gradient-text
            mb-3
          ">
            @{profile?.username}
          </h1>

          {/* bio */}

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
              w-109
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              px-5
              py-4
              text-center
              text-white
              placeholder:text-gray-500
              outline-none
              mt-6
              mb-6
            "
          />

          {/* profile link */}

          <div className="
            px-5
            py-4
            rounded-2xl
            bg-white/[0.04]
            border
            border-white/10
            text-purple-200
            text-sm
            break-all
            mb-5
          ">

            {typeof window !== 'undefined'
  ? window.location.origin
  : ''}/u/{profile?.username}

          </div>

          {/* buttons */}

          <div className="
            flex
            flex-wrap
            justify-center
            gap-3
            mb-6
          ">

            <button

              onClick={() => {

                navigator.clipboard.writeText(
                  `${typeof window !== 'undefined'
  ? window.location.origin
  : ''}/u/${profile?.username}`
                )

                alert(
                  'Link copied 😄'
                )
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
                setProfile({
  ...profile,
  bio,
  avatar,
})
              }}

              className="
                px-6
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

          {/* avatar picker */}

          <div className="
            flex
            flex-warp
            justify-center
            gap-2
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
              w-full
              text-center
              text-gray-400
            ">
              এখনও কেউ কিছু লেখেনি 😔
            </div>
          )

          : (

            <div className="
              space-y-6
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
                        border
                        border-white/10
                      "
                    >

                      <div className="
                        inline-block
                        mb-4
                        px-4 md:px-8 lg:px-12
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
                        leading-relaxed
                        text-gray-100
                        whitespace-pre-wrap
                        mb-6
                      ">
                        {item.message}
                      </p>

                      <div className="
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

                            await supabase

                              .from('messages')

                              .update({
                                is_public: true,
                              })

                              .eq(
                                'id',
                                item.id
                              )

                            alert(
                              'Shared to wall 😄'
                            )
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