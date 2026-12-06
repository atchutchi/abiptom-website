import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadFromStorage } from '../lib/chat/conversation-manager'

test('um histórico antigo ou danificado é ignorado sem bloquear o chat', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  try {
    for (const value of ['null', '{"messages":"invalid"}', '{"messages":[{"content":null}]}', '{"messages":[{"role":"assistant","content":"Olá","id":"1","timestamp":1,"quickActions":[null]}]}']) {
      Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => value } })
      assert.equal(loadFromStorage(), null, value)
    }
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else Reflect.deleteProperty(globalThis, 'localStorage')
  }
})
