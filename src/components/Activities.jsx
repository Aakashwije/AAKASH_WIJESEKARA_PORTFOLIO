import {
  FaStar,
  FaMedal,
  FaFlag,
  FaTrophy,
  FaCrown,
  FaShieldAlt,
} from "react-icons/fa";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";


const activities = [
  {
    year: "2025",
    title: "Represented the Mercantile Hockey Team",
    place: "Mercantile Hockey",
    desc: "Competed in national-level mercantile hockey tournaments representing the Mercantile team.",
    icon: <FaFlag />,
  },
  {
    year: "2024",
    title: "Co-Chair – Blue & Gold Hockey 7s Tournament",
    place: "Royal College Hockey Club (RCHC)",
    desc: "Co-chaired the Blue & Gold Hockey 7s, the largest hockey tournament in Sri Lanka, managing operations and event coordination.",
    icon: <FaTrophy />,
  },
  {
    year: "2023 - 2025",
    title: "Represented the National Hockey Team",
    place: "Sri Lanka National Team",
    desc: "Represented Sri Lanka at competitive events, showcasing discipline, leadership, and teamwork at the highest level.",
    icon: <FaShieldAlt />,
  },
  {
    year: "2024 - Present",
    title: "Representing CIAP (Pvt) Ltd Hockey Team",
    place: "CIAP (Pvt) Ltd",
    desc: "Currently representing the CIAP (Pvt) Ltd hockey team in competitive tournaments.",
    icon: <FaMedal />,
  },
  {
    year: "2023/24",
    title: "Senior Prefect",
    place: "Royal College, Colombo 07",
    desc: "Served as a Senior Prefect, contributing to student leadership, event coordination, and discipline management.",
    icon: <FaCrown />,
  },
  {
    year: "2021 - 2024",
    title: "Double Coloursman (Hockey & Squash)",
    place: "Royal College, Colombo 07",
    desc: "Awarded Double Colours for outstanding performance in Hockey and Squash across three years.",
    icon: <FaStar />,
  },
  {
    year: "2023",
    title: "Captain – Royal College 1st XI Hockey Team",
    place: "Royal College, Colombo 07",
    desc: "Led the 1st XI Hockey team as Captain, focusing on performance, teamwork, and match leadership.",
    icon: <FaTrophy />,
  },
  {
    year: "2019",
    title: "Represented the National Squash Team",
    place: "Sri Lanka National Team",
    desc: "Represented Sri Lanka in squash competitions, demonstrating high-level skill and competitive performance.",
    icon: <FaMedal />,
  },
];

function Activities() {
  return (
    <section
      id="activities"
      className="glow-hover bg-[#2f3338] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* TITLE */}
        <SectionHeading
          eyebrow="ACTIVITIES & LEADERSHIP"
          title="Beyond Academics"
        />

        {/* CARDS GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {activities.map((item, i) => (
            <SpotlightCard key={i} delay={(i % 4) * 0.06} hoverLift={-6}>
              <div className="p-5 text-center sm:p-6">
                <div className="mb-4 flex justify-center">
                  <span className="text-4xl text-yellow-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                    {item.icon}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>

                <p className="text-sm leading-relaxed text-gray-400">
                  {item.desc}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Activities };
export default Activities;
