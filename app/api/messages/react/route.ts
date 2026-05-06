import { NextResponse } from 'next/server'

import { supabase } from '@/lib/supabase/client'

export async function POST(req: Request) {

  try {

    const body = await req.json()

    const { token, emoji } = body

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

    // insert reaction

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