import { ArrowRight, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";

import { fadeIn, slideUp } from "@/animations";

export function AboutCTA() {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <ZContainer>
        <motion.div
          className="
            relative
            overflow-hidden
            rounded-3xl
            bg-[#0F4C81]
            px-7
            py-14
            sm:px-10
            sm:py-16
            lg:px-16
            lg:py-20
          "
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={fadeIn}
        >
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -right-32
              -top-32
              h-80
              w-80
              rounded-full
              bg-white/10
              blur-3xl
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -bottom-40
              left-1/3
              h-96
              w-96
              rounded-full
              bg-blue-300/10
              blur-3xl
            "
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <motion.div
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              variants={fadeIn}
              className="
                mx-auto
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                bg-white/10
                text-white
              "
            >
              <MessageCircle size={21} />
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              variants={slideUp}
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
              Tem um desafio?
              <br />
              Vamos construir a solução.
            </motion.h2>

            <motion.p
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              variants={slideUp}
              transition={{
                delay: shouldReduceMotion ? 0 : 0.1,
              }}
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
              Conte-nos o que precisa e descubra como a Zenda pode transformar o seu desafio numa
              solução digital.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              variants={slideUp}
              transition={{
                delay: shouldReduceMotion ? 0 : 0.2,
              }}
              className="mt-8 flex justify-center"
            >
              <motion.div
                className="relative isolate"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: [1, 1.025, 1],
                      }
                }
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              >
                {!shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -inset-2
                      rounded-xl
                      bg-gradient-to-r
                      from-[#0078F8]
                      via-[#00E860]
                      to-[#0078F8]
                      blur-md
                    "
                    animate={{
                      opacity: [0.25, 0.65, 0.25],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

                <ZButton
                  variant="secondary"
                  size="lg"
                  className="
                    relative
                    z-10
                    cursor-pointer
                    shadow-lg
                    transition-shadow
                    duration-300
                    hover:shadow-xl
                  "
                  rightIcon={<ArrowRight size={18} />}
                  onClick={() => navigate("/contacto")}
                >
                  Falar com a Zenda
                </ZButton>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </ZContainer>
    </section>
  );
}
