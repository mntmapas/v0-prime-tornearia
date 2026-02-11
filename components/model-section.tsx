import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Monitor, Smartphone, Globe, MessageCircle, Users, Zap } from "lucide-react"

export function ModelSection() {
  const benefits = [
    {
      icon: Monitor,
      title: "Design Moderno",
      description: "Visual profissional e tecnológico que transmite confiança",
    },
    {
      icon: Smartphone,
      title: "100% Responsivo",
      description: "Funciona perfeitamente em celulares, tablets e computadores",
    },
    {
      icon: Globe,
      title: "Otimizado para SEO",
      description: "Preparado para aparecer nas primeiras posições do Google",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Integrado",
      description: "Botões e formulários que direcionam leads para seu WhatsApp",
    },
    {
      icon: Users,
      title: "Foco em Conversão",
      description: "Estrutura pensada para transformar visitantes em clientes",
    },
    {
      icon: Zap,
      title: "Carregamento Rápido",
      description: "Site otimizado para carregar em segundos",
    },
  ]

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <Badge
            variant="secondary"
            className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-1.5 text-xs font-semibold"
          >
            ✨ MODELO DEMONSTRATIVO
          </Badge>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display mb-4 text-balance">
            Este é um <span className="text-primary">Modelo de Site</span>
            <br />
            para Tornearias
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Você está visualizando um template profissional criado especialmente
            para empresas de usinagem e tornearia. Este modelo pode ser
            totalmente personalizado com a sua marca, cores, informações e
            serviços.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-40 md:h-48 rounded-lg overflow-hidden">
              <Image
                src="/images/model-1.jpg"
                alt="Profissional operando torno CNC"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-40 md:h-48 rounded-lg overflow-hidden">
              <Image
                src="/images/model-2.jpg"
                alt="Inspeção de peça usinada com paquímetro"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 relative h-40 md:h-48 rounded-lg overflow-hidden">
              <Image
                src="/images/model-3.jpg"
                alt="Processo de tornearia industrial"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 bg-emerald-600 rounded-lg p-6 md:p-8 text-center text-white">
              <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
              <div className="text-lg md:text-xl font-semibold mb-4">
                Personalizável
              </div>
              <Button
                size="default"
                className="bg-primary hover:bg-primary/90 text-white font-semibold"
                asChild
              >
                <a href="#contato">Pronto para usar!</a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold font-display mb-6">
              O que você recebe neste modelo:
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-base mb-0.5">
                        {benefit.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
