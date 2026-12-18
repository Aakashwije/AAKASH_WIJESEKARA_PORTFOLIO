import { useEffect, useRef, useState } from "react";
import { motion as Motion, useInView, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

const MAIN_Y = 122;
const LOOP_MS = 8200;
const EASE = [0.65, 0, 0.35, 1];

// Desktop horizontal branches — labels placed cleanly outside the curves
const DESKTOP_BRANCHES = [
  {
    repo: "wso2/api-platform",
    title: "feat: multi-provider LLM routing",
    rgb: "34, 211, 238",
    d: "M75 122 C 105 122, 105 64, 135 64 L 225 64 C 255 64, 255 122, 285 122",
    commits: [
      [155, 64],
      [190, 64],
      [220, 64],
    ],
    merge: [285, 122],
    repoPos: [180, 24],
    titlePos: [180, 42],
    dir: "up",
  },
  {
    repo: "wso2/gateway-controllers",
    title: "feat: MCP schema guardrail",
    rgb: "167, 139, 250",
    d: "M315 122 C 345 122, 345 180, 375 180 L 465 180 C 495 180, 495 122, 525 122",
    commits: [
      [395, 180],
      [430, 180],
      [460, 180],
    ],
    merge: [525, 122],
    repoPos: [420, 208],
    titlePos: [420, 224],
    dir: "down",
  },
  {
    repo: "apache/fineract",
    title: "FINERACT-3076: QueryDSL",
    rgb: "74, 222, 128",
    d: "M555 122 C 585 122, 585 64, 615 64 L 705 64 C 735 64, 735 122, 765 122",
    commits: [
      [635, 64],
      [670, 64],
      [700, 64],
    ],
    merge: [765, 122],
    repoPos: [660, 24],
    titlePos: [660, 42],
    dir: "up",
  },
];

const DESKTOP_MAIN_COMMITS = [40, 300, 540];

// Mobile vertical branches — main trunk at x=30, arcs go right to x=72
const MOBILE_BRANCHES = [
  {
    repo: "wso2/api-platform",
    title: "feat: multi-provider LLM routing",
    rgb: "34, 211, 238",
    d: "M30 28 C 30 46, 72 46, 72 64 L 72 96 C 72 114, 30 114, 30 132",
    commits: [
      [72, 68],
      [72, 92],
    ],
    merge: [30, 132],
    textY: 74,
  },
  {
    repo: "wso2/gateway-controllers",
    title: "feat: MCP schema guardrail",
    rgb: "167, 139, 250",
    d: "M30 156 C 30 174, 72 174, 72 192 L 72 224 C 72 242, 30 242, 30 260",
    commits: [
      [72, 196],
      [72, 220],
    ],
    merge: [30, 260],
    textY: 202,
  },
  {
    repo: "apache/fineract",
    title: "FINERACT-3076: QueryDSL",
    rgb: "74, 222, 128",
    d: "M30 284 C 30 302, 72 302, 72 320 L 72 352 C 72 370, 30 370, 30 388",
    commits: [
      [72, 324],
      [72, 348],
    ],
    merge: [30, 388],
    textY: 330,
  },
];

const MOBILE_MAIN_COMMITS = [18, 144, 272];

function DesktopGraphRun({ reducedMotion }) {
  const t = (delay) => (reducedMotion ? 0 : delay);
  const dur = (d) => (reducedMotion ? 0 : d);

  return (
    <>
      <Motion.path
        d="M30 122 L 785 122"
        stroke="#facc15"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: dur(5.4), ease: "linear" }}
      />

      {DESKTOP_MAIN_COMMITS.map((x, i) => (
        <Motion.circle
          key={x}
          cx={x}
          cy={MAIN_Y}
          r="5"
          fill="#1f2226"
          stroke="#facc15"
          strokeWidth="2.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 18,
            delay: t(0.1 + i * 1.75),
          }}
        />
      ))}

      {DESKTOP_BRANCHES.map((b, i) => {
        const start = 0.45 + i * 1.75;
        const color = `rgb(${b.rgb})`;
        return (
          <g key={b.repo}>
            <Motion.path
              d={b.d}
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: dur(1.4), delay: t(start), ease: EASE }}
            />

            {b.commits.map(([cx, cy], j) => (
              <Motion.circle
                key={cx}
                cx={cx}
                cy={cy}
                r="4.5"
                fill={color}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 16,
                  delay: t(start + 0.35 + j * 0.2),
                }}
              />
            ))}

            <Motion.circle
              cx={b.merge[0]}
              cy={b.merge[1]}
              r="7"
              fill={color}
              stroke="#1f2226"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 14,
                delay: t(start + 1.35),
              }}
            />

            {!reducedMotion && (
              <Motion.circle
                cx={b.merge[0]}
                cy={b.merge[1]}
                r="7"
                fill="none"
                stroke={color}
                strokeWidth="2"
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 3.1, opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 0.9,
                  delay: start + 1.4,
                  ease: "easeOut",
                }}
                style={{
                  transformOrigin: `${b.merge[0]}px ${b.merge[1]}px`,
                  transformBox: "view-box",
                }}
              />
            )}

            <Motion.g
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.4), delay: t(start + 1.45) }}
            >
              <rect
                x={b.merge[0] - 26}
                y={b.dir === "up" ? b.merge[1] + 15 : b.merge[1] - 33}
                width="52"
                height="18"
                rx="9"
                fill="rgba(168,85,247,0.18)"
                stroke="rgba(168,85,247,0.7)"
              />
              <text
                x={b.merge[0]}
                y={b.dir === "up" ? b.merge[1] + 27.5 : b.merge[1] - 20.5}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="1"
                fill="#d8b4fe"
              >
                MERGED
              </text>
            </Motion.g>

            <Motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: dur(0.5), delay: t(start + 0.3) }}
            >
              <text
                x={b.repoPos[0]}
                y={b.repoPos[1]}
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="700"
                fill={color}
              >
                {b.repo}
              </text>
              <text
                x={b.titlePos[0]}
                y={b.titlePos[1]}
                textAnchor="middle"
                fontSize="10"
                fill="#9ca3af"
                fontFamily="ui-monospace, monospace"
              >
                {b.title}
              </text>
            </Motion.g>
          </g>
        );
      })}
    </>
  );
}

function MobileGraphRun({ reducedMotion }) {
  const t = (delay) => (reducedMotion ? 0 : delay);
  const dur = (d) => (reducedMotion ? 0 : d);

  return (
    <>
      <Motion.path
        d="M30 14 L 30 398"
        stroke="#facc15"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: dur(5.4), ease: "linear" }}
      />

      {MOBILE_MAIN_COMMITS.map((y, i) => (
        <Motion.circle
          key={y}
          cx="30"
          cy={y}
          r="5"
          fill="#1f2226"
          stroke="#facc15"
          strokeWidth="2.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 18,
            delay: t(0.1 + i * 1.75),
          }}
        />
      ))}

      {MOBILE_BRANCHES.map((b, i) => {
        const start = 0.45 + i * 1.75;
        const color = `rgb(${b.rgb})`;
        return (
          <g key={b.repo}>
            <Motion.path
              d={b.d}
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: dur(1.4), delay: t(start), ease: EASE }}
            />

            {b.commits.map(([cx, cy], j) => (
              <Motion.circle
                key={cy}
                cx={cx}
                cy={cy}
                r="4.5"
                fill={color}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 16,
                  delay: t(start + 0.35 + j * 0.25),
                }}
              />
            ))}

            <Motion.circle
              cx={b.merge[0]}
              cy={b.merge[1]}
              r="7"
              fill={color}
              stroke="#1f2226"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 14,
                delay: t(start + 1.35),
              }}
            />

            {!reducedMotion && (
              <Motion.circle
                cx={b.merge[0]}
                cy={b.merge[1]}
                r="7"
                fill="none"
                stroke={color}
                strokeWidth="2"
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 3, opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 0.9,
                  delay: start + 1.4,
                  ease: "easeOut",
                }}
                style={{
                  transformOrigin: `${b.merge[0]}px ${b.merge[1]}px`,
                  transformBox: "view-box",
                }}
              />
            )}

            <Motion.g
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: dur(0.45), delay: t(start + 0.3) }}
            >
              <text
                x="96"
                y={b.textY}
                fontSize="13"
                fontWeight="700"
                fill={color}
              >
                {b.repo}
              </text>
              <text
                x="96"
                y={b.textY + 18}
                fontSize="10.5"
                fill="#9ca3af"
                fontFamily="ui-monospace, monospace"
              >
                {b.title}
              </text>
            </Motion.g>

            <Motion.g
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: dur(0.35), delay: t(start + 1.45) }}
            >
              <rect
                x="96"
                y={b.merge[1] - 11}
                width="54"
                height="18"
                rx="9"
                fill="rgba(168,85,247,0.18)"
                stroke="rgba(168,85,247,0.7)"
              />
              <text
                x="123"
                y={b.merge[1] + 1.5}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="1"
                fill="#d8b4fe"
              >
                MERGED
              </text>
            </Motion.g>
          </g>
        );
      })}
    </>
  );
}

function GitGraph() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 639px)");
  const [cycle, setCycle] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView) return undefined;
    const kick = requestAnimationFrame(() => setStarted(true));
    if (reducedMotion) return () => cancelAnimationFrame(kick);
    const t = setInterval(() => setCycle((c) => c + 1), LOOP_MS);
    return () => {
      cancelAnimationFrame(kick);
      clearInterval(t);
    };
  }, [inView, reducedMotion]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/5 bg-[#1f2226] p-4 sm:p-6"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-semibold tracking-wider text-yellow-400">
          git log --graph --merges --author=Aakashwije
        </p>
        <span className="flex items-center gap-2 text-xs text-gray-400">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green-400" />
          </span>
          shipping upstream
        </span>
      </div>

      {isMobile ? (
        <svg
          key="mobile-git"
          viewBox="0 0 340 408"
          className="w-full"
          role="img"
          aria-label="Animated git graph showing feature branches merged into WSO2 and Apache Fineract repositories"
        >
          <path
            d="M30 14 L 30 398"
            stroke="rgba(250,204,21,0.12)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {started && (
            <MobileGraphRun key={cycle} reducedMotion={reducedMotion} />
          )}
        </svg>
      ) : (
        <svg
          key="desktop-git"
          viewBox="0 0 810 240"
          className="w-full"
          role="img"
          aria-label="Animated git graph showing feature branches merged into WSO2 and Apache Fineract repositories"
        >
          <path
            d="M30 122 L 785 122"
            stroke="rgba(250,204,21,0.12)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {started && (
            <DesktopGraphRun key={cycle} reducedMotion={reducedMotion} />
          )}
        </svg>
      )}
    </div>
  );
}

export { GitGraph };
export default GitGraph;
