import { useRef } from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";
import { EASE_OUT_EXPO } from "./motionConstants";

const educationData = [
  {
    year: "2025 - Present",
    title: "BSc (Hons) Computer Science",
    place: "University Of Westminster ",
    desc: "Studying core computer science subjects including software engineering, algorithms, databases, and web technologies with hands-on project experience.",
  },
  {
    year: "2022",
    title: "Assured Diploma in Information Technology",
    place: "ESOFT Metro Campus (Pearson)",
    desc: "Completed a strong foundation in IT and programming, covering core computing concepts, problem-solving, and basic software development skills.",
  },
  {
    year: "2010 - 2020",
    title: "GCE Ordinary Level",
    place: "Royal Collage, Colombo 7",
    desc: "Active student: Senior Prefect, Senior Scout, Volleyball Player, and strong academic performer.",
  },
  {
    year: "2020 - 2023",
    title: "GCE Advanced Level",
    place: "Royal College, Colombo 07",
    desc: "Served as a Senior Prefect and actively participated in sports and leadership activities alongside academics.",
  },
];

function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="education"
      className="glow-hover bg-[#2b2f33] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Title */}
        <SectionHeading
          eyebrow="EDUCATION"
          title="My Academic Journey"
          className="mb-12 sm:mb-16 lg:mb-20"
        />

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Background Track */}
          <div className="absolute bottom-0 left-2 top-0 w-[2px] bg-yellow-400/15 md:left-1/2 md:-translate-x-1/2" />

          {/* Scroll-Drawn Glowing Line */}
          <Motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-0 left-2 top-0 w-[2px] origin-top bg-gradient-to-b from-yellow-300 via-yellow-400 to-amber-500 shadow-[0_0_12px_rgba(250,204,21,0.65)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-14 lg:space-y-20">
            {educationData.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col pl-8 md:flex-row md:pl-0 ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Animated Milestone Dot */}
                <Motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 20,
                    delay: 0.08,
                  }}
                  viewport={{ once: true, amount: 0.5 }}
                  className="absolute left-2 z-10 size-5 -translate-x-1/2 rounded-full border-4 border-[#2b2f33] bg-yellow-400 shadow-[0_0_14px_rgba(250,204,21,0.85)] md:left-1/2"
                />

                {/* Card */}
                <Motion.div
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -36 : 36,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  viewport={{ once: true, amount: 0.25 }}
                  className={`w-full md:w-[45%] ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <SpotlightCard hoverLift={-4}>
                    <div
                      className={`p-5 sm:p-6 ${
                        index % 2 === 0 ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <p className="mb-1 text-sm font-medium text-yellow-400">
                        {item.year}
                      </p>

                      <h3 className="mb-1 text-xl font-semibold">
                        {item.title}
                      </h3>

                      <p className="mb-3 text-gray-400">{item.place}</p>

                      <p className="leading-relaxed text-gray-300">
                        {item.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </Motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export { Education };
export default Education;
