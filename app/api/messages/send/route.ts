import { NextResponse } from 'next/server'
import { nanoid } from 'nanoid'
import { supabase } from '@/lib/supabase/client'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { recipient, message, vibe } = body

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
const token = nanoid(10)
    const { error } = await supabase
      .from('messages')
      .insert([
        {
          recipient,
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
  } catch (error) {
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