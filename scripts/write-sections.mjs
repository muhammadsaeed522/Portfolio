import fs from "fs";
import path from "path";

const root = path.join("c:", "all files", "portfolio", "src", "components", "sections");

const skills = `"use client";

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
              <div className="mb-3 flex items-center justify-between">
                <span className="font-semibold text-[var(--text)]">{skill.name}</span>
                <span className="text-sm font-medium text-[var(--accent)]">{skill.level}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-stone-200">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: \`\${skill.level}%\` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1 }}
                />
              </div>
              <p className="mt-2 text-xs capitalize text-[var(--text-subtle)]">{skill.category}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
`;

// Fix skills - replace wrong closings in template
const skillsFixed = skills
  .replace('<motion.div className="mt-12 grid', '<div className="mt-12 grid')
  .replace('        </div>\n      </motion.div>\n    </section>', '        </div>\n      </div>\n    </section>');

const experience = `"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-[var(--bg-muted)] py-20 md:py-28">
      <div className="container-main">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="font-serif text-4xl text-[var(--text)] md:text-5xl">Where I&apos;ve worked</h2>

        <div className="mt-12 space-y-8">
          {experience.map((item, i) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card relative border-l-4 border-l-[var(--accent)] p-6 md:p-8"
            >
              <p className="text-sm font-medium text-[var(--accent)]">{item.period}</p>
              <h3 className="mt-1 text-xl font-semibold text-[var(--text)]">{item.company}</h3>
              <p className="text-sm text-[var(--text-muted)]">{item.role}</p>
              <p className="mt-3 text-[var(--text-muted)]">{item.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                    <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
`;

fs.writeFileSync(path.join(root, "Skills.tsx"), skillsFixed);
fs.writeFileSync(path.join(root, "Experience.tsx"), experience);
console.log("Written Skills.tsx and Experience.tsx");
