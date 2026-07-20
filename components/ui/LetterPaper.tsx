import type { ReactNode } from 'react'

export function LetterPaper({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`paper ${className}`}>{children}</div>
}

export function LetterContent({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`paper-text px-5 py-6 pl-12 sm:px-9 sm:py-8 sm:pl-16 ${className}`}>{children}</div>
}
