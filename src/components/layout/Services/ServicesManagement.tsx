import { ArrowRight, BarChart3, Check, Database, LayoutDashboard } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

const modules = [
  "Clientes e contactos",
  "Vendas e faturação",
  "Gestão de stock",
  "Relatórios e indicadores",
];

const chartBars = [35, 48, 42, 65, 58, 74, 68, 88];

export function ServicesManagement() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28">
      <ZContainer>
        <div
          className="
            grid
            items-center
            gap-12
            lg:grid-cols-2
            lg:gap-20
          "
        >
          {/* Dashboard animado */}
          <div
            className="
              relative
              order-2
              lg:order-1
            "
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.96 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-5
                shadow-xl
                shadow-slate-200/50
                sm:p-7
              "
            >
              {/* Brilho de fundo */}
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -right-24
                    -top-24
                    h-56
                    w-56
                    rounded-full
                    bg-blue-100/70
                    blur-3xl
                  "
                  animate={{
                    opacity: [0.35, 0.65, 0.35],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}

              {/* Header */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="
                  relative
                  flex
                  items-center
                  justify-between
                  border-b
                  border-slate-100
                  pb-5
                "
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={shouldReduceMotion ? undefined : { rotate: [0, -5, 5, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      bg-blue-50
                      text-[#0F4C81]
                    "
                  >
                    <LayoutDashboard size={18} />
                  </motion.div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">Gestão empresarial</p>

                    <p className="text-xs text-slate-500">Visão geral</p>
                  </div>
                </div>

                <BarChart3 size={20} className="text-[#0F4C81]" />
              </motion.div>

              {/* Indicadores */}
              <div className="relative grid grid-cols-2 gap-3 py-6">
                {[
                  {
                    label: "Vendas",
                    value: "+24%",
                  },
                  {
                    label: "Clientes",
                    value: "1.248",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + index * 0.15,
                      ease: "easeOut",
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    className="
                      rounded-2xl
                      border
                      border-slate-100
                      bg-slate-50
                      p-4
                      transition-shadow
                      hover:shadow-md
                    "
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>

                    <motion.p
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: 0.6 + index * 0.15,
                      }}
                      className="mt-2 text-2xl font-bold text-slate-950"
                    >
                      {item.value}
                    </motion.p>
                  </motion.div>
                ))}
              </div>

              {/* Gráfico */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="
                  relative
                  rounded-2xl
                  border
                  border-slate-100
                  bg-white
                  p-4
                "
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">Desempenho</span>

                  <span className="text-xs text-slate-400">Este mês</span>
                </div>

                <div className="mt-5 flex h-24 items-end gap-2">
                  {chartBars.map((height, index) => (
                    <motion.div
                      key={index}
                      initial={shouldReduceMotion ? false : { height: 0 }}
                      whileInView={shouldReduceMotion ? undefined : { height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.7,
                        delay: 0.8 + index * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="
                        flex-1
                        rounded-t-md
                        bg-gradient-to-t
                        from-[#0078F8]
                        to-blue-300
                      "
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Cartão flutuante */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20, x: 10 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -7, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.5, delay: 1 },
                x: { duration: 0.5, delay: 1 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                },
              }}
              className="
                absolute
                -bottom-5
                -right-3
                z-10
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                shadow-lg
                sm:-right-5
              "
            >
              <div
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  bg-blue-50
                  text-[#0F4C81]
                "
              >
                <Database size={17} />
              </div>

              <div>
                <p className="text-xs text-slate-500">Dados centralizados</p>

                <p className="text-sm font-semibold text-slate-900">Tudo num só lugar</p>
              </div>
            </motion.div>
          </div>

          {/* Conteúdo */}
          <div
            className="
              order-1
              max-w-xl
              lg:order-2
            "
          >
            <ScrollReveal delay={0.1}>
              <span
                className="
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-[#0F4C81]
                "
              >
                Sistemas de gestão
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h2
                className="
                  mt-3
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-950
                  sm:text-4xl
                  lg:text-5xl
                  lg:leading-[1.1]
                "
              >
                Mais controlo.
                <br />
                <span className="text-[#0F4C81]">Mais clareza.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p
                className="
                  mt-6
                  text-base
                  leading-7
                  text-slate-600
                  sm:text-lg
                  sm:leading-8
                "
              >
                Criamos sistemas que centralizam a informação e ajudam empresas a tomar decisões com
                mais rapidez e segurança.
              </p>
            </ScrollReveal>

            <ul className="mt-7 space-y-3">
              {modules.map((module, index) => (
                <ScrollReveal key={module} delay={0.4 + index * 0.08}>
                  <motion.li
                    whileHover={shouldReduceMotion ? undefined : { x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="
                      flex
                      items-center
                      gap-3
                      text-sm
                      text-slate-700
                    "
                  >
                    <span
                      className="
                        flex
                        h-5
                        w-5
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-blue-50
                        text-[#0F4C81]
                      "
                    >
                      <Check size={13} strokeWidth={2.5} />
                    </span>

                    {module}
                  </motion.li>
                </ScrollReveal>
              ))}
            </ul>

            {/* CTA */}
            <ScrollReveal delay={0.75}>
              <motion.div
                className="relative mt-8 inline-flex isolate"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.025 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -inset-2
                      -z-10
                      rounded-xl
                      bg-gradient-to-r
                      from-[#0078F8]
                      via-[#00E860]
                      to-[#0078F8]
                      blur-lg
                    "
                    animate={{
                      opacity: [0.15, 0.4, 0.15],
                      scale: [0.96, 1.06, 0.96],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

                <ZButton
                  variant="primary"
                  rightIcon={
                    <motion.span
                      animate={shouldReduceMotion ? undefined : { x: [0, 4, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight size={17} />
                    </motion.span>
                  }
                >
                  Conhecer o Zenda ERP
                </ZButton>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </ZContainer>
    </section>
  );
}
