import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZContainer } from "@/components/common/ZContainer";

export function ServicesHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="
        relative
        overflow-hidden
        pt-32
        pb-20
        sm:pt-36
        sm:pb-24
        lg:pt-44
        lg:pb-28
      "
    >
      {/* Glow animado */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          -z-10
          h-[520px]
          w-[520px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-500/5
          blur-[120px]
        "
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.5, 0.8, 0.5],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <ZContainer>
        <div className="mx-auto max-w-4xl text-center">
          {/* Etiqueta */}
          <ScrollReveal delay={0.05}>
            <span
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-blue-100
                bg-blue-50
                px-3
                py-1
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#0F4C81]
              "
            >
              Serviços
            </span>
          </ScrollReveal>

          {/* Título */}
          <ScrollReveal delay={0.15}>
            <h1
              className="
                mt-6
                text-4xl
                font-bold
                tracking-[-0.04em]
                text-slate-950
                sm:text-5xl
                lg:text-6xl
                lg:leading-[1.05]
              "
            >
              Transformamos desafios em
              <br />
              <span className="text-[#0F4C81]">soluções digitais.</span>
            </h1>
          </ScrollReveal>

          {/* Descrição */}
          <ScrollReveal delay={0.25}>
            <p
              className="
                mx-auto
                mt-6
                max-w-2xl
                text-base
                leading-7
                text-slate-600
                sm:text-lg
                sm:leading-8
              "
            >
              Desenvolvemos soluções tecnológicas que ajudam empresas a simplificar processos,
              melhorar a gestão e criar novas oportunidades de crescimento.
            </p>
          </ScrollReveal>

          {/* Link para os serviços */}
          <ScrollReveal delay={0.35}>
            <div className="mt-10 flex justify-center">
              <a
                href="#servicos"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-semibold
                  text-[#0F4C81]
                  transition-colors
                  duration-300
                  hover:text-blue-700
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#0078F8]
                  focus-visible:ring-offset-4
                  rounded-md
                "
              >
                Conheça os nossos serviços
                <motion.span
                  className="inline-flex"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: [0, 4, 0],
                        }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowDown
                    size={17}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-y-1
                    "
                  />
                </motion.span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </ZContainer>
    </section>
  );
}
