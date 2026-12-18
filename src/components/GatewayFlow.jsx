import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

const CLIENTS = [
  { id: "web", label: "Web App", y: 100, mx: 68 },
  { id: "agent", label: "AI Agent", y: 180, mx: 180 },
  { id: "mcp", label: "MCP Client", y: 260, mx: 292 },
];

const PROVIDERS = [
  { id: "openai", name: "OpenAI", short: "OpenAI", model: "gpt-4o", y: 56, mx: 48, rgb: "74, 222, 128" },
  { id: "bedrock", name: "AWS Bedrock", short: "Bedrock", model: "claude-sonnet", y: 142, mx: 136, rgb: "251, 146, 60" },
  { id: "anthropic", name: "Anthropic", short: "Anthropic", model: "claude-opus", y: 228, mx: 224, rgb: "244, 114, 182" },
  { id: "gemini", name: "Gemini", short: "Gemini", model: "gemini-2.5-pro", y: 314, mx: 312, rgb: "96, 165, 250" },
];

const POLICIES = [
  { id: "guard", label: "Guardrails", y: 96, gx: 104, gy: 180 },
  { id: "cache", label: "Semantic Cache", y: 132, gx: 256, gy: 180 },
  { id: "router", label: "Model Router", y: 214, gx: 104, gy: 218 },
  { id: "cost", label: "Cost Tracker", y: 250, gx: 256, gy: 218 },
];

const STRATEGIES = [
  {
    id: "model",
    label: "Model Routing",
    desc: "Each request is routed to the provider that serves the requested model.",
    weights: [1, 1, 1, 1],
    policy: "router",
  },
  {
    id: "cost",
    label: "Cost-Based",
    desc: "Prefers the cheapest provider that still meets the quality bar.",
    weights: [0.4, 1, 0.25, 3],
    policy: "cost",
  },
  {
    id: "latency",
    label: "Time / Latency",
    desc: "Sends traffic to the fastest healthy provider for the current window.",
    weights: [3, 0.8, 0.4, 1],
    policy: "router",
  },
  {
    id: "failover",
    label: "Failover",
    desc: "OpenAI is degraded, so traffic fails over to Bedrock automatically.",
    weights: [0, 4, 1, 0.6],
    policy: "router",
    down: "openai",
  },
  {
    id: "guardrail",
    label: "Guardrails",
    desc: "PII masking and MCP tool-poisoning checks block unsafe requests at the gateway.",
    weights: [1, 1, 1, 1],
    policy: "guard",
    block: 0.35,
  },
];

const FULL_DURATION = 2.0;
const BLOCK_DURATION = 1.0;
const SPAWN_MS = 560;
const CYCLE_MS = 6500;

// Desktop (horizontal) paths
const hToGateway = (cy) => `M120 ${cy} C 220 ${cy}, 220 180, 320 180`;
const hToProvider = (py) => `C 570 180, 570 ${py}, 660 ${py}`;
const hFullPath = (cy, py) => `${hToGateway(cy)} L 480 180 ${hToProvider(py)}`;
const hBlockedPath = (cy) => `${hToGateway(cy)} L 398 180`;

// Mobile (vertical) paths: clients (y=46) -> gateway (y=130..244) -> providers (y=328)
const vToGateway = (cx) => `M${cx} 46 C ${cx} 92, 180 86, 180 130`;
const vToProvider = (px) => `C 180 288, ${px} 282, ${px} 328`;
const vFullPath = (cx, px) => `${vToGateway(cx)} L 180 244 ${vToProvider(px)}`;
const vBlockedPath = (cx) => `${vToGateway(cx)} L 180 186`;

function pickWeighted(weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i += 1) {
    r -= weights[i];
    if (r <= 0) return i;
  }
  return weights.length - 1;
}

function Packet({ id, d, color, duration, onDone }) {
  const motionRef = useRef(null);

  useLayoutEffect(() => {
    motionRef.current?.beginElement?.();
    const t = setTimeout(() => onDone(id), duration * 1000 + 60);
    return () => clearTimeout(t);
  }, [id, duration, onDone]);

  return (
    <circle r="4.5" fill={color} filter="url(#gwGlow)">
      <animateMotion
        ref={motionRef}
        path={d}
        dur={`${duration}s`}
        begin="indefinite"
        fill="freeze"
        calcMode="spline"
        keyTimes="0;1"
        keySplines="0.45 0 0.25 1"
      />
    </circle>
  );
}

function GatewayFlow() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 639px)");

  const [strategyIdx, setStrategyIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [packets, setPackets] = useState([]);
  const [hits, setHits] = useState({});
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({ routed: 0, blocked: 0 });

  const timers = useRef(new Set());
  const idRef = useRef(0);
  const strategy = STRATEGIES[strategyIdx];

  const removePacket = useCallback((id) => {
    setPackets((list) => list.filter((p) => p.id !== id));
  }, []);

  // Auto-cycle routing strategies until the visitor picks one.
  useEffect(() => {
    if (!inView || !autoplay || reducedMotion) return undefined;
    const t = setInterval(
      () => setStrategyIdx((i) => (i + 1) % STRATEGIES.length),
      CYCLE_MS
    );
    return () => clearInterval(t);
  }, [inView, autoplay, reducedMotion]);

  // Spawn request packets while visible.
  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const pending = timers.current;

    const spawn = () => {
      const client = CLIENTS[Math.floor(Math.random() * CLIENTS.length)];
      const blocked = strategy.block ? Math.random() < strategy.block : false;
      const id = (idRef.current += 1);

      if (blocked) {
        const d = isMobile ? vBlockedPath(client.mx) : hBlockedPath(client.y);
        setPackets((list) => [
          ...list.slice(-14),
          { id, d, color: "#f87171", duration: BLOCK_DURATION },
        ]);
        const t = setTimeout(() => {
          pending.delete(t);
          setHits((h) => ({ ...h, guard: (h.guard || 0) + 1 }));
          setStats((s) => ({ ...s, blocked: s.blocked + 1 }));
          setLogs((l) =>
            [
              {
                id,
                ok: false,
                code: "403",
                text: `${client.label} → blocked · ${
                  Math.random() > 0.5 ? "PII masked" : "tool poisoning"
                }`,
              },
              ...l,
            ].slice(0, 4)
          );
        }, BLOCK_DURATION * 1000);
        pending.add(t);
        return;
      }

      const pIdx = pickWeighted(strategy.weights);
      const provider = PROVIDERS[pIdx];
      const d = isMobile
        ? vFullPath(client.mx, provider.mx)
        : hFullPath(client.y, provider.y);

      setPackets((list) => [
        ...list.slice(-14),
        {
          id,
          d,
          color: `rgb(${provider.rgb})`,
          duration: FULL_DURATION,
        },
      ]);

      const t = setTimeout(() => {
        pending.delete(t);
        setHits((h) => ({ ...h, [provider.id]: (h[provider.id] || 0) + 1 }));
        setStats((s) => ({ ...s, routed: s.routed + 1 }));
        const ms = 80 + Math.round(Math.random() * 240);
        setLogs((l) =>
          [
            {
              id,
              ok: true,
              code: "200",
              text: `${client.label} → ${provider.name.toLowerCase().replace(" ", "-")}/${provider.model} · ${ms}ms`,
            },
            ...l,
          ].slice(0, 4)
        );
      }, FULL_DURATION * 1000);
      pending.add(t);
    };

    spawn();
    const interval = setInterval(spawn, SPAWN_MS);
    return () => {
      clearInterval(interval);
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, [inView, reducedMotion, strategy, isMobile]);

  const maxWeight = Math.max(...strategy.weights);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-white/5 bg-[#1f2226] p-4 sm:p-6"
    >
      {/* Header + strategy selector */}
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="mb-1 text-xs font-semibold tracking-widest text-yellow-400">
            LIVE SIMULATION
          </p>
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            How the AI Gateway routes a request
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Routing strategy"
          className="flex flex-wrap gap-1.5 rounded-lg border border-white/5 bg-[#16181c] p-1"
        >
          {STRATEGIES.map((s, i) => {
            const active = i === strategyIdx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setAutoplay(false);
                  setStrategyIdx(i);
                }}
                className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                  active ? "text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                {active && (
                  <Motion.span
                    layoutId="gwStrategyPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-yellow-400"
                  />
                )}
                <span className="relative z-10">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <Motion.p
          key={strategy.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="mb-3 text-sm text-gray-400"
        >
          {strategy.desc}
        </Motion.p>
      </AnimatePresence>

      {/* Responsive Diagram: vertical on mobile, horizontal on desktop */}
      {isMobile ? (
        <svg
          key="mobile-gw"
          viewBox="0 0 360 390"
          className="w-full"
          role="img"
          aria-label="Diagram of client requests flowing through WSO2 AI Gateway policies to LLM providers"
        >
          <defs>
            <filter id="gwGlow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="gwBoxV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a2e35" />
              <stop offset="100%" stopColor="#1c1f24" />
            </linearGradient>
          </defs>

          {/* Wires: clients -> gateway */}
          {CLIENTS.map((c) => (
            <path
              key={c.id}
              d={vToGateway(c.mx)}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1.5"
            />
          ))}

          {/* Center lane through gateway */}
          <path
            d="M180 130 L 180 244"
            stroke="rgba(250,204,21,0.18)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            className="gw-dash"
          />

          {/* Wires: gateway -> providers */}
          {PROVIDERS.map((p, i) => {
            const isDown = strategy.down === p.id;
            const w = strategy.weights[i] / maxWeight;
            return (
              <Motion.path
                key={p.id}
                d={`M180 244 ${vToProvider(p.mx)}`}
                fill="none"
                strokeWidth="1.5"
                strokeDasharray={isDown ? "3 5" : "0"}
                animate={{
                  stroke: isDown
                    ? "rgba(248,113,113,0.45)"
                    : `rgba(${p.rgb}, ${0.12 + w * 0.45})`,
                }}
                transition={{ duration: 0.45 }}
              />
            );
          })}

          {/* Client nodes */}
          {CLIENTS.map((c) => (
            <g key={c.id}>
              <rect
                x={c.mx - 48}
                y="14"
                width="96"
                height="32"
                rx="8"
                fill="#2a2e35"
                stroke="rgba(255,255,255,0.1)"
              />
              <text
                x={c.mx}
                y="34"
                textAnchor="middle"
                fontSize="11"
                fill="#d1d5db"
                fontWeight="500"
              >
                {c.label}
              </text>
            </g>
          ))}

          {/* Gateway box */}
          <rect
            x="24"
            y="130"
            width="312"
            height="114"
            rx="14"
            fill="url(#gwBoxV)"
            stroke="rgba(250,204,21,0.35)"
            strokeWidth="1.2"
          />
          <rect
            x="24"
            y="130"
            width="312"
            height="114"
            rx="14"
            fill="none"
            stroke="#facc15"
            strokeWidth="1.2"
            strokeDasharray="16 420"
            className="gw-orbit"
          />
          <text
            x="180"
            y="151"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="2.2"
            fill="#facc15"
            fontWeight="700"
          >
            WSO2 AI GATEWAY
          </text>

          {POLICIES.map((pol) => {
            const active = strategy.policy === pol.id;
            const hitKey = pol.id === "guard" ? hits.guard || 0 : 0;
            return (
              <g key={pol.id}>
                <Motion.rect
                  x={pol.gx - 68}
                  y={pol.gy - 14}
                  width="136"
                  height="28"
                  rx="7"
                  animate={{
                    fill: active
                      ? "rgba(250,204,21,0.16)"
                      : "rgba(255,255,255,0.03)",
                    stroke: active
                      ? "rgba(250,204,21,0.8)"
                      : "rgba(255,255,255,0.08)",
                  }}
                  transition={{ duration: 0.35 }}
                />
                {pol.id === "guard" && hitKey > 0 && (
                  <Motion.rect
                    key={hitKey}
                    x={pol.gx - 68}
                    y={pol.gy - 14}
                    width="136"
                    height="28"
                    rx="7"
                    fill="none"
                    stroke="#f87171"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                  />
                )}
                <text
                  x={pol.gx}
                  y={pol.gy + 4}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill={active ? "#fde68a" : "#9ca3af"}
                  fontWeight="500"
                >
                  {pol.label}
                </text>
              </g>
            );
          })}

          {/* Provider nodes */}
          {PROVIDERS.map((p) => {
            const isDown = strategy.down === p.id;
            const hitKey = hits[p.id] || 0;
            return (
              <g key={p.id}>
                {hitKey > 0 && !isDown && (
                  <Motion.rect
                    key={hitKey}
                    x={p.mx - 40}
                    y="328"
                    width="80"
                    height="48"
                    rx="9"
                    fill="none"
                    stroke={`rgb(${p.rgb})`}
                    strokeWidth="2"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.65 }}
                  />
                )}
                <rect
                  x={p.mx - 40}
                  y="328"
                  width="80"
                  height="48"
                  rx="9"
                  fill="#2a2e35"
                  stroke={
                    isDown
                      ? "rgba(248,113,113,0.6)"
                      : `rgba(${p.rgb}, 0.45)`
                  }
                  opacity={isDown ? 0.55 : 1}
                />
                <circle
                  cx={p.mx}
                  cy="340"
                  r="3.2"
                  fill={isDown ? "#f87171" : `rgb(${p.rgb})`}
                >
                  {!isDown && !reducedMotion && (
                    <animate
                      attributeName="opacity"
                      values="1;0.35;1"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  )}
                </circle>
                <text
                  x={p.mx}
                  y="356"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill={isDown ? "#9ca3af" : "#f3f4f6"}
                  fontWeight="600"
                >
                  {p.short}
                </text>
                <text
                  x={p.mx}
                  y="369"
                  textAnchor="middle"
                  fontSize="8.5"
                  fill={isDown ? "#f87171" : "#9ca3af"}
                >
                  {isDown ? "503" : p.model.split("-")[0]}
                </text>
              </g>
            );
          })}

          {packets.map((pk) => (
            <Packet
              key={pk.id}
              id={pk.id}
              d={pk.d}
              color={pk.color}
              duration={pk.duration}
              onDone={removePacket}
            />
          ))}
        </svg>
      ) : (
        <svg
          key="desktop-gw"
          viewBox="0 0 810 370"
          className="w-full"
          role="img"
          aria-label="Diagram of client requests flowing through WSO2 AI Gateway policies to LLM providers"
        >
          <defs>
            <filter id="gwGlow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="gwBox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a2e35" />
              <stop offset="100%" stopColor="#1c1f24" />
            </linearGradient>
          </defs>

          {/* Wires: client -> gateway */}
          {CLIENTS.map((c) => (
            <path
              key={c.id}
              d={hToGateway(c.y)}
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.5"
            />
          ))}
          <path
            d="M320 180 L 480 180"
            stroke="rgba(250,204,21,0.18)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            className="gw-dash"
          />

          {/* Wires: gateway -> providers */}
          {PROVIDERS.map((p, i) => {
            const isDown = strategy.down === p.id;
            const w = strategy.weights[i] / maxWeight;
            return (
              <Motion.path
                key={p.id}
                d={`M480 180 ${hToProvider(p.y)}`}
                fill="none"
                strokeWidth="1.5"
                strokeDasharray={isDown ? "3 5" : "0"}
                animate={{
                  stroke: isDown
                    ? "rgba(248,113,113,0.45)"
                    : `rgba(${p.rgb}, ${0.08 + w * 0.42})`,
                }}
                transition={{ duration: 0.5 }}
              />
            );
          })}

          {/* Client nodes */}
          {CLIENTS.map((c) => (
            <g key={c.id}>
              <rect
                x="20"
                y={c.y - 17}
                width="100"
                height="34"
                rx="9"
                fill="#2a2e35"
                stroke="rgba(255,255,255,0.1)"
              />
              <text
                x="70"
                y={c.y + 4}
                textAnchor="middle"
                fontSize="12"
                fill="#d1d5db"
                fontWeight="500"
              >
                {c.label}
              </text>
            </g>
          ))}

          {/* Gateway */}
          <text
            x="400"
            y="56"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="2.5"
            fill="#facc15"
            fontWeight="700"
          >
            WSO2 AI GATEWAY
          </text>
          <rect
            x="320"
            y="70"
            width="160"
            height="220"
            rx="14"
            fill="url(#gwBox)"
            stroke="rgba(250,204,21,0.35)"
            strokeWidth="1.2"
          />
          <rect
            x="320"
            y="70"
            width="160"
            height="220"
            rx="14"
            fill="none"
            stroke="#facc15"
            strokeWidth="1.2"
            strokeDasharray="14 400"
            className="gw-orbit"
          />

          {POLICIES.map((pol) => {
            const active = strategy.policy === pol.id;
            const hitKey = pol.id === "guard" ? hits.guard || 0 : 0;
            return (
              <g key={pol.id}>
                <Motion.rect
                  x="334"
                  y={pol.y - 13}
                  width="132"
                  height="26"
                  rx="7"
                  animate={{
                    fill: active
                      ? "rgba(250,204,21,0.16)"
                      : "rgba(255,255,255,0.03)",
                    stroke: active
                      ? "rgba(250,204,21,0.8)"
                      : "rgba(255,255,255,0.08)",
                  }}
                  transition={{ duration: 0.4 }}
                />
                {pol.id === "guard" && hitKey > 0 && (
                  <Motion.rect
                    key={hitKey}
                    x="334"
                    y={pol.y - 13}
                    width="132"
                    height="26"
                    rx="7"
                    fill="none"
                    stroke="#f87171"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
                <text
                  x="400"
                  y={pol.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fill={active ? "#fde68a" : "#9ca3af"}
                  fontWeight="500"
                >
                  {pol.label}
                </text>
              </g>
            );
          })}

          {/* Provider nodes */}
          {PROVIDERS.map((p) => {
            const isDown = strategy.down === p.id;
            const hitKey = hits[p.id] || 0;
            return (
              <g key={p.id}>
                {hitKey > 0 && !isDown && (
                  <Motion.rect
                    key={hitKey}
                    x="660"
                    y={p.y - 19}
                    width="132"
                    height="38"
                    rx="10"
                    fill="none"
                    stroke={`rgb(${p.rgb})`}
                    strokeWidth="2"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                  />
                )}
                <rect
                  x="660"
                  y={p.y - 19}
                  width="132"
                  height="38"
                  rx="10"
                  fill="#2a2e35"
                  stroke={
                    isDown
                      ? "rgba(248,113,113,0.6)"
                      : `rgba(${p.rgb}, 0.45)`
                  }
                  opacity={isDown ? 0.55 : 1}
                />
                <circle
                  cx="676"
                  cy={p.y}
                  r="4"
                  fill={isDown ? "#f87171" : `rgb(${p.rgb})`}
                >
                  {!isDown && !reducedMotion && (
                    <animate
                      attributeName="opacity"
                      values="1;0.35;1"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  )}
                </circle>
                <text
                  x="688"
                  y={p.y - 2}
                  fontSize="12"
                  fill={isDown ? "#9ca3af" : "#f3f4f6"}
                  fontWeight="600"
                >
                  {p.name}
                </text>
                <text
                  x="688"
                  y={p.y + 12}
                  fontSize="10"
                  fill={isDown ? "#f87171" : "#9ca3af"}
                >
                  {isDown ? "degraded · 503" : p.model}
                </text>
              </g>
            );
          })}

          {packets.map((pk) => (
            <Packet
              key={pk.id}
              id={pk.id}
              d={pk.d}
              color={pk.color}
              duration={pk.duration}
              onDone={removePacket}
            />
          ))}
        </svg>
      )}

      {/* Request log + counters */}
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="h-[7.25rem] overflow-hidden rounded-lg border border-white/5 bg-[#16181c] p-3 font-mono text-[11px] leading-6 sm:text-xs">
          {logs.length === 0 && (
            <p className="text-gray-500">
              {reducedMotion
                ? "Animation paused (reduced motion)."
                : "Waiting for traffic…"}
            </p>
          )}
          <div className="space-y-0.5">
            {logs.map((log) => (
              <Motion.p
                key={log.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className={`truncate ${log.ok ? "text-gray-300" : "text-red-400"}`}
              >
                <span
                  className={`mr-2 inline-block font-semibold ${
                    log.ok ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {log.code}
                </span>
                {log.text}
              </Motion.p>
            ))}
          </div>
        </div>

        <div className="flex gap-3 sm:flex-col">
          <div className="flex-1 rounded-lg border border-white/5 bg-[#16181c] px-4 py-2.5">
            <p className="text-[10px] tracking-widest text-gray-500">ROUTED</p>
            <p className="font-mono text-xl font-bold text-green-400">
              {stats.routed}
            </p>
          </div>
          <div className="flex-1 rounded-lg border border-white/5 bg-[#16181c] px-4 py-2.5">
            <p className="text-[10px] tracking-widest text-gray-500">BLOCKED</p>
            <p className="font-mono text-xl font-bold text-red-400">
              {stats.blocked}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { GatewayFlow };
export default GatewayFlow;
