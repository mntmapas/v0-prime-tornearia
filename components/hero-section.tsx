import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden">
      <Image
        src="/images/hero-tornearia.jpg"
        alt="Maquina de tornearia CNC em operacao com faiscas de precisao"
        fill
        sizes="100vw"
        className="object-cover"
        priority
        quality={75}
      />
      <div className="absolute inset-0 bg-accent/80" />

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto max-w-7xl px-4 py-32 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-primary">
                Usinagem de Precisao em Maringa - PR
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
              <span className="text-balance">
                Precisao que transforma{" "}
                <span className="text-primary">metal em solucao</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70 md:text-xl">
              Tornearia, fresagem e usinagem CNC com qualidade superior,
              pontualidade na entrega e precos competitivos para sua industria.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/5544999324635?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90"
                >
                  <Phone className="h-5 w-5" />
                  Fale Conosco pelo WhatsApp
                </Button>
              </a>
              <a href="#servicos">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  Conheca Nossos Servicos
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-primary-foreground/10 pt-8">
              <div>
                <span className="font-display text-3xl font-bold text-primary">
                  15+
                </span>
                <p className="text-sm text-primary-foreground/60">
                  Anos de experiencia
                </p>
              </div>
              <div className="h-10 w-px bg-primary-foreground/10" />
              <div>
                <span className="font-display text-3xl font-bold text-primary">
                  500+
                </span>
                <p className="text-sm text-primary-foreground/60">
                  Projetos entregues
                </p>
              </div>
              <div className="h-10 w-px bg-primary-foreground/10" />
              <div>
                <span className="font-display text-3xl font-bold text-primary">
                  98%
                </span>
                <p className="text-sm text-primary-foreground/60">
                  Clientes satisfeitos
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
