"use client"

import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-primary py-24">
      <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
        <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-5xl">
          <span className="text-balance">
            Pronto para dar forma ao seu projeto?
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">
          Entre em contato agora e receba um orcamento personalizado para suas
          pecas. Nossa equipe esta pronta para transformar suas ideias em
          realidade.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/5544999324635?text=Olá! Gostaria de solicitar um orçamento de site."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className={`gap-2 bg-accent px-10 text-lg text-accent-foreground hover:bg-accent/90 transition-transform duration-500 ${
                isVisible ? "scale-100" : "scale-95"
              }`}
            >
              <MessageCircle className="h-5 w-5" />
              Chamar no WhatsApp
            </Button>
          </a>
          <a href="tel:+5544999324635">
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-primary-foreground/30 px-10 text-lg text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Phone className="h-5 w-5" />
              (44) 99932-4635
            </Button>
          </a>
        </div>

        <p className="mt-6 text-sm text-primary-foreground/60">
          Resposta em menos de 24h. Orcamento sem compromisso.
        </p>
      </div>
    </section>
  )
}
