import assert from 'node:assert/strict'
import { afterEach, mock, test } from 'node:test'
import { requestChatReply } from '../lib/chat/request-reply'

afterEach(() => mock.restoreAll())

test('a demonstração responde sobre serviços sem fazer pedidos de rede', async () => {
  const network = mock.method(globalThis, 'fetch', async () => { throw new Error('A demonstração não pode aceder à rede') })
  const result = await requestChatReply('Preciso de um website', [], { preview: true })
  assert.match(result.content, /website/i)
  assert.equal(result.ok, true)
  assert.equal(network.mock.callCount(), 0)
})

test('um bloqueio 503 sem content apresenta uma explicação em vez de uma resposta vazia', async () => {
  mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({ error: 'Operações desactivadas' }), { status: 503 }))
  const result = await requestChatReply('Olá', [])
  assert.equal(result.ok, false)
  assert.match(result.content, /indisponível|WhatsApp/i)
})

test('uma resposta inválida ou HTML não deixa o chat sem mensagem', async () => {
  for (const response of [new Response('{}'), new Response('<html>Erro</html>', { status: 502 })]) {
    mock.method(globalThis, 'fetch', async () => response)
    const result = await requestChatReply('Olá', [])
    assert.equal(result.ok, false)
    assert.ok(result.content.trim().length > 0)
  }
})

test('o limite de mensagens é apresentado sem falhar o tratamento da resposta', async () => {
  mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({ content: 'Aguarda um momento.' }), { status: 429 }))
  assert.deepEqual(await requestChatReply('Olá', []), { content: 'Aguarda um momento.', ok: false })
})

test('a mensagem actual é enviada uma vez e o histórico anterior é preservado', async () => {
  let payload: unknown
  mock.method(globalThis, 'fetch', async (_url: RequestInfo | URL, options?: RequestInit) => {
    payload = JSON.parse(String(options?.body))
    return new Response(JSON.stringify({ content: '  Podemos ajudar.  ' }))
  })
  const history = [{ role: 'user' as const, content: 'Olá' }]
  assert.deepEqual(await requestChatReply('Preciso de um site', history), { content: 'Podemos ajudar.', ok: true })
  assert.deepEqual(payload, { message: 'Preciso de um site', history })
})

test('um pedido que demora demasiado termina e oferece uma alternativa', async () => {
  mock.method(globalThis, 'fetch', (_url: RequestInfo | URL, options?: RequestInit) => new Promise<Response>((_resolve, reject) => {
    options?.signal?.addEventListener('abort', () => reject(new DOMException('Timeout', 'AbortError')), { once: true })
  }))
  const result = await requestChatReply('Olá', [], { timeoutMs: 10 })
  assert.equal(result.ok, false)
  assert.match(result.content, /demor|WhatsApp/i)
})

test('cancelar uma conversa não produz uma resposta tardia', async () => {
  const controller = new AbortController()
  mock.method(globalThis, 'fetch', (_url: RequestInfo | URL, options?: RequestInit) => new Promise<Response>((_resolve, reject) => {
    options?.signal?.addEventListener('abort', () => reject(new DOMException('Cancelled', 'AbortError')), { once: true })
  }))
  const pending = requestChatReply('Olá', [], { signal: controller.signal })
  controller.abort()
  await assert.rejects(pending, { name: 'AbortError' })
})
