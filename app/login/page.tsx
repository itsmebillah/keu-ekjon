'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import AuthCard from '@/components/ui/AuthCard'
import { supabase } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault(); setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) { toast.error(error.message); return }
      toast.success('আবার স্বাগতম')
      router.push('/dashboard'); router.refresh()
    } catch { toast.error('প্রবেশ করা যায়নি। আবার চেষ্টা করুন।') } finally { setLoading(false) }
  }

  return <AuthCard eyebrow="আপনার ব্যক্তিগত জায়গা" title="আবার স্বাগতম" description="আপনার জন্য অপেক্ষা করা চিঠিগুলো খুলুন।" footer={<>নতুন এখানে? <Link href="/signup" className="ml-1 text-[#e3b1ce]">নিজের পাতা তৈরি করুন</Link></>}>
    <form onSubmit={handleLogin} className="space-y-4">
      <div><label htmlFor="email" className="field-label">ইমেইল</label><input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" placeholder="you@example.com" /></div>
      <div><div className="flex items-center justify-between"><label htmlFor="password" className="field-label">পাসওয়ার্ড</label><Link href="/forgot-password" className="mb-2 text-xs text-[#d8a9c5]">ভুলে গেছেন?</Link></div><input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field" placeholder="আপনার পাসওয়ার্ড" /></div>
      <button disabled={loading} className="button-primary w-full">{loading ? 'প্রবেশ করা হচ্ছে…' : 'আমার চিঠি খুলুন'}</button>
    </form>
  </AuthCard>
}
