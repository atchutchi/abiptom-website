import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"
import { rateLimit } from "@/lib/rate-limit"
import { SYSTEM_PROMPT, FALLBACK_MESSAGE, GEMINI_MODELS } from "@/lib/chat/chatbot-config"
import type { ChatApiRequest, ChatApiResponse } from "@/lib/chat/chatbot-types"
import { isAllowedFormOrigin } from "@/lib/site"

export const maxDuration = 30

const getGeminiClient = (): GoogleGenAI | null => {
  const key = process.env.GEMINI_API_KEY
  if (!key) {
    console.warn("[Chat] No GEMINI_API_KEY found in environment variables")
    return null
  }
  return new GoogleGenAI({ apiKey: key })
}

const sanitizeInput = (input: string): string =>
  input
    .replace(/<[^>]*>/g, "")
    .replace(/[^\p{L}\p{N}\p{P}\p{Z}\n]/gu, "")
    .trim()
    .slice(0, 1000)

const tryModel = async (
  client: GoogleGenAI,
  model: string,
  systemPrompt: string,
  conversationContents: { role: string; parts: { text: string }[] }[],
  signal: AbortSignal,
): Promise<string | null> => {
  try {
    const response = await client.models.generateContent({
      model,
      contents: conversationContents,
      config: {
        abortSignal: signal,
        systemInstruction: systemPrompt,
        maxOutputTokens: 500,
        temperature: 0.7,
        topP: 0.9,
      },
    })

    const text = response.text
    return text?.trim() || null
  } catch (err) {
    console.error(
      `[Chat] Model ${model} failed:`,
      {
        name: err instanceof Error ? err.name : 'UpstreamError',
        status: err && typeof err === 'object' && 'status' in err && typeof err.status === 'number' ? err.status : undefined,
      }
    )
    return null
  }
}

export async function POST(request: Request) {
  try {
    if (!isAllowedFormOrigin(request.headers.get('origin'))) {
      return NextResponse.json({ content: 'Pedido não autorizado.' } satisfies ChatApiResponse, { status: 403 })
    }
    const { success: rateLimitOk } = await rateLimit("chat", undefined, request.headers)
    if (!rateLimitOk) {
      return NextResponse.json(
        {
          content:
            "Muitas mensagens em pouco tempo. Por favor, aguarda um momento.",
        } satisfies ChatApiResponse,
        { status: 429 }
      )
    }

    const rawBody = await request.text()
    if (rawBody.length > 24_000) return NextResponse.json({ content: 'A mensagem é demasiado longa.' } satisfies ChatApiResponse, { status: 413 })
    let input: unknown
    try { input = JSON.parse(rawBody) } catch { return NextResponse.json({ content: 'Mensagem inválida.' } satisfies ChatApiResponse, { status: 400 }) }
    if (!input || typeof input !== 'object' || Array.isArray(input) || !('message' in input) || typeof input.message !== 'string') {
      return NextResponse.json({ content: 'Mensagem inválida.' } satisfies ChatApiResponse, { status: 400 })
    }
    const incomingHistory = 'history' in input ? input.history : []
    if (!Array.isArray(incomingHistory) || incomingHistory.length > 30 || incomingHistory.some(item => !item || typeof item !== 'object' || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string')) {
      return NextResponse.json({ content: 'Histórico inválido. Inicia uma nova conversa.' } satisfies ChatApiResponse, { status: 400 })
    }
    const body: ChatApiRequest = { message: input.message, history: incomingHistory }
    const { message, history = [] } = body

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { content: "Mensagem inválida." } satisfies ChatApiResponse,
        { status: 400 }
      )
    }

    const sanitized = sanitizeInput(message)
    if (!sanitized) {
      return NextResponse.json(
        { content: "Mensagem inválida." } satisfies ChatApiResponse,
        { status: 400 }
      )
    }

    const ai = getGeminiClient()
    if (!ai) {
      console.error("[Chat] Gemini client not available: API key missing")
      return NextResponse.json(
        { content: FALLBACK_MESSAGE } satisfies ChatApiResponse,
        { status: 503 }
      )
    }

    const conversationContents: { role: string; parts: { text: string }[] }[] = []

    const recentHistory = history.slice(-10)
    for (const msg of recentHistory) {
      conversationContents.push({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: sanitizeInput(msg.content) }],
      })
    }

    conversationContents.push({
      role: "user",
      parts: [{ text: sanitized }],
    })

    let responseText: string | null = null
    const deadline = AbortSignal.timeout(18_000)

    for (const model of GEMINI_MODELS) {
      if (deadline.aborted) break
      console.log(`[Chat] Trying model: ${model}`)
      responseText = await tryModel(ai, model, SYSTEM_PROMPT, conversationContents, deadline)
      if (responseText) {
        console.log(`[Chat] Success with model: ${model}`)
        break
      }
    }

    if (!responseText) {
      console.error("[Chat] All Gemini models failed")
      return NextResponse.json(
        { content: FALLBACK_MESSAGE } satisfies ChatApiResponse,
        { status: 503 }
      )
    }

    const cleaned = responseText
      .replace(/^(Assistente|Bot|ABIPTOM):?\s*/i, "")
      .trim()

    return NextResponse.json({ content: cleaned } satisfies ChatApiResponse)
  } catch (error) {
    console.error(
      "[Chat] API error:",
      error instanceof Error ? error.name : 'UnexpectedError'
    )
    return NextResponse.json(
      { content: FALLBACK_MESSAGE } satisfies ChatApiResponse,
      { status: 500 }
    )
  }
}
