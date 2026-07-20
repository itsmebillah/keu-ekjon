'use client'

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { haptic } from '@/lib/haptics'

function decodeKey(value: string) {
  const padding = '='.repeat((4 - value.length % 4) % 4)
  const raw = atob((value + padding).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from([...raw].map((char) => char.charCodeAt(0)))
}

export default function PushToggle() {
  const [supported] = useState(() => typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window)
  const [configured, setConfigured] = useState(false)
  const [publicKey, setPublicKey] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!supported) return
    void Promise.all([
      fetch('/api/push/config').then((response) => response.json()),
      navigator.serviceWorker.ready.then((registration) => registration.pushManager.getSubscription()),
    ]).then(([config, subscription]) => {
      setConfigured(Boolean(config.enabled))
      setPublicKey(config.publicKey)
      setSubscribed(Boolean(subscription))
    })
  }, [supported])

  async function enable() {
    if (!publicKey) return
    setBusy(true)
    try {
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') { toast.error('নোটিফিকেশন অনুমতি দেওয়া হয়নি'); return }
      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(publicKey) })
      const response = await fetch('/api/push/subscription', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(subscription) })
      if (!response.ok) throw new Error()
      setSubscribed(true); haptic('success'); toast.success('নতুন চিঠির খবর জানানো হবে')
    } catch { toast.error('নোটিফিকেশন চালু করা যায়নি') } finally { setBusy(false) }
  }

  async function disable() {
    setBusy(true)
    try {
      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.getSubscription()
      if (subscription) {
        await fetch('/api/push/subscription', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: subscription.endpoint }) })
        await subscription.unsubscribe()
      }
      setSubscribed(false); toast.success('নোটিফিকেশন বন্ধ হয়েছে')
    } catch { toast.error('এখন বন্ধ করা যায়নি') } finally { setBusy(false) }
  }

  if (!supported) return <p className="body-muted text-sm">এই ব্রাউজারে push notification সমর্থিত নয়। iPhone-এ আগে অ্যাপটি Home Screen-এ যোগ করুন।</p>
  if (!configured) return <p className="body-muted text-sm">Push delivery এখনও production credentials-এর অপেক্ষায় আছে। In-app খবর চালু থাকবে।</p>
  return <div className="flex items-center justify-between gap-4"><div><p className="font-semibold">নতুন চিঠির খবর</p><p className="mt-1 text-xs leading-5 text-gray-500">শুধু নতুন চিঠি এলে শান্ত একটি notification।</p></div><button type="button" disabled={busy} onClick={subscribed ? disable : enable} aria-pressed={subscribed} className={subscribed ? 'button-secondary shrink-0 text-sm' : 'button-primary shrink-0 text-sm'}>{busy ? '…' : subscribed ? 'বন্ধ করুন' : 'চালু করুন'}</button></div>
}
