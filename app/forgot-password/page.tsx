'use client'

import { useState } from 'react'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function ForgotPasswordPage() {

  const [email, setEmail] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [success, setSuccess] =
    useState(false)

  async function handleReset() {

    if (!email)
      return

    setLoading(true)

    const { error } =
      await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo:
            `${window.location.origin}/reset-password`,
        }
      )

    setLoading(false)

    if (!error) {

      setSuccess(true)
    } else {
      toast.error(error.message)
    }
  }

  return (

    <main className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      px-4
      overflow-hidden pt-24 pb-8
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
        relative
        z-10
        w-full
        max-w-md
        glass
        rounded-[32px]
        p-5 sm:p-8
      ">

        <h1 className="
          text-3xl
          font-bold
          gradient-text
          text-center
          mb-3
        ">
          Reset Password
        </h1>

        <p className="
          text-gray-400
          text-center
          mb-8
        ">
          Enter your email address
        </p>

        <input
          aria-label="Email address"
          autoComplete="email"
          required

          type="email"

          value={email}

          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }

          placeholder="
            Your email
          "

          className="
            w-full
            px-5
            py-4
            rounded-2xl
            bg-white/[0.03]
            border
            border-white/10
            outline-none
            mb-5
          "
        />

        <button

          onClick={handleReset}

          disabled={loading}

          className="
            w-full
            py-4
            rounded-2xl
            bg-gradient-to-r
            from-purple-500
            to-pink-500
            font-medium
          "
        >

          {
            loading

            ? 'Sending...'

            : 'Send Reset Link'
          }

        </button>

        {
          success && (

            <p className="
              text-center
              text-pink-300
              text-sm
              mt-5
            ">

              Reset email sent 😄

            </p>
          )
        }

      </div>

    </main>
  )
}
