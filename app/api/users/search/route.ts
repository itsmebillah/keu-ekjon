import { NextResponse } from 'next/server'
import { createAnonServerClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/rate-limit'

export async function GET(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'anonymous'
    const rateCheck = checkRateLimit(`search_${ip}`, { limit: 30, windowMs: 60 * 1000 })

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Too many search requests' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      )
    }

    const { searchParams } = new URL(req.url)
    const query = searchParams.get('q')

    if (!query?.trim()) {
      return NextResponse.json([])
    }

    const safeQuery = query.trim().slice(0, 40).replace(/[%_,]/g, '')
    const supabase = createAnonServerClient()
    const { data, error } = await supabase
      .from('users')
      .select('username')
      .ilike('username', `%${safeQuery}%`)
      .limit(8)

    if (error) {
      console.error('Username search failed:', error.message)
      return NextResponse.json({ error: 'Search failed' }, { status: 500 })
    }

    return NextResponse.json(data || [])
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
