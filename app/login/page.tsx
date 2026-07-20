'use client'

import { useState } from 'react'

import { useRouter } from 'next/navigation'

import toast from 'react-hot-toast'
import Link from 'next/link'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'

export default function LoginPage() {

  const router = useRouter()

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  async function handleLogin(
    e: React.FormEvent
  ) {

    e.preventDefault()

    try {

      setLoading(true)

      const { error } =
        await supabase.auth.signInWithPassword({

          email,
          password,

        })

      if (error) {

        toast.error(
          error.message
        )

        return
      }

      toast.success(
        'Welcome back 😄'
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
      px-4 sm:px-6 pt-24 pb-8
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
        p-5 sm:p-8
        relative
        z-10
      ">

        <h1 className="
          text-3xl sm:text-4xl
          font-bold
          gradient-text
          text-center
          mb-8
        ">
          Welcome Back 🌙
        </h1>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <input
            aria-label="Email address"
            autoComplete="email"
            required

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
              min-h-12 py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
            "
          />

          <input
            aria-label="Password"
            autoComplete="current-password"
            required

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
              min-h-12 py-3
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

            {
              loading

              ? 'Logging in...'

              : 'Login 🌙'
            }

          </button>

        </form>
<div className="
  mt-5
  text-center
">

  <Link

    href="/forgot-password"

    className="
      text-sm
      text-purple-300
      hover:text-pink-300
      transition
    "
  >

    Forgot Password?

  </Link>

</div>
        <div className="
          mt-6
          text-center
          text-sm
          text-gray-400
        ">

          New here?

          <Link

            href="/signup"

            className="
              ml-2
              text-purple-300
            "
          >
            Create account
          </Link>

        </div>

      </div>

    </main>
  )
}
