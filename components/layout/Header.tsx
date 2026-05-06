'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

import { supabase } from '@/lib/supabase/client'

export default function Header() {
const pathname =
  usePathname()
  const [user, setUser] =
    useState<any>(null)

  useEffect(() => {

    async function loadUser() {

      const {
        data,
      } = await supabase.auth.getUser()

      setUser(data.user)
    }

    loadUser()

  }, [])

  async function handleLogout() {

    await supabase.auth.signOut()

    window.location.href = '/'
  }

  return (

    <header className="
      fixed
      top-0
      left-0
      right-0
      z-50
      px-6
      py-5
    ">

      <div className="
        max-w-6xl
        mx-auto
        flex
        items-center
        justify-between
      ">

        {/* logo */}

        {
  pathname !== '/dashboard' && (

    <a

      href="/"

      className="
        text-xl
        sm:text-2xl
        font-bold
        gradient-text
        tracking-wide
      "
    >
      কেউ একজন
    </a>

  )
}

        {/* nav */}

        <div className="
          flex
          items-center
          gap-3
        ">

          <a

            href="/wall"

            className="
              px-5
              py-2
              rounded-full
              bg-white/5
              border
              border-white/10
              text-sm
            "
          >
            Wall
          </a>

          {
            user

            ? (

              <>

                <a

                  href="/dashboard"

                  className="
                    px-5
                    py-2
                    rounded-full
                    bg-white/5
                    border
                    border-white/10
                    text-sm
                  "
                >
                  Dashboard
                </a>

                <button

                  onClick={handleLogout}

                  className="
                    px-5
                    py-2
                    rounded-full
                    bg-gradient-to-r
                    from-purple-500
                    to-pink-500
                    text-sm
                  "
                >
                  Logout
                </button>

              </>

            )

            : (

              <a

                href="/login"

                className="
                  px-5
                  py-2
                  rounded-full
                  bg-gradient-to-r
                  from-purple-500
                  to-pink-500
                  text-sm
                "
              >
                Login
              </a>

            )
          }

        </div>

      </div>

    </header>
  )
}