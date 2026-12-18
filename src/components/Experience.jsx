import {
  FaBriefcase,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";
import GatewayFlow from "./GatewayFlow";

const experiences = [
  {
    role: "Software Engineer Intern",
    company: "WSO2",
    type: "Internship",
    period: "Jun 2026 - Present",
    location: "Sri Lanka · On-site",
    desc: "Engineering cloud-native AI Gateway and API Platform capabilities in Go across wso2/api-platform and wso2/gateway-controllers (36+ merged pull requests) — spanning multi-provider LLM routing, protocol transformation, MCP security guardrails, and cost observability.",
    highlights: [
      "Architected multi-provider LLM routing for LLM proxies, plus Intelligent, Semantic, Cost-Based, Time-Based, and Weighted Round-Robin routing policies.",
      "Built OpenAI-to-AWS Bedrock, Anthropic, and Gemini transformer policies with OpenAI-compatible SSE streaming, file attachments, and Bedrock cost calculation.",
      "Implemented MCP Tool Schema Validator, AWS Bedrock Guardrail PII masking & MCP route handling, and TypeSafe Jev tool-filtering & semantic-cache admission policies.",
      "Strengthened gateway reliability with deploy-time validation, global policy fixes, and integration test coverage across transformer and routing policies.",
    ],
    links: [
      {
        label: "wso2/api-platform PRs",
        href: "https://github.com/wso2/api-platform/pulls?q=is%3Apr+state%3Aclosed+author%3AAakashwije",
      },
      {
        label: "wso2/gateway-controllers PRs",
        href: "https://github.com/wso2/gateway-controllers/pulls?q=is%3Apr+author%3AAakashwije",
      },
    ],
    skills: [
      "Go",
      "AI Gateway",
      "API Platform",
      "Large Language Models (LLM)",
      "MCP (Model Context Protocol)",
      "Multi-Provider Routing",
      "OpenAI API",
      "Amazon Bedrock",
      "Anthropic API",
      "Gemini API",
      "AI Guardrails",
      "Server-Sent Events (SSE)",
      "API Security",
      "Microservices",
      "Docker",
      "Kubernetes",
      "Integration Testing",
      "Git",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#2b2f33] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* TITLE */}
        <SectionHeading
          eyebrow="EXPERIENCE"
          title="Professional Experience"
        />

        {/* CARDS */}
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <SpotlightCard key={i} delay={i * 0.1} hoverLift={-4}>
              <div className="p-5 sm:p-8">
              {/* HEADER */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="mt-1 shrink-0 text-2xl text-yellow-400 sm:text-3xl">
                    <FaBriefcase />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-semibold">
                      {exp.role}
                    </h3>
                    <p className="text-yellow-400 font-medium">
                      {exp.company} · {exp.type}
                    </p>
                  </div>
                </div>

                <div className="text-gray-400 text-sm space-y-1 sm:text-right">
                  <p className="flex items-center gap-2 sm:justify-end">
                    <FaCalendarAlt className="text-yellow-400" />
                    {exp.period}
                  </p>
                  <p className="flex items-center gap-2 sm:justify-end">
                    <FaMapMarkerAlt className="text-yellow-400" />
                    {exp.location}
                  </p>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="mb-5 text-left leading-relaxed text-gray-300 lg:text-justify">
                {exp.desc}
              </p>

              {/* KEY HIGHLIGHTS */}
              {exp.highlights?.length > 0 && (
                <ul className="mb-6 space-y-2.5 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-yellow-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* PR LINKS */}
              {exp.links?.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-3">
                  {exp.links.map((link) => (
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
              )}

              {/* SKILLS */}
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs text-yellow-400 transition-colors duration-200 hover:bg-yellow-400/20"
                  >
                    {s}
                  </span>
                ))}
              </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* AI GATEWAY ROUTING VISUALIZATION */}
        <div className="mt-8">
          <GatewayFlow />
        </div>
      </div>
    </section>
  );
}

export { Experience };
export default Experience;
