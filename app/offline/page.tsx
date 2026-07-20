import Link from 'next/link'

export default function OfflinePage() {
  return (
    <main className="min-h-dvh grid place-items-center px-5 text-center">
      <section className="glass w-full max-w-sm rounded-[28px] p-7">
        <div aria-hidden="true" className="text-5xl">✉️</div>
        <h1 className="mt-5 text-2xl font-bold gradient-text">আপনি এখন অফলাইনে</h1>
        <p className="mt-3 leading-7 text-gray-400">চিঠিগুলো ব্যক্তিগত, তাই সেগুলো এই ডিভাইসে সংরক্ষণ করা হয়নি। ইন্টারনেট এলে আবার চেষ্টা করুন।</p>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-white/10 px-6 font-medium">আবার চেষ্টা করুন</Link>
      </section>
    </main>
  )
}
