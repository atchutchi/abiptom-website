"use client"

import { ChatMascot } from './ChatMascot'

export function ChatBotButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="fixed bottom-3 left-2 z-50 sm:bottom-4 sm:left-4">
      <button
        type="button"
        onClick={onClick}
        className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800] motion-reduce:transform-none sm:h-20 sm:w-20"
        aria-label="Abrir chat"
        title="Falar com a ABIPTOM"
      >
        <ChatMascot animated />
      </button>
    </div>
  )
}
