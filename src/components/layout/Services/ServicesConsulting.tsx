import { ArrowRight, Check, Lightbulb, ShieldCheck, Target, Zap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

const points = [
  {
    icon: Target,
    title: "Estratégia",
    description: "Identificamos objetivos, prioridades e oportunidades de transformação.",
  },
  {
    icon: Zap,
    title: "Tecnologia",
    description: "Avaliamos as tecnologias mais adequadas para cada necessidade.",
  },
  {
    icon: ShieldCheck,
    title: "Eficiência",
    description: "Encontramos formas de reduzir tarefas manuais e melhorar processos.",
  },
];

const activities = ["Análise de processos", "Transformação digital", "Planeamento tecnológico"];

export function ServicesConsulting() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28">
      {/* Luz decorativa de fundo */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl"
      />

      <ZContainer>
        <div className="relative mx-auto max-w-4xl">
          {/* Cabeçalho */}
          <div className="text-center">
            <ScrollReveal delay={0.05}>
              <motion.span
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-[#0F4C81]
                "
              >
                <motion.span
                  animate={shouldReduceMotion ? undefined : { rotate: [0, -8, 8, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <Lightbulb size={16} />
                </motion.span>
                Consultoria tecnológica
              </motion.span>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <h2
                className="
                  mt-4
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-950
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Antes de construir,
                <span className="text-[#0F4C81]"> entendemos.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <p
                className="
                  mx-auto
                  mt-5
                  max-w-2xl
                  text-base
                  leading-7
                  text-slate-600
                  sm:text-lg
                  sm:leading-8
                "
              >
                Nem todos os desafios precisam começar com software. A nossa consultoria ajuda a
                perceber primeiro o problema e só depois definir a melhor solução.
              </p>
            </ScrollReveal>
          </div>

          {/* Pontos */}
          <div
            className="
              mt-12
              grid
              gap-4
              md:grid-cols-3
            "
          >
            {points.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  key={point.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                    ease: "easeOut",
                  }}
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -6, transition: { duration: 0.25 } }
                  }
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-6
                    shadow-sm
                    transition-shadow
                    duration-300
                    hover:border-blue-200
                    hover:shadow-xl
                    hover:shadow-blue-950/5
                  "
                >
                  {/* Linha de destaque */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.25 + index * 0.12,
                    }}
                    className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-[#0078F8] to-[#00E860]"
                  />

                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { rotate: -7, scale: 1.08 }}
                    transition={{ duration: 0.25 }}
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      bg-blue-50
                      text-[#0F4C81]
                      transition-colors
                      duration-300
                      group-hover:bg-[#0078F8]
                      group-hover:text-white
                    "
                  >
                    <Icon size={19} />
                  </motion.div>

                  <h3 className="mt-5 font-bold text-slate-950">{point.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">{point.description}</p>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.25 }}
                    className="mt-5 h-0.5 w-8 origin-left rounded-full bg-[#0078F8]"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Lista e CTA */}
          <ScrollReveal delay={0.2}>
            <motion.div
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, transition: { duration: 0.25 } }
              }
              className="
                mt-8
                flex
                flex-col
                items-center
                justify-between
                gap-6
                rounded-2xl
                border
                border-slate-200
                bg-white
                px-6
                py-5
                shadow-sm
                sm:flex-row
                sm:px-7
              "
            >
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {activities.map((item, index) => (
                  <motion.span
                    key={item}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2 + index * 0.1,
                    }}
                    className="
                      flex
                      items-center
                      gap-2
                      text-sm
                      text-slate-700
                    "
                  >
                    <Check size={15} className="shrink-0 text-[#0F4C81]" />
                    {item}
                  </motion.span>
                ))}
              </div>

              <div className="shrink-0">
                <ZButton
                  variant="ghost"
                  className="
                    bg-transparent
                    text-[#0F4C81]
                    hover:bg-blue-50
                    hover:text-[#0078F8]
                  "
                  rightIcon={<ArrowRight size={17} />}
                >
                  Saber mais
                </ZButton>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </ZContainer>
    </section>
  );
}
