import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion as Motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { EASE_OUT_EXPO } from "./motionConstants";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 shadow-[0_0_12px_rgba(250,204,21,0.75)]"
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "center",
  className = "mb-10 sm:mb-14 lg:mb-16",
}) {
  const isLeft = align === "left";

  return (
    <Motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
      viewport={{ once: true, amount: 0.4 }}
      className={`${isLeft ? "text-center md:text-left" : "text-center"} ${className}`}
    >
      {eyebrow && (
        <Motion.p
          initial={{ opacity: 0, y: 12, letterSpacing: "0.24em" }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: "0.14em" }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-3 text-xs font-semibold uppercase text-yellow-400 sm:text-sm"
        >
          {eyebrow}
        </Motion.p>
      )}

      <Motion.h2
        initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
        viewport={{ once: true, amount: 0.4 }}
        className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
      >
        {title}
        {accent && <span className="text-yellow-400"> {accent}</span>}
      </Motion.h2>

      <Motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
        viewport={{ once: true, amount: 0.4 }}
        className={`mt-4 h-[2px] w-16 origin-center bg-gradient-to-r from-transparent via-yellow-400 to-transparent ${
          isLeft ? "mx-auto md:mx-0 md:origin-left md:from-yellow-400 md:to-transparent" : "mx-auto"
        }`}
      />

      {subtitle && (
        <Motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
          viewport={{ once: true, amount: 0.4 }}
          className={`mt-4 max-w-2xl text-sm text-gray-400 sm:text-base ${
            isLeft ? "mx-auto md:mx-0" : "mx-auto"
          }`}
        >
          {subtitle}
        </Motion.p>
      )}
    </Motion.div>
  );
}

export function SpotlightCard({
  children,
  className = "",
  surfaceClassName = "bg-[#1f2226]",
  glowColor = "250, 204, 21",
  delay = 0,
  hoverLift = -5,
  as = "div",
  ...rest
}) {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(${glowColor}, 0.14), transparent 72%)`;
  const borderGlow = useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(${glowColor}, 0.55), transparent 75%)`;

  const handleMouseMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const Component = as === "article" ? Motion.article : Motion.div;

  return (
    <Component
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 30, scale: 0.97 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={reducedMotion ? undefined : { y: hoverLift }}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-xl p-[1px] ${className}`}
      {...rest}
    >
      {!reducedMotion && (
        <Motion.div
          aria-hidden="true"
          style={{ background: borderGlow }}
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div
        className={`relative h-full overflow-hidden rounded-[11px] border border-white/5 transition-colors duration-300 group-hover:border-yellow-400/30 ${surfaceClassName}`}
      >
        {!reducedMotion && (
          <Motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </div>
    </Component>
  );
}

export function Magnetic({ children, strength = 0.22, className = "" }) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Motion.div
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </Motion.div>
  );
}

export function AnimatedCounter({ target, suffix = "", duration = 1.4 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;
    if (reducedMotion) {
      const id = requestAnimationFrame(() => setDisplay(target));
      return () => cancelAnimationFrame(id);
    }

    const controls = animate(0, target, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, target, duration, reducedMotion]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
