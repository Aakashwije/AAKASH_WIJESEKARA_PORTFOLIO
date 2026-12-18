import { motion as Motion, useReducedMotion } from "framer-motion";
import { SIGNATURE_GLYPHS } from "./signaturePaths";

// Intro timeline (seconds)
const DRAW_START = 0.25;
const DRAW_STAGGER = 0.26;
const DRAW_DURATION = 0.75;
const FILL_START = DRAW_START + DRAW_STAGGER * 3;
const SWOOSH_START = DRAW_START + DRAW_STAGGER * (SIGNATURE_GLYPHS.length - 1) + 0.25;
const SHEEN_START = SWOOSH_START + 0.35;
const NAME_START = SWOOSH_START + 0.15;

const EASE = [0.22, 1, 0.36, 1];
const SURNAME = "WIJESEKARA";

// Signature glyphs + flourish live in this coordinate space.
const VIEWBOX = "0 14 416 176";
const SWOOSH_PATH = "M34 174 C 120 156, 236 194, 404 162";

function Loader({ onSkip }) {
  const reducedMotion = useReducedMotion();

  return (
    <Motion.div
      role="status"
      aria-label="Loading Aakash Wijesekara's portfolio"
      className="fixed inset-0 z-[9999] overflow-hidden"
      exit={{ opacity: 0.999, transition: { duration: 0.95 } }}
    >
      {/* Split curtain panels: slide apart on exit to reveal the site */}
      <Motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-[#1a1d23]"
        exit={{ y: "-100%", transition: { duration: 0.85, delay: 0.1, ease: [0.76, 0, 0.24, 1] } }}
      />
      <Motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#1a1d23]"
        exit={{ y: "100%", transition: { duration: 0.85, delay: 0.1, ease: [0.76, 0, 0.24, 1] } }}
      />

      {/* Seam glow line that flashes as the curtain opens */}
      <Motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        exit={{
          scaleX: [0, 1, 1],
          opacity: [0, 1, 0],
          transition: { duration: 0.7, times: [0, 0.4, 1], ease: "easeOut" },
        }}
      />

      {/* Ambient radial glow */}
      <Motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[42rem] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.14),transparent_65%)]"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        transition={{ duration: 1.6, ease: EASE }}
      />

      {/* Center content */}
      <Motion.div
        className="relative flex h-full flex-col items-center justify-center px-6"
        exit={{
          opacity: 0,
          scale: 1.06,
          filter: "blur(8px)",
          transition: { duration: 0.4, ease: "easeIn" },
        }}
      >
        <svg
          viewBox={VIEWBOX}
          className="w-[min(82vw,34rem)] overflow-visible drop-shadow-[0_0_18px_rgba(250,204,21,0.28)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sigFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="45%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="sigSheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="sigClip">
              {SIGNATURE_GLYPHS.map((g, i) => (
                <path key={i} d={g.d} />
              ))}
            </clipPath>
          </defs>

          {/* Handwritten glyphs: stroke draws on, then the gold fill floods in */}
          {SIGNATURE_GLYPHS.map((g, i) => {
            const drawDelay = DRAW_START + i * DRAW_STAGGER;
            return (
              <Motion.path
                key={i}
                d={g.d}
                fill="url(#sigFill)"
                stroke="#facc15"
                strokeWidth={1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={
                  reducedMotion
                    ? { pathLength: 1, fillOpacity: 1, strokeOpacity: 0 }
                    : { pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }
                }
                animate={{ pathLength: 1, fillOpacity: 1, strokeOpacity: 0.35 }}
                transition={{
                  pathLength: { duration: DRAW_DURATION, delay: drawDelay, ease: [0.65, 0, 0.35, 1] },
                  fillOpacity: { duration: 0.7, delay: Math.max(FILL_START, drawDelay + DRAW_DURATION * 0.7), ease: "easeOut" },
                  strokeOpacity: { duration: 0.6, delay: drawDelay + DRAW_DURATION },
                }}
              />
            );
          })}

          {/* Underline flourish */}
          <Motion.path
            d={SWOOSH_PATH}
            fill="none"
            stroke="url(#sigFill)"
            strokeWidth={2.4}
            strokeLinecap="round"
            initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 0.65, delay: SWOOSH_START, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.1, delay: SWOOSH_START },
            }}
          />

          {/* Light sheen sweeping across the finished signature */}
          {!reducedMotion && (
            <g clipPath="url(#sigClip)">
              <Motion.rect
                y="14"
                width="90"
                height="176"
                fill="url(#sigSheen)"
                initial={{ x: -120 }}
                animate={{ x: 460 }}
                transition={{ duration: 0.9, delay: SHEEN_START, ease: "easeInOut" }}
              />
            </g>
          )}
        </svg>

        {/* Surname: letters rise in with wide tracking */}
        <div className="mt-4 flex gap-[0.45em] text-sm font-semibold text-gray-300 sm:mt-5 sm:text-base">
          {SURNAME.split("").map((char, i) => (
            <Motion.span
              key={i}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: NAME_START + i * 0.04, ease: EASE }}
            >
              {char}
            </Motion.span>
          ))}
        </div>

        <Motion.p
          className="mt-3 text-[11px] tracking-[0.3em] text-yellow-400/80 sm:text-xs"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: NAME_START + 0.45, ease: EASE }}
        >
          SOFTWARE ENGINEER · OPEN SOURCE
        </Motion.p>
      </Motion.div>

      {/* Skip intro */}
      {onSkip && (
        <Motion.button
          type="button"
          onClick={onSkip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 cursor-pointer rounded-full border border-white/10 px-4 py-1.5 text-xs tracking-widest text-gray-400 transition hover:border-yellow-400/60 hover:text-yellow-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
        >
          SKIP INTRO
        </Motion.button>
      )}
    </Motion.div>
  );
}

export { Loader };
export default Loader;
