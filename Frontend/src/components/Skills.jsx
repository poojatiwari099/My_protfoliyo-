import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import portfolio from "../data/portfolio";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import SkillCard from "./SkillCard";
import SkillMarquee from "./SkillMarquee";
import SkillTabs from "./SkillTabs";

function normalizeToken(value = "") {
  return value
    .toLowerCase()
    .replace(/\.js\b/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function skillUsedInCount(skillName, projects = []) {
  const skillToken = normalizeToken(skillName);
  if (!skillToken) return 0;

  return projects.reduce((count, project) => {
    const techList = Array.isArray(project.tech) ? project.tech : [];
    const matched = techList.some((tech) => {
      const techToken = normalizeToken(tech);
      if (!techToken) return false;
      return (
        skillToken.includes(techToken) ||
        techToken.includes(skillToken) ||
        skillToken.startsWith(techToken) ||
        techToken.startsWith(skillToken)
      );
    });
    return matched ? count + 1 : count;
  }, 0);
}

function normalizeSkill(entry) {
  if (typeof entry === "string") return entry;
  return entry?.name || "Skill";
}

export default function Skills() {
  const { skills, projects } = portfolio;
  const categories = useMemo(() => Object.keys(skills), [skills]);
  const [active, setActive] = useState(categories[0] || "Frontend");
  const reducedMotion = usePrefersReducedMotion();

  const counts = useMemo(() => {
    const map = {};
    categories.forEach((category) => {
      map[category] = (skills[category] || []).length;
    });
    return map;
  }, [categories, skills]);

  const marqueeItems = useMemo(
    () => Object.values(skills).flat().map(normalizeSkill),
    [skills]
  );

  const activeSkills = useMemo(() => {
    const list = (skills[active] || []).map(normalizeSkill);
    return list.map((name) => ({
      name,
      usedIn: skillUsedInCount(name, projects || []),
    }));
  }, [skills, active, projects]);

  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I"
          accent="ship with"
          subtitle="A practical toolkit across languages, frontend, backend, databases, and deployment."
        />

        <ScrollReveal className="mb-6">
          <SkillTabs
            categories={categories}
            counts={counts}
            active={active}
            onChange={setActive}
          />
        </ScrollReveal>

        <div className="glass-panel rounded-3xl p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              role="tabpanel"
              id={`skill-panel-${active}`}
              aria-labelledby={`skill-tab-${active}`}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
            >
              {activeSkills.map((skill, index) => (
                <SkillCard
                  key={`${active}-${skill.name}`}
                  name={skill.name}
                  usedIn={skill.usedIn}
                  featured={index === 0}
                  delay={reducedMotion ? 0 : index * 0.04}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <SkillMarquee items={marqueeItems} />
      </div>
    </section>
  );
}
