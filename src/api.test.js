import test from 'node:test'
import assert from 'node:assert/strict'

import { deleteOrder } from './api.js'

test('deleteOrder sends DELETE and does not parse a 204 response', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, {
    status: 204,
    headers: { 'Content-Type': 'application/json' },
  }))

  assert.equal(await deleteOrder(5), undefined)
  assert.deepEqual(fetch.mock.calls.map(({ arguments: args }) => args), [
    ['/api/orders/5', { method: 'DELETE' }],
  ])
})

test('deleteOrder surfaces the server message for a non-pending order', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(
    JSON.stringify({ message: 'Only pending orders can be deleted.' }),
    { status: 409, headers: { 'Content-Type': 'application/json' } },
  ))

  await assert.rejects(deleteOrder(5), { message: 'Only pending orders can be deleted.' })
})

test('deleteOrder rejects a missing order even when the response is empty', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, {
    status: 404,
    statusText: 'Not Found',
  }))

  await assert.rejects(deleteOrder(5), { message: 'Request failed (404 Not Found)' })
})
