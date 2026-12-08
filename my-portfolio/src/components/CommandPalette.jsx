import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiCommand, FiMail, FiMoon, FiNavigation, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import portfolio from "../data/portfolio";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const actions = useMemo(() => {
    const nav = portfolio.navLinks.map((link) => ({
      id: `nav-${link.id}`,
      label: `Go to ${link.label}`,
      hint: `#${link.id}`,
      icon: FiNavigation,
      run: () => {
        document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
      },
    }));

    return [
      ...nav,
      {
        id: "email",
        label: `Email ${portfolio.personal.email}`,
        hint: "mailto",
        icon: FiMail,
        run: () => {
          window.location.href = `mailto:${portfolio.personal.email}`;
          setOpen(false);
        },
      },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        hint: "Theme",
        icon: theme === "dark" ? FiSun : FiMoon,
        run: () => {
          toggleTheme();
          setOpen(false);
        },
      },
    ];
  }, [theme, toggleTheme]);

  const filtered = actions.filter((action) =>
    action.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const onKey = (e) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setActive(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const runActive = () => {
    filtered[active]?.run();
  };

  const content = (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]">
          <motion.button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 bg-[#0a0a0f]/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={reducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="glass-panel relative z-10 w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <FiCommand className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((i) => Math.max(i - 1, 0));
                  }
                  if (e.key === "Enter") {
                    e.preventDefault();
                    runActive();
                  }
                }}
                placeholder="Jump to section or toggle theme..."
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <kbd className="rounded-md border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-muted">
                ESC
              </kbd>
            </div>

            <ul className="max-h-72 overflow-y-auto p-2">
              {filtered.length ? (
                filtered.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(index)}
                        onClick={action.run}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                          active === index
                            ? "bg-primary/15 text-ink"
                            : "text-muted hover:bg-primary/8 hover:text-ink"
                        }`}
                      >
                        <Icon className="shrink-0 text-primary" />
                        <span className="flex-1 font-medium">{action.label}</span>
                        <span className="text-xs text-muted">{action.hint}</span>
                      </button>
                    </li>
                  );
                })
              ) : (
                <li className="px-3 py-6 text-center text-sm text-muted">
                  No matching commands
                </li>
              )}
            </ul>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
}
