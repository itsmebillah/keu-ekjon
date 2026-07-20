import webpush from 'web-push'
import { createOptionalAdminClient } from '@/lib/supabase/admin'

interface PushPayload { title: string; body: string; href: string; tag: string }

export function pushIsConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.VAPID_CONTACT_EMAIL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}

export async function notifyUser(userId: string, payload: PushPayload) {
  const admin = createOptionalAdminClient()
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
  const privateKey = process.env.VAPID_PRIVATE_KEY
  const contact = process.env.VAPID_CONTACT_EMAIL
  if (!admin || !publicKey || !privateKey || !contact) return

  webpush.setVapidDetails(`mailto:${contact}`, publicKey, privateKey)
  const { data: subscriptions } = await admin.from('push_subscriptions').select('id,endpoint,p256dh,auth').eq('user_id', userId)
  await Promise.all((subscriptions ?? []).map(async (subscription) => {
    try {
      await webpush.sendNotification({ endpoint: subscription.endpoint, keys: { p256dh: subscription.p256dh, auth: subscription.auth } }, JSON.stringify(payload), { TTL: 3600, urgency: 'normal' })
    } catch (error) {
      const statusCode = (error as { statusCode?: number }).statusCode
      if (statusCode === 404 || statusCode === 410) await admin.from('push_subscriptions').delete().eq('id', subscription.id)
    }
  }))
}
