"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { X, Send, MessageSquare, RotateCcw } from "lucide-react"
import { ChatMascot } from './ChatMascot'
import type { ChatMessage, LeadInfo, QuickAction } from "@/lib/chat/chatbot-types"
import {
  createInitialState,
  generateId,
  getMessagesForApi,
  saveToStorage,
  loadFromStorage,
  clearStorage,
  detectQuotationIntent,
  buildQuickActionsFromResponse,
} from "@/lib/chat/conversation-manager"
import { WHATSAPP_LINK, EMAIL_ADDRESS } from "@/lib/chat/chatbot-config"
import { ChatMessageBubble } from "./ChatMessage"
import { QuickActions } from "./QuickActions"
import { LeadForm } from "./LeadForm"
import { submitChatLead } from "@/lib/chat/submit-lead"
import { trackLead } from "@/lib/tracking"
import { requestChatReply } from "@/lib/chat/request-reply"

type ChatBotWindowProps = {
  isOpen: boolean
  onClose: () => void
  preview?: boolean
}

export function ChatBotWindow({ isOpen, onClose, preview = false }: ChatBotWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [stage, setStage] = useState<string>("greeting")
  const [failedMessage, setFailedMessage] = useState<string | null>(null)
  const pendingRequest = useRef<AbortController | null>(null)

  useEffect(() => () => pendingRequest.current?.abort(), [])

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (!isOpen || initialized.current) return
    initialized.current = true

    const stored = loadFromStorage()
    if (stored) {
      setMessages(stored.messages)
      setStage(stored.stage)
    } else {
      const initial = createInitialState()
      setMessages(initial.messages)
    }
  }, [isOpen])

  useEffect(() => {
    if (messages.length > 0 && initialized.current) {
      saveToStorage({ messages, leadInfo: {}, stage: stage as "greeting" })
    }
  }, [messages, stage])

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, showLeadForm, scrollToBottom])

  useEffect(() => {
    if (!isOpen) {
      pendingRequest.current?.abort()
      pendingRequest.current = null
      setIsTyping(false)
      return
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 300)
    return () => clearTimeout(timer)
  }, [isOpen])

  const sendMessage = async (content: string) => {
    if (!content.trim() || isTyping) return

    const userMsg: ChatMessage = {
      id: generateId(),
      role: "user",
      content: content.trim(),
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInputValue("")
    setIsTyping(true)
    setStage("exploring")
    setFailedMessage(null)
    const controller = new AbortController()
    pendingRequest.current = controller

    if (!preview && detectQuotationIntent(content)) {
      setShowLeadForm(true)
    }

    try {
      const history = getMessagesForApi(messages)
      const data = await requestChatReply(content.trim(), history, { preview, signal: controller.signal })
      if (controller.signal.aborted || pendingRequest.current !== controller) return
      const quickActions = buildQuickActionsFromResponse(data.content, stage)

      const botMsg: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: data.content,
        timestamp: Date.now(),
        quickActions: quickActions.length > 0 ? quickActions : undefined,
      }

      setMessages((prev) => [...prev, botMsg])

      if (!data.ok) setFailedMessage(content.trim())
    } catch {
      if (controller.signal.aborted) return
      const errorMsg: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content:
          "Peço desculpa, ocorreu um erro. Podes tentar novamente ou contactar-nos pelo WhatsApp (+245 966 865 331).",
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      if (pendingRequest.current === controller) {
        pendingRequest.current = null
        setIsTyping(false)
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(inputValue)
  }

  const handleQuickAction = (value: string) => {
    sendMessage(value)
  }

  const handleLeadSubmit = async (info: LeadInfo) => {
    setShowLeadForm(false)

    const submitted = await submitChatLead(info)
    if (submitted) trackLead('chatbot')

    const confirmMsg: ChatMessage = {
      id: generateId(),
      role: "assistant",
      content: submitted
        ? `Obrigado, ${info.name}! Recebemos o teu pedido. A nossa equipa vai contactar-te em breve via ${info.email}. Se preferires, podes também falar connosco directamente:`
        : 'Não foi possível enviar o teu pedido. Tenta novamente ou contacta-nos por WhatsApp ou email:',
      timestamp: Date.now(),
      quickActions: [
        { label: "WhatsApp", value: "Quero falar pelo WhatsApp" },
        { label: "Enviar Email", value: "Quero enviar um email" },
      ],
    }

    setMessages((prev) => [...prev, confirmMsg])
    setStage("closing")
  }

  const handleReset = () => {
    pendingRequest.current?.abort()
    pendingRequest.current = null
    setIsTyping(false)
    setFailedMessage(null)
    clearStorage()
    initialized.current = true
    const initial = createInitialState()
    setMessages(initial.messages)
    setStage("greeting")
    setShowLeadForm(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose()
  }

  const lastMessage = messages[messages.length - 1]
  const lastQuickActions: QuickAction[] =
    lastMessage?.role === "assistant" ? lastMessage.quickActions || [] : []

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[80] sm:inset-auto sm:bottom-24 sm:left-4"
      role="dialog"
      aria-label="Chat com assistente ABIPTOM"
      onKeyDown={handleKeyDown}
    >
      <div
        className="absolute inset-0 bg-black/60 sm:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative h-full sm:h-[min(600px,calc(100dvh-8rem))] w-full sm:w-[400px] sm:ml-auto flex flex-col bg-[#080808] sm:rounded-2xl shadow-2xl shadow-black/50 overflow-hidden border border-[#3e3e3e]/50 sm:border">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0b0b0b] border-b border-[#3e3e3e] flex-shrink-0">
          <div className="flex items-center gap-3">
            <ChatMascot className="!w-12 shrink-0" />
            <div>
              <p className="text-white text-sm font-semibold leading-tight">
                Assistente ABIPTOM
              </p>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#c4c1ba]">{preview ? 'Demonstração local' : 'Assistente virtual'}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              className="flex h-11 w-11 items-center justify-center text-[#aaa69c] hover:text-[#F5B800] rounded-full hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5B800]"
              aria-label="Nova conversa"
              title="Nova conversa"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center text-[#aaa69c] hover:text-white rounded-full hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5B800]"
              aria-label="Fechar chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        {preview && <p className="border-b border-[#F5B800]/25 bg-[#F5B800]/10 px-4 py-3 text-xs leading-relaxed text-[#f5d478]">Versão de teste. Respostas de demonstração, sem envio de mensagens ou pedidos à equipa.</p>}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 bg-[#080808]" data-lenis-prevent role="log" aria-label="Conversa com a ABIPTOM" aria-live="polite">
          {messages.map((msg) => (
            <ChatMessageBubble key={msg.id} message={msg} />
          ))}

          {isTyping && (
            <div className="flex justify-start mb-3">
              <div className="bg-[#151515] border border-[#3e3e3e]/50 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full bg-[#F5B800] animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-2 h-2 rounded-full bg-[#F5B800] animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="w-2 h-2 rounded-full bg-[#F5B800] animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}

          {showLeadForm && !preview && (
            <LeadForm onSubmit={handleLeadSubmit} disabled={isTyping} />
          )}

          <div ref={messagesEndRef} />
        </div>
        {failedMessage && !isTyping && <button type="button" onClick={() => sendMessage(failedMessage)} className="mx-4 mb-3 min-h-11 rounded-lg border border-[#F5B800]/40 px-4 text-sm text-[#F5B800] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5B800]">Tentar novamente</button>}

        {/* Quick Actions */}
        {lastQuickActions.length > 0 && !showLeadForm && (
          <div className="px-3 py-2 bg-[#0b0b0b] border-t border-[#3e3e3e]/50">
            <QuickActions
              actions={lastQuickActions}
              onAction={handleQuickAction}
              disabled={isTyping}
            />
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 border-t border-[#3e3e3e] bg-[#0b0b0b] flex-shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            maxLength={1000}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escreve a tua mensagem..."
            disabled={isTyping}
            className="min-w-0 flex-1 text-base text-white placeholder:text-[#aaa69c] bg-transparent outline-none"
            aria-label="Mensagem"
          />
          <button
            type="submit"
            disabled={isTyping || !inputValue.trim()}
            className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-[#F5B800] text-black hover:bg-[#FFD040] transition-colors disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Enviar mensagem"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Footer links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 bg-[#080808] border-t border-[#3e3e3e]/30 px-4 text-xs flex-shrink-0">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-1 text-[#aaa69c] hover:text-[#25D366] transition-colors"
          >
            <MessageSquare className="w-3 h-3" />
            WhatsApp
          </a>
          <span className="text-[#3e3e3e]">|</span>
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="flex min-h-11 items-center text-[#aaa69c] hover:text-[#F5B800] transition-colors"
          >
            {EMAIL_ADDRESS}
          </a>
        </div>
      </div>
    </div>
  )
}
