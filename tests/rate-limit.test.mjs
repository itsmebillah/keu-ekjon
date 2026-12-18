// Unit tests for lib/rate-limit.ts using Node's built-in test runner.
// Run with: npm run test:unit   (Node >= 22 strips the TypeScript types)
import { test } from 'node:test'
import assert from 'node:assert/strict'

const { checkRateLimit } = await import('../lib/rate-limit.ts')

test('allows up to the limit, then blocks with a sane Retry-After delay', () => {
  const id = `test-block-${Date.now()}`
  for (let i = 0; i < 3; i++) {
    const r = checkRateLimit(id, { limit: 3, windowMs: 60_000 })
    assert.equal(r.success, true)
    assert.equal(r.remaining, 2 - i)
    assert.equal(r.retryAfterSeconds, 0)
  }
  const blocked = checkRateLimit(id, { limit: 3, windowMs: 60_000 })
  assert.equal(blocked.success, false)
  assert.equal(blocked.remaining, 0)
  // Retry-After is a delay in seconds, never an epoch timestamp.
  assert.ok(blocked.retryAfterSeconds >= 1)
  assert.ok(blocked.retryAfterSeconds <= 60)
  assert.ok(blocked.reset > Date.now() / 1000)
})

test('same identifier with different budgets uses separate counters', () => {
  const id = `test-budgets-${Date.now()}`
  assert.equal(checkRateLimit(id, { limit: 1, windowMs: 60_000 }).success, true)
  assert.equal(checkRateLimit(id, { limit: 1, windowMs: 60_000 }).success, false)
  // A different budget for the same identifier is not blocked by the first.
  assert.equal(checkRateLimit(id, { limit: 5, windowMs: 60_000 }).success, true)
})

test('window expiry resets the counter', async () => {
  const id = `test-expiry-${Date.now()}`
  assert.equal(checkRateLimit(id, { limit: 1, windowMs: 30 }).success, true)
  assert.equal(checkRateLimit(id, { limit: 1, windowMs: 30 }).success, false)
  await new Promise((resolve) => setTimeout(resolve, 60))
  assert.equal(checkRateLimit(id, { limit: 1, windowMs: 30 }).success, true)
})

test('invalid options fall back to defaults instead of blocking everything', () => {
  const id = `test-invalid-${Date.now()}`
  const r = checkRateLimit(id, { limit: 0, windowMs: -5 })
  assert.equal(r.success, true)
  assert.equal(r.limit, 10)
})
