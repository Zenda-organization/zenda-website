import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

export function ServicesCTA() {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <ZContainer>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.98 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="
            relative
            overflow-hidden
            rounded-3xl
            bg-[#0F4C81]
            px-7
            py-14
            text-center
            sm:px-10
            sm:py-16
            lg:px-16
            lg:py-20
          "
        >
          {/* Elementos decorativos */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="
              pointer-events-none
              absolute
              -right-24
              -top-32
              h-72
              w-72
              rounded-full
              bg-white/10
              blur-3xl
            "
          />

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
              left-1/4
              h-80
              w-80
              rounded-full
              bg-blue-300/10
              blur-3xl
            "
          />

          <div className="relative mx-auto max-w-3xl">
            <ScrollReveal delay={0.15}>
              <span
                className="
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-blue-100
                "
              >
                Vamos conversar
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <h2
                className="
                  mt-4
                  text-3xl
                  font-bold
                  tracking-tight
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Tem uma ideia?
                <br />
                Vamos transformá-la em realidade.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <p
                className="
                  mx-auto
                  mt-5
                  max-w-xl
                  text-base
                  leading-7
                  text-blue-100
                  sm:text-lg
                  sm:leading-8
                "
              >
                Conte-nos o que pretende alcançar e vamos encontrar juntos a melhor solução
                tecnológica para o seu negócio.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <div className="mt-8 flex justify-center">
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
