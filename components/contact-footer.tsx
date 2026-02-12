import { MapPin, Phone, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Maringá - PR",
    detail: "Região Metropolitana",
  },
  {
    icon: Phone,
    label: "Telefone / WhatsApp",
    value: "(44) 99932-4635",
    detail: "Ligue ou envie mensagem",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Seg a Sex: 8h - 18h",
    detail: "Sab: 8h - 12h",
  },
]

export function ContactFooter() {
  return (
    <>
      <section id="contato" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Contato
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">
                Fale com a Prime Tornearia
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Estamos prontos para atender sua demanda. Entre em contato por um
              dos canais abaixo.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex flex-col items-center rounded-lg border border-border bg-card p-8 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <info.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {info.label}
                </h3>
                <p className="mt-2 font-semibold text-foreground">
                  {info.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {info.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58841.11514508073!2d-51.98857495!3d-23.42068755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ecd0bde3be5bdb%3A0x3c8fdbdcad6e3fd0!2sMaring%C3%A1%20-%20PR!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Prime Tornearia em Maringá PR"
            />
          </div>
        </div>
      </section>

      <footer className="bg-accent py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
                <span className="font-display text-lg font-bold text-primary-foreground">
                  P
                </span>
              </div>
              <div>
                <span className="font-display text-xl font-bold text-accent-foreground">
                  Prime
                </span>
                <span className="block text-xs uppercase tracking-widest text-accent-foreground/60">
                  Tornearia
                </span>
              </div>
            </div>

            <nav className="flex flex-wrap justify-center gap-6">
              <a
                href="#inicio"
                className="text-sm text-accent-foreground/60 transition-colors hover:text-primary"
              >
                Início
              </a>
              <a
                href="#sobre"
                className="text-sm text-accent-foreground/60 transition-colors hover:text-primary"
              >
                Sobre
              </a>
              <a
                href="#servicos"
                className="text-sm text-accent-foreground/60 transition-colors hover:text-primary"
              >
                Serviços
              </a>
              <a
                href="#contato"
                className="text-sm text-accent-foreground/60 transition-colors hover:text-primary"
              >
                Contato
              </a>
            </nav>

            <p className="text-sm text-accent-foreground/40">
              {"© 2025 Prime Tornearia. Todos os direitos reservados."}
            </p>
          </div>

          <div className="mt-8 border-t border-accent-foreground/10 pt-8 text-center">
            <p className="text-sm text-orange-500">
              Criado por{" "}
              <a
                href="https://webstudiomga.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80 transition-opacity"
              >
                WebStudio
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
