import {
  FaCertificate,
  FaCodeBranch,
  FaExternalLinkAlt,
  FaMicrochip,
} from "react-icons/fa";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";

const programs = [
  {
    title: "NVIDIA 6G Developer Program",
    org: "NVIDIA Developer Relations · Approved Member",
    date: "Dec 2026",
    desc: "Accepted into NVIDIA's 6G Developer Program with access to NVIDIA AI Aerial libraries, 6G software releases, technical training, and the Aerial developer ecosystem.",
    link: "https://developer.nvidia.com/6g-developer-program",
    linkLabel: "Program Details",
    icon: <FaMicrochip className="text-3xl text-yellow-400" />,
  },
  {
    title: "Apache Fineract Contributor",
    org: "Apache Software Foundation · PR #7038 Merged",
    date: "Nov 2026",
    desc: "Official contributor to Apache Fineract (FINERACT-3076), migrating native SQL currency queries to type-safe QueryDSL with full backward compatibility and 94/94 passing CI checks.",
    link: "https://github.com/apache/fineract/pull/7038",
    linkLabel: "View Merged PR",
    icon: <FaCodeBranch className="text-3xl text-yellow-400" />,
  },
];

const certificates = [
  {
    title: "IBM Cybersecurity Analyst",
    org: "IBM",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1757352151478/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "CompTIA Security+ Certification",
    org: "PACKT / CompTIA",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1758828732284/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Machine Learning Specialization",
    org: "Stanford University",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1756321905372/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Google UX / UI Specialization",
    org: "Google",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1756145259626/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Designing User Interfaces and Experiences (UI/UX)",
    org: "IBM",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1769287487798/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Database Structures and Management with MySQL",
    org: "IBM",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1767878814971/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Java Development with Databases",
    org: "SkillUp",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1769287814497/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Spring Framework for Java Development",
    org: "SkillUp",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1769288043682/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Version Control",
    org: "Meta",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1769288251086/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Advanced React",
    org: "Meta",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1769288555395/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Django Web Framework Certification",
    org: "Meta",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1769288688072/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
  {
    title: "Python Certification",
    org: "University of Moratuwa",
    file: "https://www.linkedin.com/in/aakash-wijesekara-611588318/details/certifications/1748926614435/single-media-viewer/?profileId=ACoAAFCH_W0Bi8TNPhWZgueJF5NmQtwHntvpg_M",
  },
];

function Certificates() {
  return (
    <section
      id="certificates"
      className="glow-hover bg-[#2b2f33] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* TITLE */}
        <SectionHeading
          eyebrow="PROGRAMS & CERTIFICATES"
          title="My Achievements"
        />

        {/* FEATURED DEVELOPER PROGRAMS & RECOGNITION */}
        <div className="mb-10 grid gap-6 md:grid-cols-2 lg:mb-12 lg:gap-8">
          {programs.map((item, i) => (
            <SpotlightCard key={item.title} delay={i * 0.1} hoverLift={-5}>
              <div className="flex h-full flex-col p-6 text-left sm:p-8">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-yellow-400/10 transition-transform duration-300 group-hover:scale-110">
                    {item.icon}
                  </div>
                  <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-400">
                    {item.date}
                  </span>
                </div>

                <h3 className="mb-1 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mb-3 text-sm font-medium text-yellow-400">
                  {item.org}
                </p>
                <p className="mb-6 text-sm leading-relaxed text-gray-300">
                  {item.desc}
                </p>

                <div className="mt-auto">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded border border-yellow-400 px-4 py-2 text-sm font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                  >
                    <span>{item.linkLabel}</span>
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {certificates.map((cert, i) => (
            <SpotlightCard key={i} delay={(i % 3) * 0.06} hoverLift={-5}>
              <div className="flex h-full flex-col p-5 text-center sm:p-7">
                {/* Center Icon */}
                <div className="mb-4 flex justify-center">
                  <FaCertificate className="text-4xl text-yellow-400 transition-transform duration-300 group-hover:scale-110" />
                </div>

                <h3 className="mb-1 text-lg font-semibold">{cert.title}</h3>

                <p className="mb-6 text-sm text-gray-400">{cert.org}</p>

                {/* Center Button */}
                <div className="mt-auto">
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-auto inline-flex min-h-11 items-center justify-center gap-2 rounded border border-yellow-400 px-3 py-2 text-sm text-yellow-400 transition hover:bg-yellow-400 hover:text-black sm:px-4 sm:text-base"
                  >
                    View Certificate
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Certificates };
export default Certificates;
