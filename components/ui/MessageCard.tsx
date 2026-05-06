'use client'

import { useState } from 'react'

interface MessageCardProps {
  id: string
  vibe: string
  text: string
  reactions?: number
}

export default function MessageCard({
  id,
  vibe,
  text,
  reactions = 0,
}: MessageCardProps) {
  const [count, setCount] =
    useState(reactions)

  const [loading, setLoading] =
    useState(false)

  async function handleReact() {
    try {
      setLoading(true)

      setCount((prev) => prev + 1)

      await fetch('/api/messages/react', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          id,
        }),
      })
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="
        glass
        rounded-3xl
        p-6
        transition-all
        duration-300
        hover:scale-[1.01]
        hover:border-purple-500/30
        border border-white/10
      "
    >
      <div className="text-3xl mb-4">
        {vibe}
      </div>

      <p className="text-gray-200 leading-relaxed text-lg">
        {text}
      </p>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-400">
        <span>কেউ একজন</span>

        <button
          disabled={loading}
          onClick={handleReact}
          className="
            hover:scale-110
            transition-all
            duration-200
          "
        >
          ❤️ {count}
        </button>
      </div>
    </div>
  )
}