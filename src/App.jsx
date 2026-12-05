import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import FloatingDock from './components/FloatingDock';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProblemSolving from './components/ProblemSolving';
import CodingProfiles from './components/CodingProfiles';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        {/* Top Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-400 shadow-[0_0_12px_rgba(139,92,246,0.7)]"
          aria-hidden="true"
        />

        {/* Animated Starfield Particle Layer */}
        <div className="starfield-layer" aria-hidden="true" />

        {/* Subtle Ambient Nebula Glows */}
        <div
          className="pointer-events-none fixed -top-40 -left-32 z-0 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed top-1/2 -right-40 z-0 h-[440px] w-[440px] rounded-full bg-violet-600/10 blur-[150px]"
          aria-hidden="true"
        />

        <CustomCursor />

        <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

        <Navbar />
        <FloatingDock />

        <main className="relative z-10">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <ProblemSolving />
          <CodingProfiles />
          <Achievements />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
