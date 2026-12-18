import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion as Motion } from "framer-motion";
import ScrollTop from "./components/ScrollTop.jsx";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import { ScrollProgress } from "./components/MotionPrimitives.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Experience from "./components/Experience.jsx";
import OpenSource from "./components/OpenSource.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Education from "./components/Education.jsx";
import Achievements from "./components/Achievements.jsx";
import Activities from "./components/Activities.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Testimonials from "./components/Testimonials.jsx";
function App() {
  const [loading, setLoading] = useState(true);

  // Hide the loader once the page has finished loading AND the signature
  // intro has played, with a safety cap so we never hang if `load` never fires.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDelay = prefersReducedMotion ? 700 : 3600;
    const start = Date.now();

    const finish = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minDelay - elapsed);
      setTimeout(() => setLoading(false), remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish);
    }

    const safety = setTimeout(() => setLoading(false), 6000);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(safety);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar />
      <ScrollTop />

      <AnimatePresence>
        {loading && <Loader onSkip={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Hero />
          <About />
          <Services />
          <Experience />
          <OpenSource />
          <Portfolio />
          <Education />
          <Achievements />
          <Activities />
          <Testimonials />
          <Contact />
          <Footer />
        </Motion.div>
      )}
    </MotionConfig>
  );
}

export default App;
