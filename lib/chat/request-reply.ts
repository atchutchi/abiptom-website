import type { ChatApiRequest } from './chatbot-types'

const unavailable = 'O assistente está temporariamente indisponível. Tenta novamente ou fala com a ABIPTOM pelo WhatsApp (+245 966 865 331) ou por email (info@abiptom.gw).'

function demoReply(message: string): string {
  const question = message.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  if (/cotacao|orcamento|preco|custo|proposta/.test(question)) return 'A ABIPTOM prepara uma cotação personalizada de acordo com o teu projecto. Conta-nos o que precisas, por exemplo um website, conteúdos ou uma aplicação. Nesta demonstração não são enviados pedidos à equipa.'
  if (/whatsapp|contact|email|telefone|equipa|humano/.test(question)) return 'Podes falar com a ABIPTOM pelo WhatsApp +245 966 865 331 ou por email para info@abiptom.gw. Estamos no Bairro Ajuda IA Fase, em Bissau. Esta conversa de demonstração não envia mensagens à equipa.'
  if (/redes sociais|social media|instagram|facebook/.test(question)) return 'A ABIPTOM trabalha na estratégia e na criação de conteúdos para redes sociais. A proposta é adaptada à tua marca, aos canais e à frequência de publicação. Que tipo de negócio queres apresentar?'
  if (/website|site|wordpress|loja|commerce/.test(question)) return 'Desenvolvemos websites institucionais, sites empresariais e lojas online. A estrutura, o design e as funcionalidades são adaptados ao teu projecto. Precisas de apresentar serviços, vender produtos ou receber pedidos de contacto?'
  if (/software|aplicacao|aplicativo|app|erp/.test(question)) return 'Desenvolvemos software e aplicações para organizar processos e apoiar a tua equipa. Podemos começar por perceber como trabalhas hoje e o que pretendes melhorar. Que tarefa gostarias de simplificar?'
  if (/video|filme|audiovisual/.test(question)) return 'Produzimos vídeos institucionais, campanhas e conteúdos para redes sociais. O formato depende da mensagem, do público e dos canais onde vais publicar. Que ideia queres comunicar?'
  if (/design|logotipo|marca|fotografia/.test(question)) return 'A ABIPTOM cria identidades visuais, materiais gráficos e fotografia para marcas. Podemos ajudar-te a apresentar a tua empresa com uma imagem coerente. Já tens uma identidade visual ou queres desenvolver uma nova?'
  return 'Posso ajudar-te a conhecer os serviços da ABIPTOM: websites, software, design, redes sociais, fotografia e vídeo. Também posso explicar como pedir uma cotação ou encontrar os contactos da equipa. Por onde queres começar?'
}

export async function requestChatReply(
  message: string,
  history: ChatApiRequest['history'],
  options: { preview?: boolean; signal?: AbortSignal; timeoutMs?: number } = {},
): Promise<{ content: string; ok: boolean }> {
  if (options.signal?.aborted) throw new DOMException('Pedido cancelado', 'AbortError')
  if (options.preview) return { content: demoReply(message), ok: true }

  const controller = new AbortController()
  const cancel = () => controller.abort()
  options.signal?.addEventListener('abort', cancel, { once: true })
  const timeout = setTimeout(cancel, options.timeoutMs ?? 24_000)
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
      signal: controller.signal,
    })
    const data: unknown = await response.json()
    const content = data && typeof data === 'object' && 'content' in data && typeof data.content === 'string' ? data.content.trim() : ''
    return { content: content || unavailable, ok: response.ok && Boolean(content) }
  } catch {
    if (options.signal?.aborted) throw new DOMException('Pedido cancelado', 'AbortError')
    return {
      content: controller.signal.aborted ? 'A resposta está a demorar mais do que o esperado. Tenta novamente ou contacta-nos pelo WhatsApp (+245 966 865 331).' : unavailable,
      ok: false,
    }
  } finally {
    clearTimeout(timeout)
    options.signal?.removeEventListener('abort', cancel)
  }
}
