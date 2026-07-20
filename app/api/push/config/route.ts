import { NextResponse } from 'next/server'
import { pushIsConfigured } from '@/lib/push'

export function GET() {
  return NextResponse.json({ enabled: pushIsConfigured(), publicKey: pushIsConfigured() ? process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY : null })
}
