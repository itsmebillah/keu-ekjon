import { NextResponse } from 'next/server'

import { createAnonServerClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(req: Request) {

  try {

    // This endpoint is anonymous and inserts a row per call, so it needs
    // the same spam brake as message sending; without one a single client
    // could fill the reactions table unchecked.
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'anonymous'
    const rateCheck = checkRateLimit(`react_${ip}`, { limit: 20, windowMs: 60 * 1000 })

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Too many reactions. Please try again shortly.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      )
    }

    const body = await req.json()

    const token = typeof body.token === 'string' ? body.token.trim() : ''
    const emoji = typeof body.emoji === 'string' ? body.emoji.trim() : ''

    // validation

    if (!token || !emoji) {

      return NextResponse.json(
        {
          error: 'Missing token or emoji',
        },
        {
          status: 400,
        }
      )
    }
    if (token.length > 64 || emoji.length > 16) {
      return NextResponse.json({ error: 'Invalid field length' }, { status: 400 })
    }

    // insert reaction

    const supabase = createAnonServerClient()
    const { error } = await supabase
      .from('reactions')
      .insert([
        {
          token,
          emoji,
        },
      ])

    // database error

    if (error) {

      console.error('Failed to insert reaction:', error.message)
      return NextResponse.json(
        {
          error: 'Reaction could not be saved',
        },
        {
          status: 500,
        }
      )
    }

    // success

    return NextResponse.json({
      success: true,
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
