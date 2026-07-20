'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'
import type { Message, UserSearchResult } from '@/lib/types'
import type { User } from '@supabase/supabase-js'

export default function WallPage() {

  const [messages, setMessages] =
    useState<Message[]>([])
    const [selectedMessage, setSelectedMessage] =
  useState<Message | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [search, setSearch] =
    useState('')

  const [users, setUsers] =
    useState<UserSearchResult[]>([])
    const [currentUser, setCurrentUser] =
  useState<User | null>(null)

const [reactedPosts, setReactedPosts] =
  useState<string[]>([])

  // load wall posts

  useEffect(() => {

    async function loadWall() {
const {
  data: authData,
} = await supabase.auth.getUser()

setCurrentUser(
  authData.user
)
      const { data } =
        await supabase
          .from('messages')
          .select('*')
          .eq('is_public', true)
          .order(
            'created_at',
            {
              ascending: false,
            }
          )

      setMessages(data || [])
      if (authData.user) {

  const { data: reactions } =
    await supabase
      .from('message_reactions')
      .select('message_id')
      .eq(
        'user_id',
        authData.user.id
      )

  setReactedPosts(

    reactions?.map(
      (r) => r.message_id
    ) || []

  )
}

      setLoading(false)
    }

    loadWall()

  }, [])

  // search users

  useEffect(() => {

    async function searchUsers() {

      if (!search.trim()) {

        setUsers([])

        return
      }

      try {

        const response =
          await fetch(
            `/api/users/search?q=${encodeURIComponent(search.trim())}`
          )

        const data =
          await response.json()

        setUsers(data)

      } catch {

        setUsers([])
      }
    }

    const timeout =
      setTimeout(
        searchUsers,
        300
      )

    return () =>
      clearTimeout(timeout)

  }, [search])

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
        max-w-7xl
        mx-auto
        relative
        z-10
      ">

        {/* hero */}

        <div className="
          text-center
          mb-14
        ">

          <h1 className="
            text-3xl sm:text-4xl
            md:text-6xl
            font-bold
            gradient-text
            mb-4
          ">
            Public Wall
          </h1>

          <p className="
            text-gray-400
            text-base
            md:text-lg
          ">
            কেউ একজন কিছু বলতে চেয়েছিল!
          </p>

          {/* search */}

          <div className="
            mt-8
            max-w-2xl
            mx-auto
            relative
          ">

            <input
              aria-label="Search users"

              type="text"

              placeholder="
                Search username...
              "

              value={search}

              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }

              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                px-5
                min-h-12 py-3
                text-white
                outline-none
                placeholder:text-gray-500
                focus:border-pink-500/30
                transition
              "
            />

            {
              users.length > 0 && (

                <div className="
                  absolute
                  left-0
                  right-0
                  top-full
                  mt-3
                  glass
                  rounded-2xl
                  border
                  border-white/10
                  overflow-hidden
                  z-50
                ">

                  {
                    users.map((user) => (

                      <Link

                        key={user.username}

                        href={`/u/${user.username}`}

                        className="
                          block
                          px-5
                          py-4
                          border-b
                          border-white/5
                          hover:bg-white/[0.04]
                          transition
                        "
                      >

                        @{user.username}

                      </Link>
                    ))
                  }

                </div>
              )
            }

          </div>

        </div>

        {/* wall posts */}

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
              text-center
              text-gray-400
            ">
              এখনও কেউ কিছু share করেনি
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
                        rounded-[32px]
                        p-5 sm:p-6
                        md:p-8
                        border
                        border-white/10
                        backdrop-blur-xl
                        hover:border-purple-500/30
                        transition-all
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
                        md:text-xl
                        break-words
                        leading-8
                        text-gray-100
                        whitespace-pre-wrap
                      ">
                        {
  item.message.length > 120

  ? (
      <>
        {item.message.slice(0, 120)}
        ...

        <button
          type="button"

          onClick={() =>
            setSelectedMessage(item)
          }

          className="
            ml-2
            min-h-11 text-pink-300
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
  mt-6
  flex
  items-center
  justify-between
  gap-4
">

  <a

    href={`/u/${item.receiver_username}`}

    target="_blank"

    rel="noopener noreferrer"

    className="
      text-sm
      text-purple-300
      hover:text-pink-300
      transition
    "
  >

    @{item.receiver_username}

  </a>

  <div className="
    flex
    items-center
    gap-2
  ">

    <button
      type="button"
      aria-label={`React to message from ${item.receiver_username ?? 'anonymous user'}`}

  onClick={async () => {

    if (!currentUser) {

      window.location.href =
        '/login'

      return
    }

    const alreadyReacted =
      reactedPosts.includes(
        item.id
      )

    if (alreadyReacted) {

      await supabase

        .from(
          'message_reactions'
        )

        .delete()

        .eq(
          'message_id',
          item.id
        )

        .eq(
          'user_id',
          currentUser.id
        )

      await supabase

        .from('messages')

        .update({
          reactions:
            Math.max(
              (
                item.reactions ||
                1
              ) - 1,
              0
            ),
        })

        .eq(
          'id',
          item.id
        )

      setReactedPosts(
        prev =>
          prev.filter(
            id =>
              id !== item.id
          )
      )

      setMessages((prev) =>
        prev.map((msg) =>

          msg.id === item.id

            ? {
                ...msg,
                reactions:
                  Math.max(
                    (
                      msg.reactions ||
                      1
                    ) - 1,
                    0
                  ),
              }

            : msg
        )
      )

    } else {

      await supabase

        .from(
          'message_reactions'
        )

        .insert([
          {
            message_id:
              item.id,

            user_id:
              currentUser.id,
          },
        ])

      await supabase

        .from('messages')

        .update({
          reactions:
            (
              item.reactions ||
              0
            ) + 1,
        })

        .eq(
          'id',
          item.id
        )

      setReactedPosts(
        prev => [
          ...prev,
          item.id,
        ]
      )

      setMessages((prev) =>
        prev.map((msg) =>

          msg.id === item.id

            ? {
                ...msg,
                reactions:
                  (
                    msg.reactions ||
                    0
                  ) + 1,
              }

            : msg
        )
      )
    }
  }}

  className={`
    min-h-11 px-4 py-2
    rounded-full
    border
    text-sm
    transition

    ${
      reactedPosts.includes(
        item.id
      )

      ? `
        bg-pink-500/20
        border-pink-500/30
        text-pink-300
      `

      : `
        bg-white/[0.04]
        border-white/10
      `
    }
  `}
>

  ♥ {item.reactions || 0}

</button>
    <div className="
      text-sm
      text-gray-500
    ">
      anonymous
    </div>

  </div>

</div>     </div>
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
      bg-black/70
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
  border-[#d8c7a0]
  bg-[#fffaf0]
  text-[#3b2f1e]
  p-5 sm:p-8
  shadow-2xl
">

  {/* close */}

  <button
    type="button"
    aria-label="Close message"

    onClick={() =>
      setSelectedMessage(null)
    }

    className="
      sticky
      top-0
      ml-auto
      mb-6
      flex
      items-center
      justify-center
      w-10
      h-10
      rounded-full
      bg-black/5
      text-lg
      hover:bg-black/10
      transition
    "
  >

    ✕

  </button>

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

  {/* notebook line */}

  <div className="
    border-l-4
    border-red-300
    pl-6
  ">

    <p className="
      text-[22px]
      leading-[2.3]
      whitespace-pre-wrap
      font-serif
      tracking-wide
    ">

      {selectedMessage.message}

    </p>

  </div>

</div>   </div>
  )
}
    </main>
  )
}
