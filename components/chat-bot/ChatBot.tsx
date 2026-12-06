"use client"

import { useState } from "react"
import { ChatBotButton } from "./ChatBotButton"
import { ChatBotWindow } from "./ChatBotWindow"

export function ChatBot({ preview = false }: { preview?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpen = () => {
    setIsOpen(true)
  }

  return (
    <>
      {!isOpen && (
        <ChatBotButton onClick={handleOpen} />
      )}
      <ChatBotWindow isOpen={isOpen} onClose={() => setIsOpen(false)} preview={preview} />
    </>
  )
}
