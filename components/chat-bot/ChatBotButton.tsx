"use client"

import { MessageCircle } from "lucide-react"

export function ChatBotButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="fixed bottom-4 left-4 z-50">
      <button
        type="button"
        onClick={onClick}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F5B800]/40 bg-[#151515] text-[#F5B800] shadow-lg shadow-black/30 transition-colors hover:bg-[#222222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]"
        aria-label="Abrir chat"
        title="Falar com a ABIPTOM"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  )
}
