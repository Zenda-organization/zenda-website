import { ArrowRight, Check, Globe2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

const solutions = [
  "Websites institucionais",
  "Plataformas web",
  "Aplicações mobile",
  "Interfaces responsivas",
];

export function ServicesWebMobile() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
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
          {/* Conteúdo */}
          <div className="max-w-xl">
            <ScrollReveal delay={0.05}>
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-blue-100
                  bg-blue-50
                  px-3
                  py-1
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-[#0F4C81]
                "
              >
                <Globe2 size={14} />
                Web & Mobile
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <h2
                className="
                  mt-5
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-950
                  sm:text-4xl
                  lg:text-5xl
                  lg:leading-[1.1]
                "
              >
                A sua presença digital
                <br />
                <span className="text-[#0F4C81]">começa aqui.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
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
                Criamos experiências digitais modernas que representam a sua marca, facilitam a
                interação com os seus clientes e funcionam em qualquer dispositivo.
              </p>
            </ScrollReveal>

            <ul className="mt-7 space-y-3">
              {solutions.map((solution, index) => (
                <ScrollReveal key={solution} delay={0.35 + index * 0.08}>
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
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0.7, opacity: 0 }}
                      whileInView={shouldReduceMotion ? undefined : { scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08,
                      }}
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
                    </motion.span>

                    {solution}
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
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                }}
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
                  Falar sobre o meu projeto
                </ZButton>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Visual Web & Mobile */}
          <div className="relative">
            {/* Glow de fundo */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-1/2
                  h-72
                  w-72
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-blue-100/70
                  blur-3xl
                "
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.35, 0.6, 0.35],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}

            {/* Desktop / Browser */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.94 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative
                z-10
                mx-auto
                max-w-lg
                rounded-3xl
                border
                border-slate-200
                bg-slate-50
                p-5
                shadow-xl
                shadow-slate-200/40
                sm:p-7
              "
            >
              <div
                className="
                  overflow-hidden
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                "
              >
                {/* Browser */}
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    border-b
                    border-slate-100
                    px-4
                    py-3
                  "
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

                  <div
                    className="
                      ml-3
                      h-5
                      flex-1
                      rounded-md
                      bg-slate-50
                    "
                  />
                </div>

                {/* Página web */}
                <div className="relative overflow-hidden p-5 sm:p-6">
                  {/* Navegação */}
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0078F8] text-xs font-bold text-white">
                        Z
                      </div>
                      <span className="text-xs font-bold text-slate-800">Sua Empresa</span>
                    </div>

                    <div className="hidden items-center gap-3 sm:flex">
                      <span className="h-1.5 w-8 rounded-full bg-slate-200" />
                      <span className="h-1.5 w-8 rounded-full bg-slate-200" />
                      <span className="h-1.5 w-8 rounded-full bg-slate-200" />
                    </div>

                    <div className="h-6 w-14 rounded-md bg-[#0078F8]" />
                  </motion.div>

                  {/* Hero da página */}
                  <div className="mt-7 grid grid-cols-2 items-center gap-3">
                    <div>
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.55 }}
                        style={{ transformOrigin: "left" }}
                        className="h-2 w-14 rounded-full bg-[#00E860]/70"
                      />

                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.65 }}
                        className="mt-3 space-y-2"
                      >
                        <p className="text-sm font-bold leading-tight text-slate-900 sm:text-lg">
                          O seu negócio
                          <span className="text-[#0078F8]"> merece mais.</span>
                        </p>
                        <div className="h-1.5 w-full rounded-full bg-slate-200" />
                        <div className="h-1.5 w-4/5 rounded-full bg-slate-100" />
                      </motion.div>

                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="mt-4 inline-flex rounded-md bg-[#0078F8] px-3 py-2 text-[8px] font-semibold text-white shadow-md shadow-blue-200"
                      >
                        Saber mais
                        <ArrowRight size={10} className="ml-2" />
                      </motion.div>
                    </div>

                    {/* Ilustração visual */}
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                      whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.7 }}
                      className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#0078F8] to-[#001030] sm:h-40"
                    >
                      <motion.div
                        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="absolute h-24 w-24 rounded-full border border-white/20"
                      />

                      <div className="absolute right-3 top-3 h-8 w-8 rounded-full bg-[#00E860]/30 blur-md" />

                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                        <Globe2 size={30} className="text-white" />
                      </div>

                      <div className="absolute bottom-3 left-3 h-1.5 w-12 rounded-full bg-white/40" />
                      <div className="absolute bottom-3 right-3 h-1.5 w-7 rounded-full bg-[#00E860]" />
                    </motion.div>
                  </div>

                  {/* Cartões de funcionalidades */}
                  <div className="mt-6 grid grid-cols-3 gap-2">
                    {[
                      { title: "Inovação", color: "bg-blue-50", accent: "bg-[#0078F8]" },
                      { title: "Tecnologia", color: "bg-green-50", accent: "bg-[#00C968]" },
                      { title: "Resultados", color: "bg-slate-50", accent: "bg-slate-500" },
                    ].map((item, index) => (
                      <motion.div
                        key={item.title}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.9 + index * 0.12 }}
                        className={`rounded-xl border border-slate-100 ${item.color} p-3`}
                      >
                        <div className={`h-5 w-5 rounded-md ${item.accent} opacity-80`} />
                        <p className="mt-3 text-[9px] font-semibold text-slate-700">{item.title}</p>
                        <div className="mt-2 h-1 w-full rounded-full bg-slate-200" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mobile */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 35, y: 20, rotate: 5 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.9 },
                x: { duration: 0.7, delay: 0.9 },
                rotate: { duration: 0.7, delay: 0.9 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.6,
                },
              }}
              className="
                absolute
                -bottom-5
                -right-3
                z-20
                w-28
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-2
                shadow-xl
                sm:-right-5
                sm:w-32
              "
            >
              <div className="rounded-xl bg-slate-50 p-2.5">
                {/* Cabeçalho da aplicação */}
                <div className="flex items-center justify-between">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0078F8] text-[9px] font-bold text-white">
                    Z
                  </div>

                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  </div>
                </div>

                {/* Boas-vindas */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.2 }}
                  className="mt-2.5"
                >
                  <p className="text-[8px] text-slate-400">Bem-vindo de volta</p>
                  <p className="mt-0.5 text-[10px] font-bold text-slate-800">Visão geral</p>
                </motion.div>

                {/* Cartão principal */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.35 }}
                  className="mt-2 overflow-hidden rounded-lg bg-gradient-to-br from-[#0078F8] to-[#001030] p-2.5"
                >
                  <p className="text-[7px] text-white/70">Resumo da actividade</p>
                  <p className="mt-1 text-base font-bold text-white">+24%</p>

                  <div className="mt-2 flex h-6 items-end gap-1">
                    {[30, 55, 40, 75, 60, 90].map((height, index) => (
                      <motion.div
                        key={index}
                        initial={shouldReduceMotion ? false : { height: 0 }}
                        whileInView={shouldReduceMotion ? undefined : { height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 1.5 + index * 0.08,
                        }}
                        className="flex-1 rounded-t-sm bg-white/70"
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Indicadores */}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {[0, 1].map((item) => (
                    <motion.div
                      key={item}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 1.8 + item * 0.1 }}
                      className="rounded-lg border border-slate-100 bg-white p-2"
                    >
                      <div className="h-2 w-5 rounded-full bg-blue-100" />
                      <div className="mt-1.5 h-2 w-8 rounded-full bg-slate-200" />
                    </motion.div>
                  ))}
                </div>

                {/* Navegação inferior */}
                <div className="mt-2.5 flex items-center justify-around border-t border-slate-200 pt-2">
                  <span className="h-2 w-5 rounded-full bg-[#0078F8]" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </ZContainer>
    </section>
  );
}
