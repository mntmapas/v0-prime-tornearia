import { Cog, Wrench, Settings, Ruler, CircleDot, Hammer } from "lucide-react"

const services = [
  {
    icon: Cog,
    title: "Tornearia CNC",
    description:
      "Usinagem de pecas complexas com torno CNC de alta precisao. Tolerancias apertadas e repetibilidade garantida para producao em serie ou pecas unitarias.",
  },
  {
    icon: Settings,
    title: "Tornearia Convencional",
    description:
      "Torneamento manual para pecas sob medida, reparos e prototipos. Flexibilidade e experiencia para atender demandas especificas do seu projeto.",
  },
  {
    icon: Wrench,
    title: "Fresagem",
    description:
      "Fresamento de pecas planas, canais, engrenagens e perfis complexos. Equipamentos modernos para garantir qualidade em cada operacao.",
  },
  {
    icon: Ruler,
    title: "Usinagem Sob Medida",
    description:
      "Desenvolvimento de pecas especiais conforme desenho tecnico ou amostra. Do projeto ao produto final com acompanhamento dedicado.",
  },
  {
    icon: CircleDot,
    title: "Retifica e Acabamento",
    description:
      "Servicos de retifica cilindrica e plana para acabamento superficial de alta qualidade. Precisao micrometrica para aplicacoes criticas.",
  },
  {
    icon: Hammer,
    title: "Manutencao Industrial",
    description:
      "Fabricacao e reparo de pecas para maquinas industriais. Atendimento agil para minimizar o tempo de parada da sua producao.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Nossos Servicos
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">
              Solucoes completas em usinagem
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Oferecemos uma ampla gama de servicos de usinagem para atender as
            necessidades da sua industria com qualidade e eficiencia.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary">
                <service.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
