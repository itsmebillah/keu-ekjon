import type { ReactNode } from 'react'
import AppShell from './AppShell'

export default function AuthCard({ eyebrow, title, description, children, footer }: { eyebrow: string; title: string; description: string; children: ReactNode; footer?: ReactNode }) {
  return <AppShell narrow className="grid items-center"><section className="surface mx-auto w-full max-w-md overflow-hidden"><div className="border-b soft-divider px-5 py-6 text-center sm:px-8 sm:py-8"><p className="eyebrow">{eyebrow}</p><h1 className="mt-2 font-serif text-3xl font-bold gradient-text">{title}</h1><p className="body-muted mt-3 text-sm">{description}</p></div><div className="px-5 py-6 sm:px-8">{children}{footer && <div className="mt-6 border-t soft-divider pt-5 text-center text-sm text-gray-400">{footer}</div>}</div></section></AppShell>
}
