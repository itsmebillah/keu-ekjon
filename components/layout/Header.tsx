'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import type { User } from '@supabase/supabase-js'

import { supabase } from '@/lib/supabase/client'

export default function Header() {

  const pathname =
    usePathname()

  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {

    async function loadUser() {

      const {
        data,
      } = await supabase.auth.getUser()

      setUser(data.user)
    }

    void loadUser()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()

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
      px-3 sm:px-4
      pt-[max(0.75rem,env(safe-area-inset-top))]
      pb-3
      bg-slate-950/75
      backdrop-blur-xl
      border-b border-white/5
    ">

      <div className="
        max-w-6xl
        mx-auto
        flex
        items-center gap-2
      ">

        {/* logo */}

        {
          pathname !== '/dashboard' && (

            <Link

              href="/"

              className="
                text-lg sm:text-2xl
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
          gap-1.5 sm:gap-2
        ">

          <Link

            href="/wall"

            className="
              min-h-11 px-3 sm:px-4 py-2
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
                  min-h-11 px-3 sm:px-4 py-2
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
                  min-h-11 px-3 sm:px-4 py-2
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
                  min-h-11 px-3 sm:px-4 py-2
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
