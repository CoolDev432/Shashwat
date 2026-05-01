import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <SmoothScroll>
      <div className="bg-bg min-h-screen text-fg selection:bg-accent selection:text-bg">
        <CustomCursor />
        
        {/* Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
          style={{ scaleX }}
        />

        <Navbar />
        
        <main>
          <Hero />
          <div className="px-6 md:px-12">
            <Projects />
            <Skills />
            <Pricing />
          </div>
        </main>

        <Footer />

        {/* Aesthetic Grain Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] grain" />

        <style>{`
          .grain {
            background-image: url("https://grainy-gradients.vercel.app/noise.svg");
          }
        `}</style>
      </div>
    </SmoothScroll>
  );
}
