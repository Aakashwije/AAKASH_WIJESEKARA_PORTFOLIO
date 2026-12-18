import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FaEye, FaGithub, FaMicrophoneAlt, FaTimes } from "react-icons/fa";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";
import procurax from "../assets/procurax.png";
import walletx from "../assets/walletx.png";
import intimate from "../assets/intimate.png";
import enerbide from "../assets/enerbrige.png";


const projects = [
  {
    title: "ProcuraX – Mobile App + Web Admin Dashboard (ICC)",
    desc: "A smart procurement and construction management system featuring a mobile app for project teams and a web-based admin dashboard for approvals, role management, project tracking, and procurement updates. Supports role-based access control and Google Sheets procurement link integration for real-time project visibility.",
    tech: ["Flutter", "Dart", "Next.js", "Tailwind CSS", "MongoDB", "Firebase", "Git", "TensorFlow", "Python", "Twilio"],
    github: "https://github.com/Aakashwije/ICC_ProcuraX.git",
    image: procurax,
  },
  {
    title: "SquashIQ – AI Computer Vision Squash Analytics",
    desc: "An AI-powered computer vision platform for real-time squash player tracking, movement analysis, court heatmaps, and performance analytics — combining machine learning with competitive squash insights.",
    tech: ["Python", "Computer Vision", "AI / ML", "Real-Time Analytics", "Heatmaps"],
    github: "https://github.com/Aakashwije/SquashIQ",
    banner: {
      label: "AI · COMPUTER VISION",
      accent: "from-yellow-400/25 via-amber-500/15 to-[#1f2226]",
      icon: <FaEye className="text-4xl text-yellow-400" />,
    },
  },
  {
    title: "VEGA – Voice-Enabled General Assistant (macOS)",
    desc: "A local-first personal AI assistant for macOS featuring hybrid LLM routing — handling everyday tasks privately via Qwen on Ollama and escalating complex requests to Claude or OpenAI-compatible cloud models. Includes voice mode, a streaming React/TypeScript dashboard with tool-approval cards, live Mac stats, and SQLite long-term memory.",
    tech: ["Swift", "Python", "TypeScript", "Ollama", "Hybrid LLM Routing", "SQLite", "Voice AI"],
    github: "https://github.com/Aakashwije/VEGA",
    banner: {
      label: "SWIFT · LOCAL-FIRST VOICE AI",
      accent: "from-violet-500/25 via-indigo-500/15 to-[#1f2226]",
      icon: <FaMicrophoneAlt className="text-4xl text-violet-400" />,
    },
  },
  {
    title: "Wallet X – Smart Money Management App",
    desc: "A smart personal finance mobile app to track income, expenses, budgets, and transactions with a clean dashboard UI. Built with secure authentication using Clerk and a Node.js backend connected to a MySQL database for reliable data storage and management.",
    tech: ["React Native", "Node.js", "MySQL", "Clerk Auth"],
    github: "https://github.com/Aakashwije/walletX.git",
    image: walletx,
  },
  {
    title: "Intimate Hygiene Enterprise Web Platform",
    desc: "Designed and developed a dynamic web platform for intimate hygiene enterprises using React. Implemented interactive UI components for enhanced user engagement and smooth navigation, applying responsive design principles across devices.",
    tech: ["React", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Aakashwije/INTIMATE_HYGIENE",
    image: intimate,
  },
  {
    title: "Climate Action Web Platform (EnerBridge)",
    desc: "Designed and developed a dynamic web platform for climate action using HTML, CSS, and JavaScript. Implemented interactive UI components for data visualization and user engagement, with responsive design to ensure accessibility across different devices.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Aakashwije/ENERBRIDGE.git",
    image: enerbide,
  },
];

function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="glow-hover bg-[#2f3338] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* TITLE */}
        <SectionHeading
          eyebrow="PROJECTS"
          title="Practical Projects"
        />

        {/* GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {projects.map((project, i) => (
            <SpotlightCard
              key={i}
              as="article"
              delay={i * 0.07}
              hoverLift={-6}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              onClick={() => setActiveProject(project)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveProject(project);
                }
              }}
              className="cursor-pointer text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2f3338]"
            >

              {/* IMAGE / STYLED BANNER */}
              <div className="relative overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48"
                  />
                ) : (
                  <div
                    className={`flex h-44 w-full flex-col items-center justify-center gap-3 bg-gradient-to-br ${project.banner.accent} px-4 transition duration-500 group-hover:scale-105 sm:h-48`}
                  >
                    <div className="flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-[#1f2226]/80 shadow-lg">
                      {project.banner.icon}
                    </div>
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-gray-300">
                      {project.banner.label}
                    </span>
                  </div>
                )}

                {/* OVERLAY */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-full border border-yellow-400/60 bg-black/50 px-4 py-1.5 text-sm font-semibold text-yellow-400 backdrop-blur-sm">
                    View Details
                  </span>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="mb-2 text-lg font-semibold">
                  {project.title}
                </h3>

                <p className="line-clamp-2 text-sm text-gray-400">
                  {project.desc}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-yellow-400/10 px-2 py-1 text-xs text-yellow-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}

        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {activeProject && (
          <Motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <Motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-xl bg-[#1f2226] p-4 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-6"
            >

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-[#1f2226]/95 text-gray-300 shadow-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
              >
                <FaTimes size={20} />
              </button>

              {activeProject.image ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="mb-4 h-40 w-full rounded-lg object-cover sm:h-52"
                />
              ) : (
                <div
                  className={`mb-4 flex h-40 w-full flex-col items-center justify-center gap-3 rounded-lg bg-gradient-to-br ${activeProject.banner.accent} sm:h-52`}
                >
                  <div className="flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-[#1f2226]/80 shadow-lg">
                    {activeProject.banner.icon}
                  </div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-gray-300">
                    {activeProject.banner.label}
                  </span>
                </div>
              )}

              <h3 id="project-dialog-title" className="mb-2 pr-9 text-xl font-bold sm:text-2xl">
                {activeProject.title}
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:text-base">
                {activeProject.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {activeProject.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded border border-yellow-400 px-4 py-2 text-yellow-400 transition hover:bg-yellow-400 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                >
                  <FaGithub /> GitHub
                </a>


              </div>

            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export { Projects };
export default Projects;
