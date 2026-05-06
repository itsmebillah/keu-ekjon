'use client'

import Link from 'next/link'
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
      px-4
      py-5
    ">

      <div className="
        max-w-6xl
        mx-auto
        flex
        items-center
      ">

        {/* logo */}

        {
          pathname !== '/dashboard' && (

            <Link

              href="/"

              className="
                text-2xl
                font-bold
                gradient-text
                tracking-wide
              "
            >

              কেউ একজন

            </Link>
          )
        }

        {/* nav */}

        <div className="
          ml-auto
          flex
          items-center
          gap-2
          flex-wrap
        ">

          <Link

            href="/wall"

            className="
              px-4
              py-2
              rounded-full
              bg-white/5
              border
              border-white/10
              text-sm
              backdrop-blur-xl
            "
          >

            Wall

          </Link>

          {
            user && (

              <Link

                href="/dashboard"

                className="
                  px-4
                  py-2
                  rounded-full
                  bg-white/5
                  border
                  border-white/10
                  text-sm
                  backdrop-blur-xl
                "
              >

                Dashboard

              </Link>
            )
          }

          {
            user

            ? (

              <button

                onClick={handleLogout}

                className="
                  px-4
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
            )

            : (

              <Link

                href="/login"

                className="
                  px-4
                  py-2
                  rounded-full
                  bg-gradient-to-r
                  from-purple-500
                  to-pink-500
                  text-sm
                "
              >

                Login

              </Link>
            )
          }

        </div>

      </div>

    </header>
  )
}