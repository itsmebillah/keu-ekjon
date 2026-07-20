import type { ReactNode } from 'react'
import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

export default function AppShell({ children, narrow = false, className = '' }: { children: ReactNode; narrow?: boolean; className?: string }) {
  return (
    <main className={`app-page ${className}`}>
      <AuroraBackground />
      <FloatingStars />
      <Header />
      <div className={narrow ? 'page-container-narrow' : 'page-container'}>{children}</div>
    </main>
  )
}
