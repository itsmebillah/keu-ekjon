'use client'

import { useEffect, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import toast from 'react-hot-toast'
import { haptic } from '@/lib/haptics'

export default function AppExperience({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    const tactile = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest('button:not(:disabled),a[href]')) haptic('selection')
    }
    const online = () => toast.success('ইন্টারনেট সংযোগ ফিরে এসেছে')
    const offline = () => toast('আপনি এখন অফলাইনে', { icon: '◌' })
    document.addEventListener('pointerdown', tactile, { passive: true })
    window.addEventListener('online', online)
    window.addEventListener('offline', offline)
    return () => {
      document.removeEventListener('pointerdown', tactile)
      window.removeEventListener('online', online)
      window.removeEventListener('offline', offline)
    }
  }, [])

  return <div key={pathname} className="page-transition">{children}</div>
}
