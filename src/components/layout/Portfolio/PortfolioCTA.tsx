import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

export function PortfolioCTA() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pb-20 sm:pb-24 lg:pb-28">
      <ZContainer>
        <div className="relative overflow-hidden rounded-3xl bg-[#0F4C81] px-7 py-12 text-center sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          {/* Glows decorativos */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.75, 0.4],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1.1, 1, 1.1],
                    opacity: [0.4, 0.7, 0.4],
                  }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <ScrollReveal delay={0.05}>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
                O próximo projeto pode ser o seu
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Tem uma ideia?
                <br />
                Vamos transformá-la.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
                Fale connosco sobre o seu projeto e descubra como podemos criar uma solução digital
                à medida das suas necessidades.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <motion.div
                className="relative mt-8 inline-flex"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.035 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-xl bg-gradient-to-r from-[#0078F8] to-[#00E860] opacity-60 blur-md"
                    animate={{ opacity: [0.35, 0.7, 0.35] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

                <ZButton
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/contacto")}
                  className="relative cursor-pointer shadow-lg shadow-slate-950/15"
                  rightIcon={
                    <motion.span
                      className="inline-flex"
                      animate={shouldReduceMotion ? undefined : { x: [0, 4, 0] }}
                      transition={{
                        duration: 1.6,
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
            </ScrollReveal>
          </div>
        </div>
      </ZContainer>
    </section>
  );
}
