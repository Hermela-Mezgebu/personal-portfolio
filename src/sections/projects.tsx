"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/site-data";
import { ExternalLink, GitBranch, FolderCode } from "lucide-react";

const allTechs = Array.from(new Set(projects.flatMap((p) => p.technologies)));

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.1 }}
      className="group relative h-full"
    >
      <div className="absolute -inset-0.5 bg-teal/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative h-full flex flex-col rounded-2xl bg-card border border-border group-hover:border-teal/30 transition-all duration-300 overflow-hidden">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block shrink-0 relative overflow-hidden aspect-video"
        >
          <div className="w-full h-full bg-gradient-to-br from-bg-secondary to-card flex items-center justify-center">
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 text-muted p-4">
                <FolderCode className="w-10 h-10 text-teal/40" />
                <span className="text-sm text-center font-medium text-heading/60">
                  {project.title}
                </span>
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="px-4 py-2 rounded-lg bg-teal text-bg text-sm font-medium flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              View Project
            </span>
          </div>
        </a>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-lg font-semibold text-heading mb-2 line-clamp-2 min-h-[3.5rem]">
            {project.title}
          </h3>
          <p className="text-sm text-body mb-4 line-clamp-2 min-h-[2.5rem]">
            {project.description}
          </p>
          <div className="mt-auto flex items-end justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-full bg-teal/5 text-teal border border-teal/10"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 p-2 rounded-lg text-muted hover:text-teal hover:bg-teal/5 transition-all"
            >
              <GitBranch className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeTech, setActiveTech] = useState("All");

  const filtered =
    activeTech === "All"
      ? projects
      : projects.filter((p) => p.technologies.includes(activeTech));

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(122,217,216,0.05), transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase mb-6">
            My Work
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-heading mb-4">
            Featured <span className="text-teal">Projects</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            A selection of projects I have built and designed
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTech("All")}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTech === "All"
                ? "bg-teal text-bg"
                : "bg-card border border-border text-muted hover:text-heading hover:border-teal/30"
            }`}
          >
            All
          </button>
          {allTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => setActiveTech(tech)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTech === tech
                  ? "bg-teal text-bg"
                  : "bg-card border border-border text-muted hover:text-heading hover:border-teal/30"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
