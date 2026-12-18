import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowDownRight,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import portfolio from "../data/portfolio";
import useTypingEffect from "../hooks/useTypingEffect";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import { easeOut, fadeUp, staggerContainer } from "../lib/motion";
import CountUp from "./CountUp";

const badgeList = ["React", "Node.js", "MongoDB", "Tailwind", "TypeScript", "JWT"];

const CODE_LINES = [
  "const developer = {",
  '  name: "__NAME__",',
  '  stack: ["React", "Node", "MongoDB"],',
  '  focus: "Full Stack",',
  "  shipping: true,",
  "};",
  "",
  "export default developer;",
];

export default function Hero() {
  const { personal, about } = portfolio;
  const reducedMotion = usePrefersReducedMotion();
  const roles = personal.roles?.length
    ? personal.roles
    : [personal.role || "Full Stack Developer"];
  const typedRole = useTypingEffect(roles);
  const stats = about.stats || [];
  const statsRef = useRef(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fullCode = useMemo(
    () => CODE_LINES.map((line) => line.replace("__NAME__", personal.name)).join("\n"),
    [personal.name]
  );
  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    if (reducedMotion) {
      setTypedCode(fullCode);
      return undefined;
    }

    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTypedCode(fullCode.slice(0, i));
      if (i >= fullCode.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [fullCode, reducedMotion]);

  const codeLines = typedCode.split("\n");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-20"
    >
      {/* Background layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
        }}
      />
      <div className="noise-overlay pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl"
        animate={
          reducedMotion
            ? undefined
            : { y: [0, -20, 0], x: [0, 12, 0], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-32 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"
        animate={
          reducedMotion
            ? undefined
            : { y: [0, 22, 0], x: [0, -14, 0], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      <div className="section-shell relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Left */}
          <motion.div
            variants={staggerContainer}
            initial={reducedMotion ? false : "hidden"}
            animate="show"
          >
            <motion.span
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-highlight" />
              Available for work
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="font-display leading-[1.15] font-extrabold tracking-tight text-ink"
            >
              <span className="block text-4xl sm:text-5xl lg:text-6xl">
                Hi, I&apos;m
              </span>
              <span className="text-gradient mt-1 block whitespace-nowrap text-[clamp(1.85rem,7.2vw,3.5rem)]">
                {personal.name}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 min-h-[2rem] text-xl font-semibold text-ink sm:text-2xl"
            >
              <span className="text-gradient">{typedRole}</span>
              <motion.span
                className="ml-0.5 inline-block h-6 w-[2px] bg-primary align-middle sm:h-7"
                animate={reducedMotion ? undefined : { opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {personal.intro}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.button
                type="button"
                onClick={() => scrollTo("projects")}
                className="btn-primary"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects
                <FiArrowDownRight />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => scrollTo("contact")}
                className="btn-outline"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Contact Me
              </motion.button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
              {[
                {
                  href: personal.github,
                  icon: FiGithub,
                  label: "GitHub",
                  ariaLabel: "GitHub",
                  title: "GitHub",
                  external: true,
                },
                {
                  href: personal.linkedin,
                  icon: FiLinkedin,
                  label: "LinkedIn",
                  ariaLabel: "LinkedIn",
                  title: "LinkedIn",
                  external: true,
                },
                {
                  href: `mailto:${personal.email}`,
                  icon: FiMail,
                  label: "Email",
                  ariaLabel: "Send email",
                  title: personal.email,
                  external: false,
                },
              ].map(({ href, icon: Icon, label, ariaLabel, title, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  aria-label={ariaLabel}
                  title={title}
                  className="rounded-xl border border-[var(--border)] bg-surface/50 p-2.5 text-muted transition hover:border-primary hover:text-primary"
                  whileHover={{ y: -4, scale: 1.08, color: "var(--primary)" }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: easeOut }}
            className="relative mx-auto w-full max-w-md"
          >
            {/* Floating status cards — desktop only */}
            <motion.div
              className="absolute -top-4 -left-6 z-20 hidden rounded-2xl border border-[var(--border)] bg-surface/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md lg:block"
              animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                Status
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-ink">
                <span className="h-2 w-2 rounded-full bg-highlight" />
                Shipping features
              </p>
            </motion.div>

            <motion.div
              className="absolute -right-4 bottom-28 z-20 hidden rounded-2xl border border-[var(--border)] bg-surface/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md lg:block"
              animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
            >
              <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                Focus
              </p>
              <p className="mt-0.5 text-sm font-semibold text-gradient">
                Full Stack
              </p>
            </motion.div>

            {/* Code card */}
            <div className="glass-glow relative overflow-hidden rounded-3xl">
              <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                <span className="h-2.5 w-2.5 rounded-full bg-highlight" />
                <span className="ml-2 font-mono text-xs text-muted">
                  portfolio.dev
                </span>
              </div>

              <div className="flex min-h-[200px] gap-0 overflow-x-auto px-2 py-4 sm:min-h-[220px]">
                <div
                  aria-hidden
                  className="select-none pr-3 text-right font-mono text-[11px] leading-6 text-muted/50 sm:text-xs sm:leading-6"
                >
                  {codeLines.map((_, i) => (
                    <div key={`ln-${i}`}>{i + 1}</div>
                  ))}
                </div>
                <pre className="flex-1 font-mono text-[11px] leading-6 text-ink sm:text-xs sm:leading-6">
                  <code>{typedCode}</code>
                  <motion.span
                    className="inline-block h-3.5 w-[2px] bg-primary align-middle"
                    animate={reducedMotion ? undefined : { opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                </pre>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] bg-bg/40 px-4 py-2.5">
                <span className="flex items-center gap-2 font-mono text-[11px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
                  main · clean
                </span>
                <span className="font-mono text-[11px] text-primary">
                  JS · UTF-8
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {badgeList.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={
                    reducedMotion ? false : { opacity: 0, y: 10, scale: 0.92 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.35 + i * 0.06,
                    type: "spring",
                    stiffness: 260,
                  }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="cursor-default rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-ink"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom stats strip */}
        {stats.length ? (
          <motion.div
            ref={statsRef}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55, ease: easeOut }}
            className="mt-14 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-4 sm:gap-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-display text-4xl font-bold leading-none text-gradient sm:text-5xl">
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix || ""}
                    active={statsActive}
                  />
                </p>
                <p className="mt-2 text-xs font-semibold tracking-wide text-muted uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        ) : null}
      </div>

   
     
    </section>
  );
}
