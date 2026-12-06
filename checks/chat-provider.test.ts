import assert from 'node:assert/strict'
import { afterEach, mock, test } from 'node:test'
import { POST } from '../app/api/chat/route'
const originalKey = process.env.GEMINI_API_KEY
afterEach(() => { mock.restoreAll(); if(originalKey === undefined) delete process.env.GEMINI_API_KEY; else process.env.GEMINI_API_KEY=originalKey })
test('o SDK real envia a conversa e recebe texto sem alterar o limite do servidor Google', async () => {
  process.env.GEMINI_API_KEY='test-key-not-real'
  let requests=0
  mock.method(globalThis,'fetch',async (_url: unknown, init?: RequestInit) => {
    requests++
    assert.equal(new Headers(init?.headers).has('X-Server-Timeout'),false)
    const payload=JSON.parse(String(init?.body))
    assert.equal(payload.contents.at(-1).parts[0].text,'Preciso de um website')
    return new Response(JSON.stringify({candidates:[{content:{role:'model',parts:[{text:'Podemos ajudar com o teu website.'}]},finishReason:'STOP'}]}),{status:200,headers:{'content-type':'application/json'}})
  })
  const response=await POST(new Request('https://www.abiptom.gw/api/chat',{method:'POST',headers:{origin:'https://www.abiptom.gw','x-forwarded-for':'192.0.2.99','content-type':'application/json'},body:JSON.stringify({message:'Preciso de um website',history:[]})}))
  assert.equal(response.status,200)
  assert.equal((await response.json()).content,'Podemos ajudar com o teu website.')
  assert.equal(requests,1)
})
