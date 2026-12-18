import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import portfolio from "../data/portfolio";

export default function Footer() {
  const { personal, navLinks } = portfolio;
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-6 pb-10">
      <div className="mx-auto mb-8 h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="section-shell flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-ink">
            {personal.name}
            <span className="text-gradient">.</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            © {year} · Built with React, Vite & Tailwind CSS
          </p>
          <p className="mt-1 text-xs text-muted">
            Press <span className="text-primary">Ctrl/⌘ + K</span> for command palette
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          {navLinks.slice(1).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-muted transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-[var(--border)] p-2 text-muted transition hover:border-primary hover:text-primary"
          >
            <FiGithub />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-[var(--border)] p-2 text-muted transition hover:border-primary hover:text-primary"
          >
            <FiLinkedin />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            title={personal.email}
            className="rounded-xl border border-[var(--border)] p-2 text-muted transition hover:border-primary hover:text-primary"
          >
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  );
}
