import {
  FaCode,
  FaProjectDiagram,
  FaUsers,
  FaShieldAlt,
  FaMobileAlt,
  FaLock,
  FaTasks,
  FaRobot,
  FaCloud,
} from "react-icons/fa";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";

const services = [
  {
    title: "Software Development Fundamentals",
    desc: "Strong understanding of programming concepts, data structures, and problem-solving using Python and Java through academic projects.",
    icon: <FaCode />,
  },
  {
    title: "Web Application Development",
    desc: "Experience building responsive web applications using HTML, CSS, JavaScript, and React as part of coursework and personal projects.",
    icon: <FaProjectDiagram />,
  },
  {
    title: "Team Project Collaboration",
    desc: "Worked in team-based development environments, contributing to design, coding, testing, and documentation phases of projects.",
    icon: <FaUsers />,
  },
  {
    title: "Basic System Security Concepts",
    desc: "Exposure to authentication methods and security principles through academic learning and project implementations.",
    icon: <FaShieldAlt />,
  },

  // New entries
  {
    title: "Mobile Application Development",
    desc: "Designing and building cross-platform mobile apps using Flutter and React Native, focusing on smooth UX, performance, and native integrations.",
    icon: <FaMobileAlt />,
  },
  {
    title: "Cybersecurity Expertise",
    desc: "Practical knowledge in secure coding, threat modelling, vulnerability assessment, and implementing authentication & encryption for resilient systems.",
    icon: <FaLock />,
  },
  {
    title: "Project Management",
    desc: "Coordinating teams, managing timelines, and applying Agile practices to deliver projects on time with clear documentation and stakeholder communication.",
    icon: <FaTasks />,
  },
  {
    title: "Machine Learning & AI",
    desc: "Applied ML workflows for predictive models and data-driven features using Python — data preprocessing, model training, evaluation, and deployment.",
    icon: <FaRobot />,
  },
  {
    title: "Cloud & DevOps",
    desc: "Familiarity with cloud deployments, containerization, and CI/CD pipelines to build scalable, maintainable production-ready applications.",
    icon: <FaCloud />,
  },
];

function Services() {
  return (
    <section id="services" className="bg-[#24282c] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* TITLE */}
        <SectionHeading
          eyebrow="WHAT I DO"
          title="Areas of Learning & Practice"
          className="mb-10 sm:mb-14 lg:mb-20"
        />

        {/* GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((s, i) => (
            <SpotlightCard key={i} delay={i * 0.05} hoverLift={-6}>
              <div className="p-5 text-center sm:p-7">
                <div className="mb-5 flex justify-center text-4xl text-yellow-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                  {s.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold">{s.title}</h3>

                <p className="text-sm leading-relaxed text-gray-400">
                  {s.desc}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Services };
export default Services;
