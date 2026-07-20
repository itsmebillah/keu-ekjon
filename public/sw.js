const STATIC_CACHE = 'keu-ekjon-static-v2'
const OFFLINE_URL = '/offline'

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.addAll([OFFLINE_URL, '/icon', '/apple-icon'])))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== STATIC_CACHE).map((key) => caches.delete(key)))))
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const privatePath = url.pathname.startsWith('/api/') || url.pathname.startsWith('/message/') || url.pathname.startsWith('/dashboard') || url.pathname.startsWith('/notifications')
  if (url.origin !== self.location.origin || privatePath) return

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)))
    return
  }
  if (['style', 'script', 'font', 'image'].includes(request.destination)) {
    event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok) event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.put(request, response.clone())))
      return response
    })))
  }
})

self.addEventListener('push', (event) => {
  if (!event.data) return
  let payload
  try { payload = event.data.json() } catch { return }
  const title = typeof payload.title === 'string' ? payload.title : 'কেউ একজন'
  event.waitUntil(self.registration.showNotification(title, {
    body: typeof payload.body === 'string' ? payload.body : 'একটি নতুন খবর আছে।',
    icon: '/icon',
    badge: '/icon',
    tag: typeof payload.tag === 'string' ? payload.tag : 'keu-ekjon-notification',
    renotify: false,
    data: { href: typeof payload.href === 'string' && payload.href.startsWith('/') ? payload.href : '/notifications' },
  }))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const href = event.notification.data?.href || '/notifications'
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (windows) => {
    const existing = windows.find((client) => new URL(client.url).origin === self.location.origin)
    if (existing) { await existing.focus(); existing.navigate(href); return }
    return self.clients.openWindow(href)
  }))
})
