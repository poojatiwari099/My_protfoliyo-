import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenuAlt3, HiMoon, HiSun, HiX } from "react-icons/hi";
import { useTheme } from "../context/ThemeContext";
import portfolio from "../data/portfolio";

export default function Navbar({ activeSection }) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { personal, navLinks } = portfolio;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 12);
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open
          ? "border-b border-[var(--border)] bg-bg/75 shadow-lg shadow-black/5 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-main transition-transform"
        style={{ transform: `scaleX(${progress / 100})` }}
      />

      <nav className="section-shell flex h-16 items-center justify-between sm:h-20">
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="font-display text-lg font-bold tracking-tight text-ink transition hover:text-primary"
        >
          {personal.name}
          <span className="text-gradient">.</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition duration-300 ${
                activeSection === link.id
                  ? "text-primary"
                  : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
              {activeSection === link.id ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-lg bg-primary/12"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : null}
            </button>
          ))}

          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            whileTap={{ rotate: 180, scale: 0.9 }}
            className="ml-2 rounded-xl border border-[var(--border)] p-2 text-ink transition hover:border-primary hover:text-primary"
          >
            {theme === "light" ? <HiMoon size={18} /> : <HiSun size={18} />}
          </motion.button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            whileTap={{ rotate: 180 }}
            className="rounded-xl border border-[var(--border)] p-2 text-ink"
          >
            {theme === "light" ? <HiMoon size={18} /> : <HiSun size={18} />}
          </motion.button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-xl border border-[var(--border)] p-2 text-ink"
          >
            {open ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-[var(--border)] bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="section-shell flex flex-col gap-1 py-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.id)}
                  className={`rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    activeSection === link.id
                      ? "bg-primary/12 text-primary"
                      : "text-ink"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <p className="mt-2 px-3 text-xs text-muted">
                Tip: press <kbd className="text-primary">Ctrl/⌘ + K</kbd> for commands
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
