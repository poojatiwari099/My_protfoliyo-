import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import portfolio from "../data/portfolio";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${API_BASE}/api/projects`;

function normalizeProject(project, index) {
  return {
    id: project._id || project.id || index + 1,
    name: project.title || project.name || "Untitled Project",
    description: project.description || "",
    tech: Array.isArray(project.tech) ? project.tech : [],
    github: project.githubUrl || project.github || "",
    live: project.liveUrl || project.live || "",
    image: project.image || "",
  };
}

function getFallbackProjects() {
  return portfolio.projects.map((project, index) =>
    normalizeProject(project, index)
  );
}

function ProjectSkeleton() {
  return (
    <div className="glass-panel animate-pulse overflow-hidden rounded-2xl">
      <div className="h-44 bg-muted/20" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-2/3 rounded bg-muted/20" />
        <div className="h-3 w-full rounded bg-muted/15" />
        <div className="h-3 w-5/6 rounded bg-muted/15" />
        <div className="mt-4 flex gap-2">
          <div className="h-6 w-16 rounded bg-muted/15" />
          <div className="h-6 w-16 rounded bg-muted/15" />
          <div className="h-6 w-16 rounded bg-muted/15" />
        </div>
        <div className="mt-4 flex gap-2 border-t border-[var(--border)] pt-4">
          <div className="h-8 w-20 rounded-xl bg-muted/15" />
          <div className="h-8 w-24 rounded-xl bg-muted/15" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch projects");

        const data = await res.json();
        const list = Array.isArray(data) ? data : [];

        if (!cancelled) {
          setProjects(
            list.map((project, index) => normalizeProject(project, index))
          );
        }
      } catch {
        if (!cancelled) {
          setError(
            "Couldn’t load projects from the server. Showing saved portfolio data."
          );
          setProjects(getFallbackProjects());
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected"
          accent="work"
          subtitle="Open a card for details, and jump to GitHub or live demos."
        />

        <ScrollReveal className="mb-8">
          <p className="text-sm font-medium text-muted">
            {projects.length} project{projects.length === 1 ? "" : "s"}
          </p>
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ProjectSkeleton />
            <ProjectSkeleton />
            <ProjectSkeleton />
          </div>
        ) : (
          <>
            {error ? (
              <p
                className="mb-6 rounded-xl border border-secondary/40 bg-secondary/10 px-4 py-3 text-sm text-secondary"
                role="status"
              >
                {error}
              </p>
            ) : null}

            <motion.div
              layout={!reducedMotion}
              className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onOpen={setSelected}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {!projects.length ? (
              <p className="mt-8 text-center text-sm text-muted">
                No projects to show yet.
              </p>
            ) : null}
          </>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
