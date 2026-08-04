'use client'

import { useEffect, useState } from 'react'
import { IconEnvelope } from '@/components/ui/Icons'

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export default function PwaManager() {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null)
  const [dismissed, setDismissed] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem('pwa-prompt-dismissed') === 'true'
  )
  const [isIOS] = useState(
    () => typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent)
  )
  const [isStandalone] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        ('standalone' in navigator &&
          (navigator as Navigator & { standalone?: boolean }).standalone === true))
  )

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/', updateViaCache: 'none' })
        .then(async (registration) => {
          if ('Notification' in window && Notification.permission === 'granted') {
            const subscription = await registration.pushManager?.getSubscription()
            if (subscription) {
              await fetch('/api/push/subscription', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(subscription),
              })
            }
          }
        })
        .catch(() => undefined)
    }

    const capturePrompt = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as InstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', capturePrompt)
    return () => window.removeEventListener('beforeinstallprompt', capturePrompt)
  }, [])

  if (dismissed || isStandalone || (!installEvent && !isIOS)) return null

  const dismiss = () => {
    localStorage.setItem('pwa-prompt-dismissed', 'true')
    setDismissed(true)
  }

  const install = async () => {
    if (!installEvent) return
    await installEvent.prompt()
    await installEvent.userChoice
    setInstallEvent(null)
  }

  return (
    <aside
      aria-label="কেউ একজন ইনস্টল করুন"
      className="fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[120] mx-auto max-w-md rounded-2xl border border-[#c69b59]/30 bg-[#12111c]/96 p-4 shadow-2xl backdrop-blur-xl md:bottom-[max(.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#c69b59]/30 bg-[#fffaf0] text-[#7c3f68] shadow-md"
        >
          <IconEnvelope size={20} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="font-serif font-bold text-[#f8f1e7]">কেউ একজন ইনস্টল করুন</p>
          <p className="mt-1 text-xs leading-5 text-gray-300">
            {isIOS
              ? 'Safari-র Share মেনু থেকে “Add to Home Screen” চাপুন।'
              : 'অ্যাপ স্টোর ছাড়া ফোনের হোম স্ক্রিন থেকে সরাসরি চিঠি লিখুন।'}
          </p>

          <div className="mt-3 flex gap-2">
            {installEvent && (
              <button
                type="button"
                onClick={install}
                className="button-primary !min-h-10 !rounded-xl !px-4 text-xs font-bold"
              >
                ইনস্টল করুন
              </button>
            )}
            <button
              type="button"
              onClick={dismiss}
              className="min-h-10 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold text-gray-300 hover:bg-white/10"
            >
              এখন নয়
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
