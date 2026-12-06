import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getMessagesForApi } from '../lib/chat/conversation-manager'

test('uma mensagem antiga demasiado longa não bloqueia os pedidos seguintes', () => {
  const history = getMessagesForApi([{ id:'large', role:'user', content:'x'.repeat(25000), timestamp:1 }])
  assert.ok(JSON.stringify({message:'Preciso de um website',history}).length < 24000)
  assert.equal(history[0].content.length,1000)
})
