"use client";

import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { staggerContainer } from "@/lib/motion";

export function Projects() {
  return (
    <section id="projects" className="section-pad relative overflow-hidden py-20 md:py-28">
      <motion.div
        aria-hidden
        className="section-glow left-0 top-1/3 h-72 w-72 bg-teal-500/10"
        animate={{ y: [0, 30, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="section-glow right-0 bottom-1/4 h-64 w-64 bg-purple-500/10"
        animate={{ x: [0, -25, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-main relative">
        <AnimatedHeading
          label="Work"
          title="Selected projects"
          subtitle="Real applications across desktop, web, IoT, and embedded systems."
        />

        <motion.div
          className="section-line mt-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-sm text-[var(--text-subtle)]"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--accent)]"
          />
          Hover cards for spotlight & details · {projects.length} projects
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
