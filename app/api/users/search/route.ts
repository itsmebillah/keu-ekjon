import { NextResponse } from 'next/server'

import { supabase }
from '@/lib/supabase/client'

export async function GET(
  req: Request
) {

  try {

    const {
      searchParams,
    } = new URL(req.url)

    const query =
      searchParams.get('q')

    if (!query) {

      return NextResponse.json([])
    }

    const {
      data,
      error,
    } = await supabase

      .from('users')

      .select(`
        username
      `)

      .ilike(
        'username',
        `%${query}%`
      )

      .limit(8)

    if (error) {

      return NextResponse.json(
        {
          error:
            error.message,
        },
        {
          status: 500,
        }
      )
    }

    return NextResponse.json(
      data
    )

  } catch {

    return NextResponse.json(
      {
        error:
          'Something went wrong',
      },
      {
        status: 500,
      }
    )
  }
}