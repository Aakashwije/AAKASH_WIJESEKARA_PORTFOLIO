import { useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaPython, FaJava, FaJs, FaReact, FaDatabase, FaNodeJs, FaDocker, FaGitAlt } from "react-icons/fa";
import { SiFlutter, SiReact, SiMongodb, SiFirebase, SiGo, SiKubernetes } from "react-icons/si";

const categories = ["All", "Languages", "Frameworks", "Cloud & Data"];

const skills = [
  { name: "Go", category: "Languages", glow: "34, 211, 238", icon: <SiGo className="text-cyan-400" /> },
  { name: "Python", category: "Languages", glow: "253, 224, 71", icon: <FaPython className="text-yellow-300" /> },
  { name: "Java", category: "Languages", glow: "248, 113, 113", icon: <FaJava className="text-red-400" /> },
  { name: "JavaScript", category: "Languages", glow: "250, 204, 21", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", category: "Frameworks", glow: "34, 211, 238", icon: <FaReact className="text-cyan-400" /> },
  { name: "Flutter", category: "Frameworks", glow: "96, 165, 250", icon: <SiFlutter className="text-blue-400" /> },
  { name: "React Native", category: "Frameworks", glow: "34, 211, 238", icon: <SiReact className="text-cyan-400" /> },
  { name: "Node.js", category: "Frameworks", glow: "74, 222, 128", icon: <FaNodeJs className="text-green-400" /> },
  { name: "Docker", category: "Cloud & Data", glow: "96, 165, 250", icon: <FaDocker className="text-blue-400" /> },
  { name: "Kubernetes", category: "Cloud & Data", glow: "59, 130, 246", icon: <SiKubernetes className="text-blue-500" /> },
  { name: "Git", category: "Cloud & Data", glow: "249, 115, 22", icon: <FaGitAlt className="text-orange-500" /> },
  { name: "MySQL", category: "Cloud & Data", glow: "96, 165, 250", icon: <FaDatabase className="text-blue-400" /> },
  { name: "MongoDB", category: "Cloud & Data", glow: "34, 197, 94", icon: <SiMongodb className="text-green-500" /> },
  { name: "Firebase", category: "Cloud & Data", glow: "250, 204, 21", icon: <SiFirebase className="text-yellow-400" /> },
];

function SkillCard({ skill, index, reducedMotion }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothRotateX = useSpring(tiltX, { stiffness: 260, damping: 20 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 260, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(140px circle at ${mouseX}px ${mouseY}px, rgba(${skill.glow}, 0.22), transparent 72%)`;
  const borderGlow = useMotionTemplate`radial-gradient(120px circle at ${mouseX}px ${mouseY}px, rgba(${skill.glow}, 0.65), transparent 75%)`;
  const iconDropShadow = useTransform(
    smoothRotateY,
    [-10, 0, 10],
    [
      `drop-shadow(-4px 6px 12px rgba(${skill.glow}, 0.45))`,
      `drop-shadow(0px 6px 12px rgba(${skill.glow}, 0.35))`,
      `drop-shadow(4px 6px 12px rgba(${skill.glow}, 0.45))`,
    ],
  );

  const handleMouseMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    tiltX.set(((centerY - y) / centerY) * 8);
    tiltY.set(((x - centerX) / centerX) * 8);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <Motion.div
      layout
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 22, scale: 0.9, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.88, filter: "blur(4px)" }
      }
      transition={{
        layout: { type: "spring", stiffness: 320, damping: 28 },
        opacity: { duration: 0.35, delay: index * 0.03 },
        y: { type: "spring", stiffness: 260, damping: 22, delay: index * 0.03 },
        scale: { type: "spring", stiffness: 260, damping: 22, delay: index * 0.03 },
        filter: { duration: 0.35, delay: index * 0.03 },
      }}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 700,
              transformStyle: "preserve-3d",
            }
      }
      whileHover={reducedMotion ? undefined : { y: -4, scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-xl p-[1px]"
    >
      {/* Dynamic cursor-tracked border sheen */}
      {!reducedMotion && (
        <Motion.div
          aria-hidden="true"
          style={{ background: borderGlow }}
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* Card surface */}
      <div className="relative flex h-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[11px] border border-white/5 bg-[#1f2226] px-4 py-5 text-center transition-colors duration-300 group-hover:border-transparent">
        {/* Cursor-tracked radial spotlight */}
        {!reducedMotion && (
          <Motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Top shimmer line on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Brand logo */}
        <Motion.span
          style={reducedMotion ? undefined : { filter: iconDropShadow, translateZ: 24 }}
          className="relative z-10 text-3xl transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-115 sm:text-4xl"
        >
          {skill.icon}
        </Motion.span>

        {/* Skill label */}
        <span className="relative z-10 text-sm font-medium text-gray-200 transition-colors duration-300 group-hover:text-white">
          {skill.name}
        </span>
      </div>
    </Motion.div>
  );
}


function About() {
  const [activeCategory, setActiveCategory] = useState("All");
  const reducedMotion = useReducedMotion();

  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);
  return (
    <section id="about" className="bg-[#2b2f33] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}
        <Motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm tracking-widest text-yellow-400">ABOUT ME</p>

          <h2 className="mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Who I Am
          </h2>

          <p className="mb-6 leading-relaxed text-gray-300">
            I’m currently pursuing a BSc (Hons) in Computer Science (University of Westminster award) at IIT, Sri Lanka, and have built practical experience designing and delivering end-to-end web and mobile solutions (projects include ProcuraX, EnerBridge, and portfolio work). I hold certifications in cybersecurity and ML and regularly apply modern stacks such as React, Flutter, Node.js, and SQL/NoSQL databases in both individual and team projects. My coursework and project work have given me hands-on experience in UI design, backend integration, real-time features, and secure system design.
          </p>

          <p className="mb-6 text-left leading-relaxed text-gray-400 lg:text-justify">
            Beyond academics, I’ve held significant leadership roles at Royal College, Colombo 07 — serving as a Senior Prefect and as Captain of the 1st XI Hockey team (led the team to the Hockey Big Match victory after a nine-year gap). I also co-chaired the Blue & Gold Hockey 7s, the largest hockey tournament in Sri Lanka, and have represented both school and national teams in hockey and squash. These experiences taught me strategic leadership, clear communication under pressure, squad management, and how to motivate diverse teams to perform on deadline.

          </p>

          <p className="text-left leading-relaxed text-gray-400 lg:text-justify">
            I combine that leadership with disciplined technical work: I’m comfortable taking a project from concept to delivery, mentoring peers during group work, and adapting quickly to new tools and methods. I’m currently interning as a Software Engineer at WSO2, where I’ve shipped 36+ merged pull requests in Go across <span className="text-gray-200">wso2/api-platform</span> and <span className="text-gray-200">wso2/gateway-controllers</span> covering multi-provider LLM routing, protocol transformers, and MCP security guardrails. Beyond WSO2, I’m an open-source contributor to <span className="text-gray-200">Apache Fineract</span> and a member of the <span className="text-gray-200">NVIDIA 6G Developer Program</span>, continuously pushing into AI infrastructure, distributed systems, cybersecurity, and full-stack engineering.
          </p>

        </Motion.div>

        {/* RIGHT SKILLS */}
        <Motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6 lg:sticky lg:top-24"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-1.5 text-xs tracking-widest text-yellow-400">
                TECH STACK
              </p>
              <h3 className="text-2xl font-bold sm:text-3xl">
                Technical Skills
              </h3>
            </div>

            {/* Animated sliding pill filter */}
            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap gap-1.5 rounded-lg border border-white/5 bg-[#1f2226] p-1"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                      isActive ? "text-black" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <Motion.span
                        layoutId="activeSkillCategory"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-md bg-yellow-400"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Motion.div
            layout
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5"
          >
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={index}
                  reducedMotion={reducedMotion}
                />
              ))}
            </AnimatePresence>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}

export { About };
export default About;
