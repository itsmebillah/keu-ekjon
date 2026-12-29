// Validation for Web Push subscriptions posted to /api/push/subscription.
//
// A real PushSubscription has a bounded shape: an https endpoint issued by a
// push service, a 65-byte uncompressed P-256 public key (p256dh, 87 base64url
// characters) and a 16-byte auth secret (22 base64url characters). Anything
// far outside that shape is not a subscription a browser produced, and storing
// it only creates rows the push sender later fails on. Reject it at the door.

export interface PushSubscriptionInput {
  endpoint: string
  p256dh: string
  auth: string
}

const MAX_ENDPOINT_LENGTH = 2048
// Allow some slack over the canonical 87 / 22 characters in case a push
// service pads its base64url, but not unbounded strings.
const MAX_P256DH_LENGTH = 128
const MAX_AUTH_LENGTH = 64
const BASE64URL = /^[A-Za-z0-9_-]+={0,2}$/

function isBoundedBase64Url(value: unknown, maxLength: number): value is string {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    value.length <= maxLength &&
    BASE64URL.test(value)
  )
}

export function parsePushSubscription(body: unknown): PushSubscriptionInput | null {
  if (!body || typeof body !== 'object') return null
  const { endpoint, keys } = body as { endpoint?: unknown; keys?: unknown }

  if (typeof endpoint !== 'string' || endpoint.length === 0 || endpoint.length > MAX_ENDPOINT_LENGTH) {
    return null
  }
  let url: URL
  try {
    url = new URL(endpoint)
  } catch {
    return null
  }
  // Push endpoints are always https and never carry credentials or a fragment.
  if (url.protocol !== 'https:' || url.username || url.password || url.hash) {
    return null
  }

  if (!keys || typeof keys !== 'object') return null
  const { p256dh, auth } = keys as { p256dh?: unknown; auth?: unknown }
  if (!isBoundedBase64Url(p256dh, MAX_P256DH_LENGTH)) return null
  if (!isBoundedBase64Url(auth, MAX_AUTH_LENGTH)) return null

  return { endpoint, p256dh, auth }
}

export function parsePushEndpoint(body: unknown): string | null {
  if (!body || typeof body !== 'object') return null
  const { endpoint } = body as { endpoint?: unknown }
  if (typeof endpoint !== 'string' || endpoint.length === 0 || endpoint.length > MAX_ENDPOINT_LENGTH) {
    return null
  }
  return endpoint
}
