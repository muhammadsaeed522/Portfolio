text = r'''"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-[var(--bg-muted)] py-20 md:py-28">
      <div className="container-main">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="font-serif text-4xl text-[var(--text)] md:text-5xl">
          Tools I work with daily
        </h2>
        <p className="mt-4 max-w-xl text-[var(--text-muted)]">
          From frontend interfaces to databases, devices, and motion. Focused on shipping reliable products.
        </p>

        <motion.div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="card p-5"
            >
              <HEADER_ROW>
                <span className="font-semibold text-[var(--text)]">{skill.name}</span>
                <span className="text-sm font-medium text-[var(--accent)]">{skill.level}%</span>
              </HEADER_ROW>
              <PROGRESS_TRACK>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1 }}
                />
              </PROGRESS_TRACK>
              <p className="mt-2 text-xs capitalize text-[var(--text-subtle)]">{skill.category}</p>
            </motion.div>
          ))}
        </GRID>
      </CONTAINER>
    </section>
  );
}
'''
text = text.replace("<HEADER_ROW>", '<div className="mb-3 flex items-center justify-between">')
text = text.replace("</HEADER_ROW>", "</div>")
text = text.replace("<PROGRESS_TRACK>", '<div className="h-2 overflow-hidden rounded-full bg-stone-200">')
text = text.replace("</PROGRESS_TRACK>", "</div>")
text = text.replace("<GRID>", '<motion.div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">'.replace("motion.", ""))
text = text.replace("</GRID>", "</div>")
text = text.replace("<CONTAINER>", '<div className="container-main">')
text = text.replace("</CONTAINER>", "</div>")
# fix grid - I messed up replace
text = text.replace('<motion.div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">'.replace("motion.", ""), '<motion.div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">')

open(r"c:\all files\portfolio\src\components\sections\Skills.tsx", "w", encoding="utf-8").write(text)
