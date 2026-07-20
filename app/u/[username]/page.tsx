'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'
import type { Message, Profile } from '@/lib/types'
import toast from 'react-hot-toast'

export default function UserInboxPage() {

  const params = useParams()

  const username =
    params.username as string

  const [profile, setProfile] =
    useState<Profile | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)

  const [message, setMessage] =
    useState('')

  const [sending, setSending] =
    useState(false)

  const [success, setSuccess] =
    useState(false)
const [selectedMessage, setSelectedMessage] =
  useState<Message | null>(null)
  const [selectedVibe, setSelectedVibe] =
    useState('🌙 না বলা কথা')

  useEffect(() => {

    async function loadUser() {

      const { data } =
        await supabase

          .from('users')

          .select('*')

          .eq(
            'username',
            username
          )

          .single()

      setProfile(data)
      setProfileLoading(false)
    }

    if (username) {

      loadUser()
    }

  }, [username])

  async function sendMessage() {

    if (!message.trim())
      return

    if (!profile)
      return

    setSending(true)

    const { error } =
      await supabase

        .from('messages')

        .insert({

          receiver_id:
            profile.id,

          receiver_username:
            profile.username,

          message,

          vibe:
            selectedVibe,

          is_public: false,
        })

    setSending(false)

    if (!error) {

      setSuccess(true)

      setMessage('')

      setTimeout(() => {

        setSuccess(false)

      }, 3000)
    } else {
      toast.error(error.message)
    }
  }

  if (profileLoading) {

    return (

      <main className="
        min-h-screen
        flex
        items-center
        justify-center
        text-gray-400
      ">

Loading...
{
  selectedMessage && (

    <div className="
      fixed
      inset-0
      z-[100]
      flex
      items-center
      justify-center
      bg-black/70
      backdrop-blur-md
      px-4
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
        p-8
        shadow-2xl
      ">

        {/* top */}

        <div className="
          flex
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
            "
          >

            ← Back

          </button>

          <div className="
            text-sm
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

        {/* full text */}

        <p className="
          text-[22px]
          leading-[2.1]
          whitespace-pre-wrap
          font-serif
          tracking-wide
        ">

          {selectedMessage.message}

        </p>

      </div>

    </div>
  )
}
      </main>
    )
  }

  if (!profile) {
    return (
      <main className="min-h-dvh grid place-items-center px-4 text-center">
        <div><h1 className="text-2xl font-bold">User not found</h1><p className="mt-2 text-gray-400">This profile may have been removed.</p></div>
      </main>
    )
  }

  return (

    <main className="
      relative
      min-h-screen
      overflow-hidden
      px-4
      pt-28
      pb-24
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
        relative
        z-10
        max-w-2xl
        mx-auto
      ">

        {/* profile card */}

        <div className="
          glass
          rounded-[28px] sm:rounded-[36px]
          border
          border-white/10
          p-5 sm:p-8
          text-center
        ">

          {/* avatar */}

          <div className="
            text-7xl
            mb-5
          ">

            {profile.avatar || '👻'}

          </div>

          {/* username */}

          <h1 className="
            text-3xl sm:text-4xl break-all
            font-bold
            gradient-text
            mb-3
          ">

            @{profile.username}

          </h1>

          {/* bio */}

          {
            profile.bio && (

              <p className="
                text-gray-400
                text-lg
                leading-relaxed
                mb-8
              ">

                {profile.bio}

              </p>
            )
          }

          {/* vibe selector */}

          <div className="
            flex
            flex-wrap
            justify-center
            gap-3
            mb-8
          ">

            {
              [
                '🌙 না বলা কথা',
                '💔 মনের কথা',
                '✨ Late night thought',
                '🫣 গোপন confession',
                '🥀 হারিয়ে যাওয়া মানুষ',
              ].map((vibe) => (

                <button
                  type="button"

                  key={vibe}

                  onClick={() =>
                    setSelectedVibe(vibe)
                  }

                  className={`
                    px-4
                    min-h-11 py-2
                    rounded-2xl
                    text-sm
                    border
                    transition

                    ${
                      selectedVibe === vibe

                      ? `
                        border-pink-500
                        bg-pink-500/10
                        text-pink-300
                      `

                      : `
                        border-white/10
                        bg-white/[0.03]
                        text-gray-300
                      `
                    }
                  `}
                >

                  {vibe}

                </button>
              ))
            }

          </div>

          {/* textarea */}

          <textarea
            aria-label={`Anonymous message to ${profile.username}`}
            maxLength={2000}
onInput={(e) => {

  const target =
    e.target as HTMLTextAreaElement

  target.style.height =
    'auto'

  target.style.height =
    `${target.scrollHeight}px`
}}
            value={message}

            onChange={(e) =>
              setMessage(
                e.target.value
              )
            }

            placeholder="
              Write something anonymously...
            "

            className="
              w-full
              min-h-[140px]
                max-h-[420px]
                overflow-y-auto
              rounded-[28px]
              border
              border-white/10
              bg-white/[0.03]
              px-5
              py-5
              text-white
              placeholder:text-gray-500
              outline-none
              resize-none
              mb-6
            "
          />

          {/* send button */}

          <button

            onClick={sendMessage}

            disabled={sending}

            className="
              w-full
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-purple-500
              to-pink-500
              text-white
              font-medium
              text-lg
              transition
              hover:scale-[1.01]
              disabled:opacity-50
            "
          >

            {
              sending

              ? 'Sending...'

              : 'Send Anonymously'
            }

          </button>

          {/* success */}

          {
            success && (

              <div className="
                mt-5
                text-sm
                text-pink-300
              ">

                Message sent 😄

              </div>
            )
          }

        </div>

      </div>

    </main>
  )
}
