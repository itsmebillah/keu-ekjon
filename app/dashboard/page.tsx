'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'
import type { Message, Profile } from '@/lib/types'
import toast from 'react-hot-toast'

export default function DashboardPage() {

  const router = useRouter()

  const [messages, setMessages] =
    useState<Message[]>([])
const unreadCount =

  messages.filter(
    (msg) => !msg.is_read
  ).length
  const [loading, setLoading] =
    useState(true)

  const [profile, setProfile] =
    useState<Profile | null>(null)

  const [bio, setBio] =
    useState('')

  const [avatar, setAvatar] =
    useState('👻')
const [selectedMessage, setSelectedMessage] =
  useState<Message | null>(null)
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
          rounded-[28px] sm:rounded-[36px]
          w-full
          border
          border-white/10
          p-5 sm:p-8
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

          <div className="
  flex
  items-center
  justify-center
  gap-3
  mb-3
">

  <h1 className="
    text-2xl sm:text-4xl break-all
    font-bold
    gradient-text
  ">

    @{profile?.username}

  </h1>

  {
    unreadCount > 0 && (

      <div className="
        inline-flex
        items-center
        justify-center
        min-w-[34px]
        h-[34px]
        px-3
        rounded-full
        bg-pink-500
        text-sm
        font-bold
        text-white
      ">

        {unreadCount}

      </div>
    )
  }

</div>

          {/* bio */}

          <input

            type="text"

            value={bio}

            onChange={(e) =>
              setBio(
                e.target.value
              )
            }

            aria-label="Public bio"
            maxLength={160}
            placeholder="Add a public bio..."

            className="
              w-full max-w-md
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

                toast.success('Link copied 😄')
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

                const { error } = await supabase

                  .from('users')

                  .update({
                    bio,
                    avatar,
                  })

                  .eq(
                    'id',
                    authData.user.id
                  )

                if (error) { toast.error(error.message); return }
                toast.success('Profile updated 😄')
                if (profile) setProfile({ ...profile, bio, avatar })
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
            flex-wrap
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
                    min-w-12 min-h-12 p-2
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
              grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-3
gap-6
            ">

              {
                messages.map(
                  (item) => (

                    <div

                      key={item.id}

                      className="
                        glass
                        rounded-[24px] sm:rounded-[32px]
                        p-5 sm:p-6
                        border
                        border-white/10
                      "
                    >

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
  text-lg
  leading-8
  text-gray-100
  whitespace-pre-wrap
  mb-6
">

  {
    item.message.length > 120

    ? (
        <>
          {item.message.slice(0, 120)}
          ...

          <button

            onClick={async () => {

              setSelectedMessage(item)

              if (!item.is_read) {

                await supabase

                  .from('messages')

                  .update({
                    is_read: true,
                  })

                  .eq(
                    'id',
                    item.id
                  )

                setMessages((prev) =>

                  prev.map((msg) =>

                    msg.id === item.id

                    ? {
                        ...msg,
                        is_read: true,
                      }

                    : msg
                  )
                )
              }
            }}

            className="
              ml-2
              text-pink-300
              hover:text-pink-200
            "
          >

            Read more

          </button>
        </>
      )

    : item.message
  }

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

                            toast.success('Shared to wall 😄')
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
{
  selectedMessage && (

    <div className="
      fixed
      inset-0
      z-[100]
      flex
      items-center
      justify-center
      bg-black/60
      backdrop-blur-md
      px-3 sm:px-4
    ">

      <div className="
  relative
  w-full
  max-w-2xl
  max-h-[90vh]
  overflow-y-auto
  rounded-[36px]
  border
  border-[#d9c8a2]
  bg-[#fffaf0]
  text-[#3b2f1e]
  p-4 sm:p-8
  shadow-2xl
">

  {/* top bar */}

  <div className="
    flex flex-wrap gap-3
    items-center
    justify-between
    mb-8
  ">

    <button

      onClick={() =>
        setSelectedMessage(null)
      }

      className="
        px-4
        py-2
        rounded-full
        bg-black/5
        text-sm
        hover:bg-black/10
        transition
      "
    >

      ← Back

    </button>

    <div className="
      text-xs sm:text-sm
      opacity-60
    ">

      someone wrote this 🌙

    </div>

  </div>

  {/* vibe */}

  <div className="
    inline-block
    mb-6
    px-4
    py-2
    rounded-full
    bg-black/5
    text-sm
  ">

    {selectedMessage.vibe}

  </div>

  {/* notebook paper */}

  <div

  className="
    relative
    overflow-hidden
    rounded-[28px]
    border
    border-[#d6c7a4]
    bg-[#f8f1df]
    shadow-[0_20px_60px_rgba(0,0,0,0.25)]
  "

>

  {/* paper texture */}

  <div className="
    absolute
    inset-0
    opacity-[0.12]
    bg-[radial-gradient(#000_0.6px,transparent_0.6px)]
    bg-[size:16px_16px]
    pointer-events-none
  " />

  {/* notebook lines */}

  <div className="
    absolute
    inset-0
    opacity-20
    bg-[linear-gradient(to_bottom,transparent_39px,#bdbdbd_40px)]
    bg-[length:100%_40px]
    pointer-events-none
  " />

  {/* red margin */}

  <div className="
    absolute
    left-6 sm:left-10
    top-0
    bottom-0
    border-l-2
    border-red-400/50
  " />

  {/* content */}

  <div className="
    relative
    z-10
    pl-10 pr-5 sm:px-16
    py-8 sm:py-12
  ">

    <p className="
      text-lg sm:text-[22px]
      leading-[40px]
      whitespace-pre-wrap
      font-serif
      tracking-wide
      text-[#3d3123]
    ">

      {selectedMessage.message}

    </p>

  </div>

</div>
</div>   </div>
  )
}
    </main>
  )
}
