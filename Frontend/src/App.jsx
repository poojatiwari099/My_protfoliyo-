import { useMemo } from "react";
import { motion } from "framer-motion";
import About from "./components/About";
import BackToTop from "./components/BackToTop";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import SpotlightBackground from "./components/SpotlightBackground";
import { ThemeProvider } from "./context/ThemeContext";
import portfolio from "./data/portfolio";
import useActiveSection from "./hooks/useActiveSection";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion";

function PortfolioApp() {
  const sectionIds = useMemo(
    () => portfolio.navLinks.map((link) => link.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="relative min-h-screen bg-bg text-ink"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55 }}
    >
      <SpotlightBackground />
      <CommandPalette />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
