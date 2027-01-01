import { useEffect, useState } from "react";
import { ArrowRight, Check, Code2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

import { ScrollReveal } from "@/animations/ScrollReveal";
import { ZContainer } from "@/components/common/ZContainer";
import { ZButton } from "@/components/common/ZButton";

const features = [
  "Sistemas personalizados",
  "Arquitetura escalável",
  "Integração de APIs",
  "Automatização de processos",
];

const codeLines = [
  "const solution =",
  "  zenda.build(",
  "    business: yourBusiness",
  "    technology: modern",
  "    scalable: true",
  "  );",
];

const fullCode = codeLines.join("\n");

export function ServicesDevelopment() {
  const shouldReduceMotion = useReducedMotion();
  const [typedCharacters, setTypedCharacters] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const typingFinished = typedCharacters >= fullCode.length;

    const timeoutId = setTimeout(
      () => {
        if (typingFinished) {
          setTypedCharacters(0);
        } else {
          setTypedCharacters((current) => current + 1);
        }
      },
      typingFinished ? 1800 : 45,
    );

    return () => clearTimeout(timeoutId);
  }, [typedCharacters, shouldReduceMotion]);

  const visibleTypedCharacters = shouldReduceMotion ? fullCode.length : typedCharacters;

  const typingFinished = visibleTypedCharacters >= fullCode.length;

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
                <Code2 size={14} />
                Desenvolvimento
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
                Software criado para
                <span className="text-[#0F4C81]"> o seu negócio.</span>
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
                Desenvolvemos sistemas personalizados para empresas que precisam de mais do que uma
                solução pronta. Analisamos os processos do negócio e transformamos necessidades
                específicas em software funcional e escalável.
              </p>
            </ScrollReveal>

            <ul className="mt-7 space-y-3">
              {features.map((feature, index) => (
                <ScrollReveal key={feature} delay={0.3 + index * 0.08}>
                  <li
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
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08,
                        ease: "easeOut",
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

                    {feature}
                  </li>
                </ScrollReveal>
              ))}
            </ul>

            {/* CTA animado */}
            <ScrollReveal delay={0.65}>
              <motion.div
                className="relative inline-flex isolate"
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
                      opacity: [0.2, 0.5, 0.2],
                      scale: [0.95, 1.08, 0.95],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

                <ZButton
                  onClick={() => navigate("/contacto")}
                  className="
                    relative
                    cursor-pointer
                    shadow-lg
                    shadow-blue-950/20
                  "
                >
                  <span className="inline-flex items-center gap-3">
                    Falar sobre um projecto
                    <motion.span
                      animate={shouldReduceMotion ? undefined : { x: [0, 5, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight size={18} />
                    </motion.span>
                  </span>
                </ZButton>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Painel de código */}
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
              bg-slate-950
              p-6
              shadow-xl
              shadow-slate-200/40
              sm:p-8
            "
          >
            {/* Glow animado */}
            <motion.div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                -bottom-24
                -right-24
                h-56
                w-56
                rounded-full
                bg-blue-500/20
                blur-3xl
              "
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: [1, 1.2, 1],
                      opacity: [0.35, 0.7, 0.35],
                    }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Barra superior */}
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              </div>

              <span className="font-mono text-[10px] tracking-wider text-slate-500 sm:text-xs">
                zenda.solution.ts
              </span>
            </div>

            {/* Código com efeito de digitação */}
            <div
              aria-label="Exemplo de código da solução Zenda"
              className="
                relative
                mt-8
                min-h-[190px]
                space-y-4
                font-mono
                text-xs
                sm:text-sm
              "
            >
              {codeLines.map((line, index) => {
                const lineStart = codeLines
                  .slice(0, index)
                  .reduce((total, previousLine) => total + previousLine.length + 1, 0);

                const visibleCharacters = Math.max(
                  0,
                  Math.min(line.length, visibleTypedCharacters - lineStart),
                );

                const showCursor =
                  !typingFinished &&
                  visibleTypedCharacters >= lineStart &&
                  visibleTypedCharacters < lineStart + line.length;

                return (
                  <div
                    key={index}
                    className={
                      index === 0
                        ? "text-blue-300"
                        : index === 1 || index === 5
                          ? "pl-5 text-slate-400"
                          : "pl-10 text-slate-400"
                    }
                  >
                    <span>{line.slice(0, visibleCharacters)}</span>

                    {showCursor && (
                      <span
                        aria-hidden="true"
                        className="
                          ml-px
                          inline-block
                          h-4
                          w-[2px]
                          translate-y-[2px]
                          animate-pulse
                          bg-blue-300
                        "
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Estado final: só aparece após a digitação */}
            <motion.div
              initial={false}
              animate={typingFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
              aria-live="polite"
              className={`
                relative
                flex
                items-center
                gap-2
                border-t
                border-white/10
                pt-5
                text-green-300
                ${typingFinished ? "" : "pointer-events-none"}
              `}
            >
              <span>✓</span>
              solution.ready()
              <span className="ml-auto text-[10px] text-green-300/60">SUCCESS</span>
            </motion.div>
          </motion.div>
        </div>
      </ZContainer>
    </section>
  );
}
