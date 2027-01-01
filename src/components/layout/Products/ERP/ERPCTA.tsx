import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

export function ERPCTA() {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <ZContainer>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.98 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="
            relative
            overflow-hidden
            rounded-[2rem]
            bg-[#0F4C81]
            px-6
            py-14
            sm:px-10
            sm:py-16
            lg:px-16
            lg:py-20
          "
        >
          {/* Glow superior */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="
              pointer-events-none
              absolute
              -right-32
              -top-32
              h-80
              w-80
              rounded-full
              bg-white/10
              blur-[100px]
            "
          />

          {/* Glow inferior */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.15, ease: "easeOut" }}
            className="
              pointer-events-none
              absolute
              -bottom-40
              -left-20
              h-72
              w-72
              rounded-full
              bg-blue-300/10
              blur-[100px]
            "
          />

          {/* Conteúdo */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {/* Badge */}
            <ScrollReveal delay={0.15}>
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-3
                  py-1.5
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.16em]
                  text-white/90
                "
              >
                <motion.span
                  animate={shouldReduceMotion ? undefined : { rotate: [0, 12, -12, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <Sparkles size={14} />
                </motion.span>
                Zenda ERP
              </motion.div>
            </ScrollReveal>

            {/* Título */}
            <ScrollReveal delay={0.25}>
              <h2
                className="
                  mt-6
                  text-3xl
                  font-bold
                  tracking-tight
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                  lg:leading-[1.1]
                "
              >
                Pronto para simplificar
                <br className="hidden sm:block" />
                <span className="text-blue-100">a gestão do seu negócio?</span>
              </h2>
            </ScrollReveal>

            {/* Descrição */}
            <ScrollReveal delay={0.35}>
              <p
                className="
                  mx-auto
                  mt-5
                  max-w-2xl
                  text-base
                  leading-7
                  text-blue-100/80
                  sm:text-lg
                  sm:leading-8
                "
              >
                Descubra como o Zenda ERP pode ajudar a sua empresa a centralizar operações, ganhar
                produtividade e crescer com maior controlo.
              </p>
            </ScrollReveal>

            {/* Botões */}
            <ScrollReveal delay={0.5}>
              <div
                className="
                  mt-8
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-3
                  sm:flex-row
                "
              >
                {/* CTA principal */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { scale: [1, 1.025, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className="relative"
                >
                  <motion.div
                    aria-hidden="true"
                    animate={shouldReduceMotion ? undefined : { opacity: [0.3, 0.65, 0.3] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="
                      absolute
                      -inset-1.5
                      rounded-2xl
                      bg-gradient-to-r
                      from-[#0078F8]
                      to-[#00E860]
                      opacity-60
                      blur-md
                    "
                  />

                  <ZButton
                    variant="secondary"
                    size="lg"
                    onClick={() => navigate("/contacto")}
                    className="relative cursor-pointer shadow-lg shadow-slate-950/15"
                    rightIcon={
                      <motion.span
                        animate={shouldReduceMotion ? undefined : { x: [0, 4, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight size={18} />
                      </motion.span>
                    }
                  >
                    Solicitar Demonstração
                  </ZButton>
                </motion.div>

                {/* CTA secundário */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.25 }}
                >
                  <ZButton
                    variant="ghost"
                    size="lg"
                    onClick={() => navigate("/contacto")}
                    className="
                      cursor-pointer
                      border
                      border-white/30
                      bg-transparent
                      text-white
                      hover:border-white/50
                      hover:bg-white/10
                      hover:text-white
                    "
                  >
                    Falar com a Zenda
                  </ZButton>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
        </motion.div>
      </ZContainer>
    </section>
  );
}
