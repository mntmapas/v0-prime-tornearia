import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Quais tipos de materiais vocês usinam?",
    answer:
      "Trabalhamos com uma ampla variedade de materiais, incluindo aço carbono, aço inoxidável, alumínio, latão, bronze, cobre, nylon, poliacetal e outros plásticos de engenharia. Consulte-nos para materiais específicos.",
  },
  {
    question: "Qual o prazo médio de entrega?",
    answer:
      "O prazo depende da complexidade e quantidade de peças. Peças simples podem ser entregues em 2-3 dias úteis. Projetos mais complexos geralmente levam de 5 a 10 dias úteis. Trabalhamos também com regime de urgência.",
  },
  {
    question: "Vocês trabalham com peças unitárias?",
    answer:
      "Sim! Atendemos desde peças unitárias e protótipos até produção em série. Cada projeto recebe a mesma atenção e qualidade, independentemente da quantidade.",
  },
  {
    question: "Como solicitar um orçamento?",
    answer:
      "Você pode nos enviar o desenho técnico ou amostra da peça pelo WhatsApp (44 99932-4635) ou trazer diretamente em nosso endereço em Maringá. Respondemos orçamentos em até 24 horas.",
  },
  {
    question: "Qual a precisão das peças?",
    answer:
      "Nossos equipamentos CNC alcançam tolerâncias de até 0,01mm. Na tornearia convencional, trabalhamos com tolerâncias de até 0,05mm. A precisão final depende das especificações do projeto.",
  },
  {
    question: "Vocês emitem nota fiscal?",
    answer:
      "Sim, emitimos nota fiscal para todos os serviços prestados, tanto para pessoa física quanto jurídica.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="bg-background py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Dúvidas Frequentes
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Perguntas frequentes</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Tire suas dúvidas sobre nossos serviços de usinagem.
          </p>
        </div>

        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={`faq-${index}`} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-display text-base font-semibold text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
