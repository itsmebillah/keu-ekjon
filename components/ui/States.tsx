import type { ReactNode } from 'react'

export function EmptyState({ icon = '✉️', title, description, action }: { icon?: string; title: string; description: string; action?: ReactNode }) {
  return <section className="surface px-6 py-10 text-center"><div aria-hidden="true" className="text-4xl">{icon}</div><h2 className="mt-4 text-xl font-semibold">{title}</h2><p className="body-muted mx-auto mt-2 max-w-md text-sm">{description}</p>{action && <div className="mt-6">{action}</div>}</section>
}

export function LoadingCards({ count = 3 }: { count?: number }) {
  return <div aria-label="Loading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: count }).map((_, i) => <div key={i} className="surface p-5"><div className="skeleton h-6 w-28 rounded-full"/><div className="skeleton mt-6 h-4 rounded"/><div className="skeleton mt-3 h-4 w-4/5 rounded"/><div className="skeleton mt-3 h-4 w-2/3 rounded"/></div>)}</div>
}
