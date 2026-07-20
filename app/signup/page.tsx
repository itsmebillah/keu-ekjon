'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { nanoid } from 'nanoid'
import AuthCard from '@/components/ui/AuthCard'
import { supabase } from '@/lib/supabase/client'

export default function SignupPage() {
  const router = useRouter()
  const [username, setUsername] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [loading, setLoading] = useState(false)
  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!/^[a-zA-Z0-9_]{3,30}$/.test(username)) { toast.error('Username-এ ৩–৩০টি ইংরেজি অক্ষর, সংখ্যা বা _ ব্যবহার করুন।'); return }
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) { toast.error(error.message); return }
      const { error: profileError } = await supabase.from('users').insert([{ id: data.user?.id, username: username.toLowerCase(), email, uid: nanoid(8).toUpperCase() }])
      if (profileError) { toast.error(profileError.message); return }
      toast.success('আপনার চিঠির পাতা তৈরি হয়েছে')
      router.push('/dashboard'); router.refresh()
    } catch { toast.error('পাতা তৈরি করা যায়নি। আবার চেষ্টা করুন।') } finally { setLoading(false) }
  }
  return <AuthCard eyebrow="একটি শান্ত ঠিকানা" title="নিজের পাতা তৈরি করুন" description="একটি লিংক—যেখানে প্রিয় মানুষরা না বলা কথা লিখতে পারবে।" footer={<>আগেই পাতা আছে? <Link href="/login" className="ml-1 text-[#e3b1ce]">প্রবেশ করুন</Link></>}>
    <form onSubmit={submit} className="space-y-4">
      <div><label htmlFor="username" className="field-label">Username</label><input id="username" className="field" required minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value.replace(/\s/g,''))} placeholder="your_name"/><p className="mt-2 text-xs text-gray-500">এই নামটিই আপনার শেয়ার করার লিংকে থাকবে।</p></div>
      <div><label htmlFor="email" className="field-label">ইমেইল</label><input id="email" className="field" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"/></div>
      <div><label htmlFor="password" className="field-label">পাসওয়ার্ড</label><input id="password" className="field" type="password" required minLength={6} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="কমপক্ষে ৬ অক্ষর"/></div>
      <button disabled={loading} className="button-primary w-full">{loading ? 'তৈরি হচ্ছে…' : 'আমার পাতা তৈরি করুন'}</button>
    </form>
  </AuthCard>
}
