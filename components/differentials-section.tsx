import { Shield, Zap, Users, TrendingUp } from "lucide-react"
import Image from "next/image"

const differentials = [
  {
    icon: Shield,
    number: "01",
    title: "Controle de Qualidade Rigoroso",
    description:
      "Inspeção dimensional em cada etapa do processo com instrumentos de medição calibrados. Garantimos que cada peça atenda as especificações do projeto.",
  },
  {
    icon: Zap,
    number: "02",
    title: "Agilidade na Entrega",
    description:
      "Estrutura otimizada para atender demandas urgentes sem comprometer a qualidade. Entregas rápidas para manter sua linha de produção ativa.",
  },
  {
    icon: Users,
    number: "03",
    title: "Equipe Especializada",
    description:
      "Profissionais com anos de experiência em usinagem de precisão, capacitados para interpretar desenhos técnicos e oferecer soluções inteligentes.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Tecnologia de Ponta",
    description:
      "Parque de máquinas moderno com tornos CNC, fresas e equipamentos de medição de última geração para resultados consistentes e precisos.",
  },
]

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="relative py-24 overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/bg-differentials.jpg"
          alt="Industrial workshop background"
          fill
          sizes="100vw"
          className="object-cover"
          quality={75}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/85" />
      </div>
      
      <div className="mx-auto max-w-7xl px-4 lg:px-8 relative z-0">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Por Que Nos Escolher
          </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">
                Diferenciais que fazem a diferença
              </span>
            </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {differentials.map((item) => (
            <div
              key={item.number}
              className="flex gap-6 rounded-lg border border-border p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex-shrink-0">
                <span className="font-display text-4xl font-bold text-primary/20">
                  {item.number}
                </span>
              </div>
              <div>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
