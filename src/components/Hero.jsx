import { useRef } from "react";
import {
  motion as Motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import heroImg from "../assets/hero.png";
import resume from "../assets/Aakash_cv.pdf";
import TechBackground from "./TechBackground";
import { Magnetic } from "./MotionPrimitives";
import { EASE_OUT_EXPO } from "./motionConstants";

function Hero() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#242629]"
    >
      <TechBackground />

      <div className="hero-layout">
        <Motion.div
          style={reducedMotion ? undefined : { y: textY }}
          className="hero-primary flex flex-col items-center text-white lg:items-start"
        >
          <h1 className="text-[clamp(2.75rem,13vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white lg:text-6xl xl:text-7xl 2xl:text-8xl">
            <span className="block overflow-hidden">
              <Motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="block"
              >
                Aakash
              </Motion.span>
            </span>
            <span className="block overflow-hidden">
              <Motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="block"
              >
                Wijesekara
                <Motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 18,
                    delay: 0.55,
                  }}
                  className="ml-1 inline-block text-yellow-400"
                >
                  .
                </Motion.span>
              </Motion.span>
            </span>
          </h1>

          <Motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.35, ease: EASE_OUT_EXPO }}
            className="my-5 h-0.5 w-12 origin-center bg-yellow-400 sm:my-6 lg:origin-left"
          />
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT_EXPO }}
          className="hero-actions flex max-w-sm flex-col gap-3 min-[360px]:max-w-none min-[360px]:flex-row lg:w-auto lg:flex-col xl:flex-row"
        >
          <Magnetic className="w-full min-[360px]:w-auto">
            <a
              href={resume}
              download
              className="inline-flex min-h-12 w-full items-center justify-center border-2 border-yellow-400 px-4 py-3 text-sm font-semibold tracking-wide text-yellow-400 transition duration-300 hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_24px_rgba(250,204,21,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#242629] min-[360px]:w-auto sm:px-7 sm:text-base"
            >
              MY RESUME
            </a>
          </Magnetic>

          <Magnetic className="w-full min-[360px]:w-auto">
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center border-2 border-yellow-400 px-4 py-3 text-sm font-semibold tracking-wide text-yellow-400 transition duration-300 hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_24px_rgba(250,204,21,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#242629] min-[360px]:w-auto sm:px-7 sm:text-base"
            >
              CONTACT ME
            </a>
          </Magnetic>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
          style={
            reducedMotion
              ? undefined
              : { y: portraitY, scale: portraitScale }
          }
          className="hero-portrait"
        >
          <img
            src={heroImg}
            alt="Portrait of Aakash Wijesekara"
            width="1024"
            height="1536"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none drop-shadow-2xl"
          />
        </Motion.div>

        <Motion.div
          style={reducedMotion ? undefined : { y: textY }}
          className="hero-intro text-white"
        >
          <Motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="mb-3 text-xs font-medium tracking-[0.22em] text-yellow-400 sm:text-sm"
          >
            INTRODUCTION
          </Motion.p>

          <Motion.h2
            initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT_EXPO }}
            className="mb-4 text-[clamp(1.65rem,7vw,2.5rem)] font-bold leading-tight text-white lg:text-3xl xl:text-4xl 2xl:text-5xl"
          >
            UNDERGRADUATE
            <span className="block">COMPUTER SCIENCE</span>
            <span className="block">STUDENT</span>
          </Motion.h2>

          <Motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT_EXPO }}
            className="text-base text-gray-300 sm:text-lg"
          >
            Software Engineer Intern{" "}
            <span className="whitespace-nowrap text-yellow-400">@ WSO2</span>
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52, ease: EASE_OUT_EXPO }}
            className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            <Motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="#open-source"
              className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-400 transition hover:border-yellow-400 hover:bg-yellow-400/20"
            >
              Apache Fineract Contributor
            </Motion.a>
            <Motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="#certificates"
              className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-400 transition hover:border-yellow-400 hover:bg-yellow-400/20"
            >
              NVIDIA 6G Developer Program
            </Motion.a>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}

export { Hero };
export default Hero;
