'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'

export default function ResetPasswordPage() {

  const router = useRouter()

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [success, setSuccess] =
    useState(false)

  async function handleUpdatePassword() {

    if (password.length < 6)
      return

    setLoading(true)

    const { error } =
      await supabase.auth.updateUser({
        password,
      })

    setLoading(false)

    if (!error) {

      setSuccess(true)

      setTimeout(() => {

        router.push('/login')

      }, 2500)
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
      overflow-hidden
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
        p-8
      ">

        <h1 className="
          text-3xl
          font-bold
          gradient-text
          text-center
          mb-3
        ">
          New Password
        </h1>

        <p className="
          text-gray-400
          text-center
          mb-8
        ">
          Set a new password
        </p>

        <input

          type="password"

          value={password}

          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }

          placeholder="
            New password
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

          onClick={handleUpdatePassword}

          disabled={
            loading ||
            password.length < 6
          }

          className="
            w-full
            py-4
            rounded-2xl
            bg-gradient-to-r
            from-purple-500
            to-pink-500
            font-medium
            disabled:opacity-50
          "
        >

          {
            loading

            ? 'Updating...'

            : 'Update Password'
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

              Password updated 😄
              Redirecting...

            </p>
          )
        }

      </div>

    </main>
  )
}