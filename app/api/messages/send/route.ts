import { NextResponse } from 'next/server'
import { nanoid } from 'nanoid'
import { createAnonServerClient } from '@/lib/supabase/server'
import { notifyUser } from '@/lib/push'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'anonymous'
    const rateCheck = checkRateLimit(`send_${ip}`, { limit: 10, windowMs: 60 * 1000 })

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'এক মিনিটে অতিরিক্ত চেষ্টা করা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      )
    }

    const body = await req.json()

    const recipient = typeof body.recipient === 'string' ? body.recipient.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const vibe = typeof body.vibe === 'string' ? body.vibe.trim() : ''

    if (!recipient || !message || !vibe) {
      return NextResponse.json(
        {
          error: 'Missing fields',
        },
        {
          status: 400,
        }
      )
    }
    if (recipient.length > 254 || message.length < 10 || message.length > 2000 || vibe.length > 80) {
      return NextResponse.json({ error: 'Invalid field length' }, { status: 400 })
    }

    const supabase = createAnonServerClient()
    const { data: receiver } = await supabase
      .from('users')
      .select('id, username')
      .eq(recipient.includes('@') ? 'email' : 'username', recipient)
      .maybeSingle()

    if (!receiver) {
      return NextResponse.json({ error: 'Recipient not found' }, { status: 404 })
    }

    const token = nanoid(16)
    const { error } = await supabase
      .from('messages')
      .insert([
        {
          recipient,
          receiver_id: receiver.id,
          receiver_username: receiver.username,
          message,
          vibe,
          token,
          is_public: false,
        },
      ])

    if (error) {
      // Log the database detail server-side; do not leak it to anonymous
      // callers, who only need to know the send failed.
      console.error('Failed to insert message:', error.message)
      return NextResponse.json(
        {
          error: 'Message could not be sent',
        },
        {
          status: 500,
        }
      )
    }

    await notifyUser(receiver.id, {
      title: 'একটি নতুন চিঠি এসেছে',
      body: 'কেউ একজন আপনার জন্য মনের কথা লিখেছে।',
      href: '/dashboard',
      tag: `new-letter-${receiver.id}`,
    })

    return NextResponse.json({
  success: true,
  token,
})
  } catch {
    return NextResponse.json(
      {
        error: 'Something went wrong',
      },
      {
        status: 500,
      }
    )
  }
}
