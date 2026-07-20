import { NextResponse } from 'next/server'

import { createAnonServerClient } from '@/lib/supabase/server'

export async function GET(
  req: Request
) {

  try {

    const {
      searchParams,
    } = new URL(req.url)

    const query =
      searchParams.get('q')

    if (!query?.trim()) {

      return NextResponse.json([])
    }

    const safeQuery = query.trim().slice(0, 40).replace(/[%_,]/g, '')
    const supabase = createAnonServerClient()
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
        `%${safeQuery}%`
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
