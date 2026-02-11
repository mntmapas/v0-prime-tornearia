import Image from "next/image"
import { Target, Award, Clock } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Precisao",
    description:
      "Tolerancias rigorosas e acabamento impecavel em cada peca usinada.",
  },
  {
    icon: Award,
    title: "Qualidade",
    description:
      "Materiais de primeira linha e controle de qualidade em cada etapa.",
  },
  {
    icon: Clock,
    title: "Pontualidade",
    description:
      "Compromisso absoluto com prazos para manter sua producao ativa.",
  },
]

export function AboutSection() {
  return (
    <section id="sobre" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/about-tornearia.jpg"
                alt="Profissional da Prime Tornearia trabalhando em equipamento de usinagem"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-lg bg-primary p-6 text-primary-foreground lg:block">
              <span className="font-display text-4xl font-bold">15+</span>
              <p className="text-sm font-medium text-primary-foreground/80">
                Anos no mercado
              </p>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Quem Somos
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">
                Excelencia em usinagem desde o primeiro giro
              </span>
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A <strong className="text-foreground">Prime Tornearia</strong>{" "}
              nasceu da paixao por transformar metal em solucoes de alta
              precisao. Localizada em{" "}
              <strong className="text-foreground">Maringa - PR</strong>,
              atendemos industrias de diversos segmentos com servicos de
              tornearia convencional e CNC, fresagem e usinagem sob medida.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Nossa equipe altamente qualificada, combinada com maquinario
              moderno, garante pecas com tolerancias rigorosas, acabamento
              impecavel e entrega dentro do prazo. Somos parceiros da sua
              producao.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {values.map((value) => (
                <div key={value.title} className="flex flex-col gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
