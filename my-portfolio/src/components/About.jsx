import { useEffect, useRef, useState } from "react";
import portfolio from "../data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import StatCard from "./StatCard";

export default function About() {
  const { about, personal } = portfolio;
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="Building with"
          accent="clarity & craft"
          subtitle="A quick look at how I work and what I care about."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14">
          <ScrollReveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.description.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <p>
              Based in{" "}
              <span className="font-semibold text-ink">{personal.location}</span>
              . Open to freelance, internships, and full-time roles.
            </p>

            <ul className="mt-6 space-y-3">
              {about.highlights.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-l-2 border-primary/70 pl-4 text-ink transition duration-300 hover:border-secondary hover:pl-5"
                >
                  <span className="pt-0.5 text-sm font-semibold tracking-wide text-primary">
                    0{index + 1}
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <div
            ref={statsRef}
            className="grid auto-rows-fr grid-cols-2 gap-4 sm:gap-5"
          >
            {(about.stats || []).map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.06} className="h-full">
                <StatCard
                  index={index + 1}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix || ""}
                  active={statsVisible}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
