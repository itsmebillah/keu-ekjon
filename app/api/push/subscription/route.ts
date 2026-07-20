import { NextResponse } from 'next/server'
import { createAuthenticatedServerClient } from '@/lib/supabase/auth-server'

export async function POST(request: Request) {
  const supabase = await createAuthenticatedServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint : ''
  const p256dh = typeof body.keys?.p256dh === 'string' ? body.keys.p256dh : ''
  const auth = typeof body.keys?.auth === 'string' ? body.keys.auth : ''
  if (!endpoint.startsWith('https://') || !p256dh || !auth) return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 })

  const { error } = await supabase.from('push_subscriptions').upsert({ user_id: user.id, endpoint, p256dh, auth, user_agent: request.headers.get('user-agent'), updated_at: new Date().toISOString() }, { onConflict: 'endpoint' })
  if (error) return NextResponse.json({ error: 'Subscription could not be saved' }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function DELETE(request: Request) {
  const supabase = await createAuthenticatedServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await request.json()
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint : ''
  if (!endpoint) return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 })
  const { error } = await supabase.from('push_subscriptions').delete().eq('user_id', user.id).eq('endpoint', endpoint)
  if (error) return NextResponse.json({ error: 'Subscription could not be removed' }, { status: 500 })
  return NextResponse.json({ success: true })
}
