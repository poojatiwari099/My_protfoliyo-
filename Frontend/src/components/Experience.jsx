import { useEffect, useRef, useState } from "react";
import portfolio from "../data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import TimelineItem from "./TimelineItem";
import EducationCard from "./EducationCard";

export default function Experience() {
  const { experience, experienceFallback, education } = portfolio;
  const hasExperience = experience.length > 0;
  const lineRef = useRef(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLineHeight(100);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Journey"
          title="Experience &"
          accent="education"
          subtitle="Where I’ve learned, built, and grown so far."
        />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h3 className="mb-6 font-display text-xl font-bold text-ink">
              Experience
            </h3>

            {hasExperience ? (
              <div ref={lineRef} className="relative pl-7 sm:pl-8">
                <div className="absolute top-1 left-[7px] h-[calc(100%-8px)] w-[2px] overflow-hidden rounded bg-[var(--border)]">
                  <div
                    className="w-full bg-gradient-main transition-all duration-1000 ease-out"
                    style={{ height: `${lineHeight}%` }}
                  />
                </div>

                <ol className="space-y-8 sm:space-y-10">
                  {experience.map((job, index) => (
                    <ScrollReveal key={job.id} delay={index * 0.06}>
                      <TimelineItem job={job} index={index} />
                    </ScrollReveal>
                  ))}
                </ol>
              </div>
            ) : (
              <ScrollReveal>
                <div className="glass-glow rounded-3xl p-6">
                  <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                    Fresher
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {experienceFallback}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>

          <div>
            <h3 className="mb-6 font-display text-xl font-bold text-ink">
              Education
            </h3>
            <div className="relative pl-7 sm:pl-8">
              <div className="absolute top-1 left-[7px] h-[calc(100%-8px)] w-[2px] bg-gradient-accent" />
              <ol className="space-y-8">
                {education.map((edu, index) => (
                  <EducationCard key={edu.id} edu={edu} index={index} />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
