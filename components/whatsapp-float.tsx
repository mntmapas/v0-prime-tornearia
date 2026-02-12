"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5544999324635?text=Olá! Gostaria de solicitar um orçamento de site."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-110"
      aria-label="Conversar pelo WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
