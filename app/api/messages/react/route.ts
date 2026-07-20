import { NextResponse } from 'next/server'

import { createAnonServerClient } from '@/lib/supabase/server'

export async function POST(req: Request) {

  try {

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

      return NextResponse.json(
        {
          error: error.message,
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
