import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Monitor, Smartphone, Globe, MessageCircle, Users, Zap } from "lucide-react"

export function ModelSection() {
  console.log("[v0] ModelSection component is rendering")
  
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
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <Badge
            variant="secondary"
            className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 text-sm font-semibold"
          >
            ✨ MODELO DEMONSTRATIVO
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-6 text-balance">
            Este é um <span className="text-primary">Modelo de Site</span>
            <br />
            para Tornearias
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Você está visualizando um template profissional criado especialmente
            para empresas de usinagem e tornearia. Este modelo pode ser
            totalmente personalizado com a sua marca, cores, informações e
            serviços.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <Image
                src="/images/model-1.jpg"
                alt="Profissional operando torno CNC"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <Image
                src="/images/model-2.jpg"
                alt="Inspeção de peça usinada com paquímetro"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 relative h-64 md:h-80 rounded-lg overflow-hidden">
              <Image
                src="/images/model-3.jpg"
                alt="Processo de tornearia industrial"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 bg-emerald-600 rounded-lg p-8 md:p-12 text-center text-white">
              <div className="text-5xl md:text-6xl font-bold mb-3">100%</div>
              <div className="text-xl md:text-2xl font-semibold mb-6">
                Personalizável
              </div>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold"
                asChild
              >
                <a href="#contato">Pronto para usar!</a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold font-display mb-8">
              O que você recebe neste modelo:
            </h3>
            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-muted-foreground">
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
