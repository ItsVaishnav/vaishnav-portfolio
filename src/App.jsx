import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ResumeTimeline from "./components/ResumeTimeline";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubRepos from "./components/GitHubRepos";
import CallToAction from "./components/CallToAction";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";
import InteractiveBackground from "./components/InteractiveBackground";
import { motion, useScroll, useSpring } from "framer-motion";

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#07090e] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600">
      
      {/* Top Precision Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar onOpenResume={() => setIsResumeOpen(true)} />
      
      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <ResumeTimeline onOpenResume={() => setIsResumeOpen(true)} />
        <Experience />
        <Skills />
        <Projects />
        <GitHubRepos /> 
        <CallToAction onOpenResume={() => setIsResumeOpen(true)} />
        <Contact />
      </main>

      <Footer />

      <InteractiveBackground />

      {/* Online Interactive & Printable CV Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
