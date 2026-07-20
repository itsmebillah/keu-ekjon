import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-dvh grid place-items-center px-4 text-center">
      <div>
        <p className="text-sm uppercase tracking-[.25em] text-purple-300">404</p>
        <h1 className="mt-3 text-3xl font-bold gradient-text">Page not found</h1>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-white/10 px-6">Return home</Link>
      </div>
    </main>
  )
}
