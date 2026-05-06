'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { nanoid } from 'nanoid'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'

export default function SignupPage() {

  const router = useRouter()

  const [username, setUsername] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  async function handleSignup(
    e: React.FormEvent
  ) {

    e.preventDefault()

    if (
      !username ||
      !email ||
      !password
    ) {

      toast.error(
        'সব তথ্য পূরণ করুন 😄'
      )

      return
    }

    try {

      setLoading(true)

      // signup auth

      const {
        data,
        error,
      } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {

        toast.error(error.message)

        return
      }

      // create profile

      const uid =
        nanoid(8).toUpperCase()

      const { error: profileError } =
        await supabase
          .from('users')
          .insert([
            {
              id: data.user?.id,
              username,
              email,
              uid,
            },
          ])

      if (profileError) {

        toast.error(
          profileError.message
        )

        return
      }

      toast.success(
        'Account created 😄'
      )

      router.push('/dashboard')

    } catch {

      toast.error(
        'Something went wrong'
      )

    } finally {

      setLoading(false)
    }
  }

  return (

    <main className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      overflow-hidden
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
        w-full
        max-w-md
        glass
        rounded-[32px]
        p-8
        relative
        z-10
      ">

        <h1 className="
          text-4xl
          font-bold
          gradient-text
          text-center
          mb-8
        ">
          Join Keu Ekjon 🌙
        </h1>

        <form
          onSubmit={handleSignup}
          className="space-y-5"
        >

          <input

            type="text"

            placeholder="Username"

            value={username}

            onChange={(e) =>
              setUsername(
                e.target.value
              )
            }

            className="
              w-full
              px-5
              py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
            "
          />

          <input

            type="email"

            placeholder="Email"

            value={email}

            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }

            className="
              w-full
              px-5
              py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
            "
          />

          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }

            className="
              w-full
              px-5
              py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
            "
          />

          <button

            disabled={loading}

            className="
              w-full
              py-4
              rounded-xl
              bg-gradient-to-r
              from-purple-500
              to-pink-500
              font-semibold
            "
          >

            {loading
              ? 'Creating...'
              : 'Create Account'}

          </button>

        </form>

      </div>

    </main>
  )
}