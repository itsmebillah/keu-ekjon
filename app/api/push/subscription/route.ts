import { NextResponse } from 'next/server'
import { createAuthenticatedServerClient } from '@/lib/supabase/auth-server'
import { parsePushEndpoint, parsePushSubscription } from '@/lib/push-subscription'

async function readJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json()
  } catch {
    return null
  }
}

export async function POST(request: Request) {
  const supabase = await createAuthenticatedServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const subscription = parsePushSubscription(await readJsonBody(request))
  if (!subscription) return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 })

  const userAgent = request.headers.get('user-agent')?.slice(0, 512) ?? null
  const { error } = await supabase
    .from('push_subscriptions')
    .upsert(
      { user_id: user.id, ...subscription, user_agent: userAgent, updated_at: new Date().toISOString() },
      { onConflict: 'endpoint' },
    )
  if (error) {
    // endpoint is unique and RLS only lets a user update their own rows, so a
    // conflict here means this browser is already subscribed under a different
    // account (shared device). That is a conflict to surface, not a 500.
    if (error.code === '23505' || error.code === '42501') {
      return NextResponse.json(
        { error: 'This browser is already subscribed under a different account' },
        { status: 409 },
      )
    }
    return NextResponse.json({ error: 'Subscription could not be saved' }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}

export async function DELETE(request: Request) {
  const supabase = await createAuthenticatedServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const endpoint = parsePushEndpoint(await readJsonBody(request))
  if (!endpoint) return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 })

  const { error } = await supabase
    .from('push_subscriptions')
    .delete()
    .eq('user_id', user.id)
    .eq('endpoint', endpoint)
  if (error) return NextResponse.json({ error: 'Subscription could not be removed' }, { status: 500 })
  return NextResponse.json({ success: true })
}
