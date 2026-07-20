'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import AuthCard from '@/components/ui/AuthCard'
import { supabase } from '@/lib/supabase/client'

export default function ResetPasswordPage(){const router=useRouter();const[password,setPassword]=useState('');const[loading,setLoading]=useState(false);async function submit(event:React.FormEvent){event.preventDefault();setLoading(true);const{error}=await supabase.auth.updateUser({password});setLoading(false);if(error){toast.error(error.message);return}toast.success('নতুন পাসওয়ার্ড সংরক্ষিত হয়েছে');router.push('/login')}
return <AuthCard eyebrow="নিরাপদভাবে ফিরে আসুন" title="নতুন পাসওয়ার্ড" description="মনে রাখা সহজ, অন্যদের অনুমান করা কঠিন—এমন একটি পাসওয়ার্ড দিন।"><form onSubmit={submit} className="space-y-4"><div><label htmlFor="password" className="field-label">নতুন পাসওয়ার্ড</label><input id="password" className="field" type="password" required minLength={6} autoComplete="new-password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="কমপক্ষে ৬ অক্ষর"/></div><button disabled={loading||password.length<6} className="button-primary w-full">{loading?'সংরক্ষণ হচ্ছে…':'পাসওয়ার্ড সংরক্ষণ করুন'}</button></form></AuthCard>}
