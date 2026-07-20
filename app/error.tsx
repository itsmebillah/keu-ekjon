'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => { console.error(error) }, [error])

  return (
    <main className="min-h-dvh grid place-items-center px-4">
      <div className="glass w-full max-w-md rounded-[28px] p-6 text-center">
        <h1 className="text-2xl font-bold gradient-text">Something went wrong</h1>
        <p className="mt-3 text-gray-400">Please try loading this screen again.</p>
        <button onClick={unstable_retry} className="mt-6 min-h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 px-6 font-semibold">
          Try again
        </button>
      </div>
    </main>
  )
}
