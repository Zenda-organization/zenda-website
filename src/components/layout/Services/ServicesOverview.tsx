import { Code2, Globe2, LayoutDashboard, Lightbulb, Smartphone } from "lucide-react";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZContainer } from "@/components/common/ZContainer";

const services = [
  {
    number: "01",
    title: "Desenvolvimento de Software",
    description:
      "Criamos sistemas personalizados para responder às necessidades específicas de cada negócio.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Sistemas de Gestão",
    description:
      "Desenvolvemos soluções para centralizar operações, organizar informação e melhorar a gestão empresarial.",
    icon: LayoutDashboard,
  },
  {
    number: "03",
    title: "Websites e Plataformas Web",
    description:
      "Criamos experiências digitais modernas, rápidas e responsivas para empresas e organizações.",
    icon: Globe2,
  },
  {
    number: "04",
    title: "Aplicações Mobile",
    description:
      "Transformamos ideias em aplicações móveis intuitivas e preparadas para diferentes dispositivos.",
    icon: Smartphone,
  },
  {
    number: "05",
    title: "Consultoria Tecnológica",
    description:
      "Ajudamos empresas a identificar oportunidades e escolher tecnologias adequadas aos seus objetivos.",
    icon: Lightbulb,
  },
];

export function ServicesOverview() {
  return (
    <section
      id="servicos"
      className="
        border-t
        border-slate-100
        py-20
        sm:py-24
        lg:py-28
      "
    >
      <ZContainer>
        <ScrollReveal delay={0.05}>
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F4C81]">
              O que fazemos
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Tecnologia pensada para o seu negócio.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              Combinamos conhecimento técnico e visão estratégica para desenvolver soluções que
              simplificam processos e impulsionam o crescimento das empresas.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <ScrollReveal key={service.number} delay={0.1 + index * 0.1} className="h-full">
                <article
                  className="
                    group
                    relative
                    h-full
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    p-7
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-blue-100
                    hover:shadow-xl
                    hover:shadow-blue-950/5
                    sm:p-8
                  "
                >
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-blue-50
                      text-[#0F4C81]
                      transition-all
                      duration-300
                      group-hover:scale-110
                      group-hover:-rotate-3
                      group-hover:bg-[#0F4C81]
                      group-hover:text-white
                    "
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="mt-8">
                    <span className="text-xs font-semibold tracking-[0.16em] text-slate-400">
                      {service.number}
                    </span>

                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-[#0F4C81]">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      bottom-0
                      left-0
                      h-1
                      w-0
                      bg-[#0F4C81]
                      transition-all
                      duration-500
                      ease-out
                      group-hover:w-full
                    "
                  />
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </ZContainer>
    </section>
  );
}
