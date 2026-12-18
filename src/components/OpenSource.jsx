import {
  FaCodeBranch,
  FaCrown,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
  FaLayerGroup,
  FaMicrochip,
  FaTerminal,
} from "react-icons/fa";
import { SiKubernetes } from "react-icons/si";
import {
  AnimatedCounter,
  SectionHeading,
  SpotlightCard,
} from "./MotionPrimitives";
import GitGraph from "./GitGraph";

const highlights = [
  {
    count: 37,
    suffix: "+",
    label: "Merged Open-Source PRs",
    sub: "WSO2 & Apache Fineract",
    icon: <FaCodeBranch className="text-2xl text-yellow-400" />,
  },
  {
    count: 2,
    suffix: "",
    label: "Maintained Organizations",
    sub: "GitDojo & KubeDojo",
    icon: <FaCrown className="text-2xl text-yellow-400" />,
  },
  {
    count: 3,
    suffix: "",
    label: "Enterprise Repositories",
    sub: "AI Gateways & FinTech",
    icon: <FaLayerGroup className="text-2xl text-yellow-400" />,
  },
  {
    value: "NVIDIA 6G",
    label: "Developer Program",
    sub: "AI Aerial & 6G Ecosystem",
    icon: <FaMicrochip className="text-2xl text-yellow-400" />,
  },
];

const maintainedOrgs = [
  {
    org: "GitDojo",
    handle: "gitdojolearn/GitDojo",
    role: "Maintainer · Open-Source Organization",
    badge: "Maintainer",
    icon: <FaTerminal className="text-2xl text-cyan-400" />,
    glowColor: "34, 211, 238",
    summary:
      "Open-source interactive Git learning platform where developers learn Git by running real commands in safe browser-based repositories with live internal graph visualizations.",
    bullets: [
      "Powered by a real in-browser Git engine (isomorphic-git) with integrated terminal, code editor, 7 courses, and 17 real-world challenges.",
      "Includes state-based objective validation, progressive hints, plain-language error explanations, and WSO2 Identity Platform sync.",
    ],
    tech: ["TypeScript", "isomorphic-git", "React", "Developer Tools", "WSO2 Identity"],
    links: [
      {
        label: "Live Demo",
        href: "https://git-dojo-drab.vercel.app",
        isDemo: true,
      },
      {
        label: "Repository",
        href: "https://github.com/gitdojolearn/GitDojo",
      },
      {
        label: "Organization",
        href: "https://github.com/gitdojolearn",
      },
    ],
  },
  {
    org: "KubeDojo",
    handle: "kubedojolearn/kubedojo",
    role: "Maintainer · Open-Source Organization",
    badge: "Maintainer",
    icon: <SiKubernetes className="text-2xl text-blue-400" />,
    glowColor: "96, 165, 250",
    summary:
      "Open-source, interactive Kubernetes learning platform built in Go featuring hands-on labs, kubectl challenges, cluster visualization, and gamified learning.",
    bullets: [
      "Helps developers master Kubernetes workflows through practical kubectl exercises and live cluster topology visualization.",
      "Co-maintaining architecture, lab content, and repository governance under the kubedojolearn GitHub organization.",
    ],
    tech: ["Go", "Kubernetes", "kubectl", "Docker", "Interactive Labs"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/kubedojolearn/kubedojo",
      },
      {
        label: "Organization",
        href: "https://github.com/kubedojolearn",
      },
    ],
  },
];

const contributions = [
  {
    repo: "wso2/gateway-controllers",
    role: "AI Gateway Policies & LLM Transformers",
    badge: "19 Merged · 4 Open PRs",
    summary:
      "Designed and shipped core AI Gateway policies for multi-provider LLM routing, protocol transformation, MCP security, and observability.",
    bullets: [
      "Built OpenAI-to-AWS Bedrock, Anthropic, and Gemini multi-provider transformer policies with OpenAI-compatible SSE streaming and file attachment support.",
      "Implemented Intelligent, Semantic, Cost-Based, Time-Based, and Weighted Round-Robin LLM model routing policies.",
      "Engineered MCP Tool Schema Validator, AWS Bedrock Guardrail PII response masking, and TypeSafe Jev tool-filtering & semantic-cache admission policies.",
      "Added AWS Bedrock LLM cost calculation, expanded integration test coverage, and authored active PRs for NVIDIA Switchyard Router & MCP tool poisoning guardrails.",
    ],
    tech: [
      "Go",
      "AI Gateway",
      "MCP",
      "AWS Bedrock",
      "Anthropic",
      "Gemini",
      "LLM Routing",
      "Guardrails",
    ],
    links: [
      {
        label: "Merged PRs",
        href: "https://github.com/wso2/gateway-controllers/pulls?q=is%3Apr+is%3Amerged+author%3AAakashwije",
      },
      {
        label: "Open PRs",
        href: "https://github.com/wso2/gateway-controllers/pulls?q=is%3Apr+state%3Aopen+author%3AAakashwije",
      },
    ],
  },
  {
    repo: "wso2/api-platform",
    role: "Multi-Provider Routing & AI Platform Core",
    badge: "17 Merged · 3 Open PRs",
    summary:
      "Contributed gateway runtime enhancements, AWS Bedrock integration, and AI Workspace fixes across WSO2's open-source API Platform.",
    bullets: [
      "Engineered multi-provider LLM routing for LLM proxies and preserved selected upstreams across gateway request phases.",
      "Added AWS Bedrock multi-provider support, Bedrock model pricing, and fail-fast validation for additional LLM provider configurations.",
      "Fixed global model-routing policy attachment on LLM proxies/providers and optional policy parameter serialization in AI Workspace.",
    ],
    tech: [
      "Go",
      "API Platform",
      "Multi-Provider Routing",
      "AWS Bedrock",
      "LLM Proxies",
      "AI Workspace",
    ],
    links: [
      {
        label: "Closed / Merged PRs",
        href: "https://github.com/wso2/api-platform/pulls?q=is%3Apr+state%3Aclosed+author%3AAakashwije",
      },
      {
        label: "Open PRs",
        href: "https://github.com/wso2/api-platform/pulls?q=is%3Apr+state%3Aopen+author%3AAakashwije",
      },
    ],
  },
  {
    repo: "apache/fineract",
    role: "Apache Software Foundation Contributor",
    badge: "Merged · PR #7038",
    summary:
      "Official open-source contributor to Apache Fineract, an enterprise core banking and financial inclusion platform.",
    bullets: [
      "Resolved FINERACT-3076 by migrating the final legacy native SQL query in CurrencyReadPlatformServiceImpl.retrieveAllowedCurrencies() to a type-safe QueryDSL query.",
      "Extended CurrencyDataProjection with a factory method to map both m_currency and m_organisation_currency tables cleanly.",
      "Removed unused private RowMapper code while preserving full backward compatibility across Spring wiring and all 94 CI checks.",
    ],
    tech: ["Java", "Spring", "QueryDSL", "SQL", "Apache Fineract", "FinTech"],
    links: [
      {
        label: "View PR #7038",
        href: "https://github.com/apache/fineract/pull/7038",
      },
    ],
  },
];

function OpenSource() {
  return (
    <section
      id="open-source"
      className="bg-[#24282c] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* TITLE */}
        <SectionHeading
          eyebrow="OPEN SOURCE"
          title="Open-Source Contributions"
          subtitle="Production pull requests merged into enterprise AI gateways, API platforms, and Apache Software Foundation banking infrastructure."
        />

        {/* IMPACT SUMMARY */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:mb-12 lg:grid-cols-4 sm:gap-5">
          {highlights.map((item, i) => (
            <SpotlightCard key={item.label} delay={i * 0.08} hoverLift={-4}>
              <div className="flex items-center gap-4 p-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-yellow-400/10 transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-2xl font-bold text-white sm:text-3xl">
                    {typeof item.count === "number" ? (
                      <AnimatedCounter target={item.count} suffix={item.suffix} />
                    ) : (
                      item.value
                    )}
                  </p>
                  <p className="text-sm font-medium text-yellow-400">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-400">{item.sub}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* ANIMATED MERGE GRAPH */}
        <div className="mb-10 lg:mb-12">
          <GitGraph />
        </div>

        {/* MAINTAINED ORGANIZATIONS */}
        <div className="mb-10 lg:mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-yellow-400">
            Maintained Open-Source Organizations
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {maintainedOrgs.map((item, i) => (
              <SpotlightCard
                key={item.org}
                as="article"
                glowColor={item.glowColor}
                delay={i * 0.1}
                hoverLift={-6}
              >
                <div className="flex h-full flex-col p-5 sm:p-7">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/5 transition-transform duration-300 group-hover:scale-110">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {item.org}
                        </h3>
                        <p className="text-xs text-gray-400">{item.handle}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-gray-300">
                    {item.summary}
                  </p>

                  <ul className="mb-6 space-y-2 text-sm leading-relaxed text-gray-400">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-yellow-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-yellow-400/10 px-2.5 py-1 text-xs text-yellow-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {item.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-10 items-center gap-2 rounded border px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 sm:text-sm ${
                            link.isDemo
                              ? "border-yellow-400 bg-yellow-400 text-black hover:bg-yellow-300"
                              : "border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                          }`}
                        >
                          {link.isDemo ? <FaGlobe /> : <FaGithub />}
                          <span>{link.label}</span>
                          <FaExternalLinkAlt className="text-[11px]" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* CONTRIBUTION CARDS */}
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-yellow-400">
          Enterprise Open-Source Contributions
        </p>
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {contributions.map((item, i) => (
            <SpotlightCard
              key={item.repo}
              as="article"
              delay={i * 0.1}
              hoverLift={-6}
            >
              <div className="flex h-full flex-col p-5 sm:p-7">
                {/* HEADER */}
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <FaGithub className="shrink-0 text-xl text-yellow-400 transition-transform duration-300 group-hover:scale-110" />
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {item.repo}
                    </h3>
                  </div>
                  <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-400">
                    {item.badge}
                  </span>
                </div>

                <p className="mb-3 text-sm font-medium text-yellow-400/90">
                  {item.role}
                </p>

                <p className="mb-4 text-sm leading-relaxed text-gray-300">
                  {item.summary}
                </p>

                {/* BULLETS */}
                <ul className="mb-6 space-y-2.5 text-sm leading-relaxed text-gray-400">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-yellow-400"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* TECH + LINKS */}
                <div className="mt-auto space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-yellow-400/10 px-2.5 py-1 text-xs text-yellow-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded border border-yellow-400 px-3.5 py-1.5 text-xs font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 sm:text-sm"
                      >
                        <FaGithub />
                        <span>{link.label}</span>
                        <FaExternalLinkAlt className="text-[11px]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export { OpenSource };
export default OpenSource;
