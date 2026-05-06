'use client'

import { useState, useEffect } from 'react'

import { useParams } from 'next/navigation'

import toast from 'react-hot-toast'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'

export default function ProfilePage() {

  const params = useParams()

  const username =
    params.username as string

  const [user, setUser] =
    useState<any>(null)

  const [message, setMessage] =
    useState('')

  const [vibe, setVibe] =
    useState('মনের কথা')

  const [loading, setLoading] =
    useState(false)

  // load user

  useEffect(() => {

    async function loadUser() {

      const { data } =
        await supabase
          .from('users')
          .select('*')
          .eq('username', username)
          .single()

      setUser(data)
    }

    loadUser()

  }, [username])

  // send message

  async function handleSend(
    e: React.FormEvent
  ) {

    e.preventDefault()

    if (!message) {

      toast.error(
        'একটা কথা লিখুন 😄'
      )

      return
    }

    if (!user) return

    try {

      setLoading(true)

      const { error } =
        await supabase
          .from('messages')
          .insert([
  {
    receiver_id:
      user.id,

    receiver_username:
      user.username,

    message,

    vibe,
  },
])

      if (error) {

        toast.error(
          error.message
        )

        return
      }

      toast.success(
        'বার্তা পৌঁছে গেছে 😭'
      )

      setMessage('')

    } catch {

      toast.error(
        'Something went wrong'
      )

    } finally {

      setLoading(false)
    }
  }

  if (!user) {

    return (

      <main className="
        min-h-screen
        flex
        items-center
        justify-center
      ">

        <div className="text-gray-400">
          Loading...
        </div>

      </main>
    )
  }

  return (

    <main className="
  relative
  min-h-screen
  overflow-hidden
  px-4
  md:px-6
  pt-28
  pb-20
">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
  w-full
  max-w-4xl
  mx-auto
  glass
  rounded-[36px]
  border
  border-white/10
  backdrop-blur-xl
  p-6
  md:p-10
  relative
  z-10
">

        {/* profile */}

        <div className="
  text-center
  mb-14
">

          <div className="
            w-28
            h-28
            rounded-full
            bg-gradient-to-r
            from-purple-500
            to-pink-500
            mx-auto
            mb-5
          " />

          <h1 className="
            text-4xl
            font-bold
            gradient-text
            mb-3
          ">
            @{user.username}
          </h1>

          <p className="
            text-gray-400
          ">
            কেউ একজন হয়ে কিছু বলুন 🌙
          </p>

        </div>

        {/* vibe buttons */}

        <div className="
          grid
          grid-cols-1
md:grid-cols-2
          gap-4
          mb-6
        ">

          {[
            'মনের কথা',
            'ক্ষমা',
            'না বলা কথা',
            'হারিয়ে যাওয়া মানুষ',
          ].map((item) => (

            <button

              key={item}

              onClick={() =>
                setVibe(item)
              }

              className={`
                p-4
                rounded-2xl
                border
                transition

                ${
                  vibe === item

                    ? `
                      border-purple-500
                      bg-purple-500/20
                    `

                    : `
                      border-white/10
                      bg-white/5
                    `
                }
              `}
            >
              {item}
            </button>
          ))}

        </div>

        {/* form */}

        <form
  onSubmit={handleSend}
  className="
    w-full
    max-w-3xl
    mx-auto
  "
>

          <textarea

            rows={7}

            value={message}

            onChange={(e) =>
              setMessage(
                e.target.value
              )
            }

            placeholder="মনের কথা লিখুন..."

            className="
  w-full
  min-h-[260px]
  rounded-[28px]
  border
  border-white/10
  bg-white/[0.03]
  backdrop-blur-xl
  px-6
  py-5
  text-lg
  leading-relaxed
  text-white
  placeholder:text-gray-500
  outline-none
  transition-all
  focus:border-pink-500/40
  focus:bg-white/[0.05]
  focus:shadow-[0_0_30px_rgba(236,72,153,0.08)]
  resize-none
"
          />

          <button

            disabled={loading}

            className="
              w-full
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-purple-500
              to-pink-500
              font-semibold
            "
          >

            {
              loading

              ? 'পাঠানো হচ্ছে...'

              : '🌙 পাঠিয়ে দিন'
            }

          </button>

        </form>

      </div>

    </main>
  )
}


