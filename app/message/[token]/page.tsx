import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

import { supabase } from '@/lib/supabase/client'

interface MessagePageProps {
  params: Promise<{
    token: string
  }>
}

export default async function MessagePage({
  params,
}: MessagePageProps) {

  const { token } = await params

  const { data: message } = await supabase
    .from('messages')
    .select('*')
    .eq('token', token)
    .single()

  if (!message) {

    return (

      <main className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
      ">

        <div className="
          text-center
          text-gray-400
        ">
          Message not found 😔
        </div>

      </main>
    )
  }

  return (

    <main className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      py-20
      overflow-hidden
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <div className="
  w-full
  max-w-2xl
  glass
  overflow-hidden
  rounded-[40px]
  p-8
  md:p-12
  relative
  z-10
  border
  border-white/10
  shadow-2xl
">

  {/* vibe */}

  <div className="
  flex
  justify-center
  mb-6
">

  <div className="
    inline-flex
    items-center
    gap-2
    px-5
    py-2
    rounded-full
    bg-white/5
    border
    border-white/10
    text-sm
    text-purple-200
  ">

    <span className="text-xl">
      🌙
    </span>

    {message.vibe}

  </div>

</div>

  {/* title */}

  <h1 className="
    text-xl
    md:text-3xl
    font-bold
    leading-tight
    gradient-text
    mb-8
    text-center
  ">
    কেউ একজন
    আপনাকে কিছু বলতে চায়
  </h1>

  {/* message */}

  <div className="
  text-lg
  md:text-xl
  leading-[2]
  text-gray-200
  whitespace-pre-wrap
  bg-black/20
  rounded-[32px]
  p-8
  border
  border-white/10
  overflow-hidden
  shadow-inner
">
    {message.message}
  </div>

  {/* footer */}

  <div className="
    mt-8
    flex
    items-center
    justify-between
text-sm
font-medium
text-pink-300
tracking-wide
  ">

    <span>
      সম্পূর্ণ গোপন বার্তা
    </span>

    <span className="text-lg">
      🌙
    </span>

  </div>

</div>

    </main>
  )
}