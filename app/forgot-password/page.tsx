'use client'
import { useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import AuthCard from '@/components/ui/AuthCard'
import { supabase } from '@/lib/supabase/client'

export default function ForgotPasswordPage() {
  const [email,setEmail]=useState(''); const [loading,setLoading]=useState(false); const [success,setSuccess]=useState(false)
  async function submit(event:React.FormEvent){event.preventDefault();setLoading(true);const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}/reset-password`});setLoading(false);if(error){toast.error(error.message);return}setSuccess(true)}
  return <AuthCard eyebrow="ফিরে আসার পথ" title="পাসওয়ার্ড ভুলে গেছেন?" description="আপনার ইমেইলে একটি নিরাপদ পুনরুদ্ধার লিংক পাঠাব।" footer={<Link href="/login" className="text-[#e3b1ce]">প্রবেশ পাতায় ফিরে যান</Link>}>
    {success?<div role="status" className="rounded-2xl border border-[#c69b59]/25 bg-[#c69b59]/10 p-5 text-center"><div className="text-3xl">✉️</div><p className="mt-3 font-semibold">ইমেইল দেখুন</p><p className="body-muted mt-2 text-sm">পুনরুদ্ধার লিংক পাঠানো হয়েছে। Spam folder-ও দেখে নিন।</p></div>:<form onSubmit={submit} className="space-y-4"><div><label htmlFor="email" className="field-label">ইমেইল</label><input id="email" className="field" type="email" required autoComplete="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com"/></div><button disabled={loading} className="button-primary w-full">{loading?'পাঠানো হচ্ছে…':'পুনরুদ্ধার লিংক পাঠান'}</button></form>}
  </AuthCard>
}
