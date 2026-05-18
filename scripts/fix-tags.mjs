import fs from "fs";

const dc = "</div>";
const mc = "</motion.div>";

const skills = `"use client";

import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { skills } from "@/data/skills";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Skills() {
  return (
    <section id="skills" className="section-pad relative overflow-hidden bg-[var(--bg-muted)] py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl"
      />

      <div className="container-main relative">
        <AnimatedHeading
          label="Skills"
          title="Tools I work with daily"
          subtitle="From interfaces to databases, devices, and motion."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -8, scale: 1.02 }}
              className="card card-interactive group p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {skill.name}
                </span>
                <span className="text-sm font-bold text-[var(--accent)]">{skill.level}%</span>
              ${dc}
              <div className="h-2.5 overflow-hidden rounded-full bg-stone-200/80">
                <motion.div
                  className="skill-bar-glow h-full rounded-full"
                  style={{ backgroundColor: skill.color, color: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: \`\${skill.level}%\` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              ${dc}
              <p className="mt-2 text-xs capitalize text-[var(--text-subtle)]">{skill.category}</p>
            ${mc}
          ))}
        ${mc}
      ${dc}
    </section>
  );
}
`;

fs.writeFileSync("c:/all files/portfolio/src/components/sections/Skills.tsx", skills);

const exp = `"use client";

import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { experience } from "@/data/experience";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-[var(--bg-muted)] py-20 md:py-28">
      <div className="container-main">
        <AnimatedHeading label="Experience" title="Where I've worked" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mt-12 space-y-8"
        >
          <motion.div
            aria-hidden
            className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-[var(--accent)] via-teal-400 to-transparent md:left-8"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
          />

          {experience.map((item, i) => (
            <motion.div
              key={item.company}
              variants={fadeUp}
              custom={i}
              whileHover={{ x: 8 }}
              className="card card-interactive relative ml-0 border-l-4 border-l-[var(--accent)] p-6 md:ml-12 md:p-8"
            >
              <motion.div
                className="absolute -left-3 top-8 hidden h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-xs text-white md:flex"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
              >
                {i + 1}
              ${mc}
              <p className="text-sm font-medium text-[var(--accent)]">{item.period}</p>
              <h3 className="mt-1 text-xl font-semibold text-[var(--text)]">{item.company}</h3>
              <p className="text-sm text-[var(--text-muted)]">{item.role}</p>
              <p className="mt-3 text-[var(--text-muted)]">{item.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.highlights.map((h, hi) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + hi * 0.05 }}
                    className="flex items-center gap-2 text-sm text-[var(--text-muted)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {h}
                  </motion.li>
                ))}
              </ul>
            ${mc}
          ))}
        ${mc}
      ${dc}
    </section>
  );
}
`;

fs.writeFileSync("c:/all files/portfolio/src/components/sections/Experience.tsx", exp);

const contact = `"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { fadeUp } from "@/lib/motion";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(\`Portfolio - \${form.name}\`);
    const body = encodeURIComponent(form.message);
    window.location.href = \`mailto:\${siteConfig.email}?subject=\${subject}&body=\${body}\`;
  };

  return (
    <section id="contact" className="section-pad py-20 md:py-28">
      <div className="container-main">
        <AnimatedHeading
          label="Contact"
          title="Let's work together"
          subtitle="Have a project in mind? I'd love to hear from you."
          align="center"
        />

        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="card card-shine mt-12 overflow-hidden rounded-[var(--radius-lg)] shadow-xl"
        >
          <div className="grid lg:grid-cols-2">
            <motion.div className="relative overflow-hidden bg-[var(--accent)] p-8 text-white md:p-12">
              <motion.div
                aria-hidden
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <p className="relative text-xs font-semibold uppercase tracking-widest text-teal-200">Get in touch</p>
              <h3 className="relative mt-2 font-serif text-3xl md:text-4xl">Ready to build something great?</h3>
              <p className="relative mt-4 text-teal-100/90">Open to internships, freelance work, and full-time roles.</p>
              <motion.div className="relative mt-10 space-y-4 text-sm">
                <a href={siteConfig.social.email} className="block hover:underline">{siteConfig.email}</a>
                <a href={siteConfig.social.phone} className="block hover:underline">{siteConfig.phone}</a>
                <p>{siteConfig.location}</p>
              ${dc}
            ${dc}
            <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 md:p-12">
              {(["name", "email", "message"] as const).map((field, i) => (
                <motion.div key={field} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <label htmlFor={field} className="mb-2 block text-sm font-medium text-[var(--text)]">
                    {field === "message" ? "Message" : field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  {field === "message" ? (
                    <textarea id={field} rows={4} required value={form[field]} onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))} className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]" />
                  ) : (
                    <input id={field} type={field === "email" ? "email" : "text"} required value={form[field]} onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))} className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]" />
                  )}
                ${mc}
              ))}
              <Button type="submit" className="w-full justify-center">Send message</Button>
            </form>
          ${dc}
        ${mc}
      ${dc}
    </section>
  );
}
`;

// Fix contact template - left col and info wrapper must be div
let c = contact
  .replace('<motion.div className="relative overflow-hidden bg', '<motion.div className="relative overflow-hidden bg') // keep left as div
  .replace('<motion.div className="relative overflow-hidden bg', '<motion.div className="relative overflow-hidden bg');

c = `"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { fadeUp } from "@/lib/motion";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(\`Portfolio - \${form.name}\`);
    const body = encodeURIComponent(form.message);
    window.location.href = \`mailto:\${siteConfig.email}?subject=\${subject}&body=\${body}\`;
  };

  return (
    <section id="contact" className="section-pad py-20 md:py-28">
      <div className="container-main">
        <AnimatedHeading label="Contact" title="Let's work together" subtitle="Have a project in mind? I'd love to hear from you." align="center" />
        <motion.div variants={fadeUp} custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} className="card card-shine mt-12 overflow-hidden rounded-[var(--radius-lg)] shadow-xl">
          <div className="grid lg:grid-cols-2">
            <div className="relative overflow-hidden bg-[var(--accent)] p-8 text-white md:p-12">
              <motion.div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
              <p className="relative text-xs font-semibold uppercase tracking-widest text-teal-200">Get in touch</p>
              <h3 className="relative mt-2 font-serif text-3xl md:text-4xl">Ready to build something great?</h3>
              <p className="relative mt-4 text-teal-100/90">Open to internships, freelance work, and full-time roles.</p>
              <div className="relative mt-10 space-y-4 text-sm">
                <a href={siteConfig.social.email} className="block hover:underline">{siteConfig.email}</a>
                <a href={siteConfig.social.phone} className="block hover:underline">{siteConfig.phone}</a>
                <p>{siteConfig.location}</p>
              ${dc}
            ${dc}
            <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 md:p-12">
              {(["name", "email", "message"] as const).map((field, i) => (
                <motion.div key={field} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <label htmlFor={field} className="mb-2 block text-sm font-medium text-[var(--text)]">{field === "message" ? "Message" : field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  {field === "message" ? (
                    <textarea id={field} rows={4} required value={form[field]} onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))} className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]" />
                  ) : (
                    <input id={field} type={field === "email" ? "email" : "text"} required value={form[field]} onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))} className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]" />
                  )}
                ${mc}
              ))}
              <Button type="submit" className="w-full justify-center">Send message</Button>
            </form>
          ${dc}
        ${mc}
      ${dc}
    </section>
  );
}
`;

fs.writeFileSync("c:/all files/portfolio/src/components/sections/Contact.tsx", c);
console.log("fixed");

