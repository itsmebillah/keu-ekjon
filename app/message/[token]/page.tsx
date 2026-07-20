import { notFound } from 'next/navigation'
import AppShell from '@/components/ui/AppShell'
import { LetterContent, LetterPaper } from '@/components/ui/LetterPaper'
import { createAnonServerClient } from '@/lib/supabase/server'

export default async function MessagePage({params}:{params:Promise<{token:string}>}){
  const{token}=await params
  const{data:message}=await createAnonServerClient().from('messages').select('message,vibe').eq('token',token).single()
  if(!message)notFound()
  return <AppShell narrow className="grid items-center">
    <article>
      <header className="mb-5 text-center"><p className="eyebrow">আপনার জন্য একটি গোপন চিঠি</p><h1 className="mt-2 font-serif text-3xl font-bold gradient-text sm:text-4xl">কেউ একজন কিছু বলতে চায়</h1></header>
      <LetterPaper><LetterContent className="min-h-72"><div className="mb-5 inline-flex rounded-full bg-[#7c3f68]/10 px-3 py-1 text-xs font-semibold text-[#7c3f68]">{message.vibe}</div><p className="text-lg sm:text-xl">{message.message}</p><div className="mt-8 border-t border-[#8e7255]/20 pt-4 text-right text-sm italic text-[#74675a]">— পরিচয় গোপন রাখা একজন</div></LetterContent></LetterPaper>
      <p className="mt-5 text-center text-xs leading-5 text-gray-500">এই লিংকটি ব্যক্তিগত। যাদের বিশ্বাস করেন শুধু তাদের সঙ্গেই শেয়ার করুন।</p>
    </article>
  </AppShell>
}
