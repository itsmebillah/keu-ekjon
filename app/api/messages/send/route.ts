import { NextResponse } from 'next/server'
import { nanoid } from 'nanoid'
import { createAnonServerClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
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
        },
      ])

    if (error) {
      return NextResponse.json(
        {
          error: error.message,
        },
        {
          status: 500,
        }
      )
    }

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
