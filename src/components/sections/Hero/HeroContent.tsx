import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ZButton } from "@/components/common/ZButton";

import { slideUp } from "@/animations";

export function HeroContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative z-10 max-w-2xl"
      initial={shouldReduceMotion ? false : "hidden"}
      animate={shouldReduceMotion ? undefined : "visible"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
    >
      <motion.h1
        variants={slideUp}
        className="
          max-w-3xl
          text-4xl
          font-bold
          leading-[1.08]
          tracking-[-0.04em]
          text-slate-950
          sm:text-5xl
          lg:text-6xl
          xl:text-[4.5rem]
        "
      >
        Transformamos ideias em <span className="text-primary">soluções digitais.</span>
      </motion.h1>

      <motion.p
        variants={slideUp}
        className="
          mt-6
          max-w-xl
          text-base
          leading-7
          text-slate-600
          sm:text-lg
          sm:leading-8
        "
      >
        Tecnologia que acelera o crescimento do seu negócio. Desenvolvemos soluções digitais
        pensadas para simplificar processos, aumentar resultados e preparar empresas para o futuro.
      </motion.p>

      <motion.div
        variants={slideUp}
        className="
          mt-8
          flex
          flex-col
          gap-3
          sm:flex-row
        "
      >
        <ZButton size="lg" className="group">
          Solicitar Demonstração
          <ArrowRight
            size={18}
            className="
              ml-2
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />
        </ZButton>

        <ZButton size="lg" variant="outline">
          Conhecer a Zenda
        </ZButton>
      </motion.div>
    </motion.div>
  );
}
