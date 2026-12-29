import assert from 'node:assert/strict'
import test from 'node:test'

import { parsePushEndpoint, parsePushSubscription } from '../lib/push-subscription.ts'

// Canonical sizes: 65-byte P-256 key -> 87 base64url chars, 16-byte auth -> 22.
const valid = {
  endpoint: 'https://fcm.googleapis.com/fcm/send/example-token',
  keys: { p256dh: 'B'.repeat(87), auth: 'a'.repeat(22) },
}

test('accepts a browser-shaped subscription', () => {
  assert.deepEqual(parsePushSubscription(valid), {
    endpoint: valid.endpoint,
    p256dh: valid.keys.p256dh,
    auth: valid.keys.auth,
  })
})

test('rejects non-https, credentialed, and malformed endpoints', () => {
  for (const endpoint of [
    'http://push.example.com/x',
    'https://user:pass@push.example.com/x',
    'https://push.example.com/x#frag',
    'not a url',
    '',
    `https://push.example.com/${'x'.repeat(2048)}`,
  ]) {
    assert.equal(parsePushSubscription({ ...valid, endpoint }), null, endpoint)
  }
})

test('rejects missing, oversized, or non-base64url keys', () => {
  for (const keys of [
    undefined,
    {},
    { p256dh: 'B'.repeat(87) },
    { p256dh: 'B'.repeat(129), auth: 'a'.repeat(22) },
    { p256dh: 'B'.repeat(87), auth: 'a'.repeat(65) },
    { p256dh: 'not base64url!', auth: 'a'.repeat(22) },
    { p256dh: 123, auth: 'a'.repeat(22) },
  ]) {
    assert.equal(parsePushSubscription({ endpoint: valid.endpoint, keys }), null)
  }
})

test('rejects non-object bodies', () => {
  for (const body of [null, undefined, 'x', 42]) {
    assert.equal(parsePushSubscription(body), null)
    assert.equal(parsePushEndpoint(body), null)
  }
})

test('parsePushEndpoint bounds the endpoint for DELETE', () => {
  assert.equal(parsePushEndpoint({ endpoint: valid.endpoint }), valid.endpoint)
  assert.equal(parsePushEndpoint({ endpoint: '' }), null)
  assert.equal(parsePushEndpoint({ endpoint: 'x'.repeat(2049) }), null)
  assert.equal(parsePushEndpoint({}), null)
})
