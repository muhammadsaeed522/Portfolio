"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { EmailLink } from "@/components/ui/EmailLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/data/site";
import { blurIn, fadeUp } from "@/lib/motion";

type FormState = { name: string; email: string; message: string };
type SubmitStatus = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        setFeedback(
          `Thanks! Your message was sent to ${siteConfig.email}. I'll reply soon.`
        );
        setForm({ name: "", email: "", message: "" });
        return;
      }

      setStatus("error");
      setFeedback(
        data.error ?? `Could not send. Please email ${siteConfig.email} directly.`
      );
    } catch {
      setStatus("error");
      setFeedback(`Network error. Please email ${siteConfig.email} directly.`);
    }
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden py-20 md:py-28">
      <motion.div
        aria-hidden
        className="section-glow right-0 top-1/2 h-80 w-80 -translate-y-1/2 bg-purple-500/12"
      />

      <div className="container-main relative">
        <AnimatedHeading
          label="Contact"
          title="Let's work together"
          subtitle="Have a project in mind? Fill the form — it sends straight to my inbox."
          align="center"
        />
        <motion.div
          variants={blurIn}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="card card-shine mt-12 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hover)] shadow-2xl"
        >
          <motion.div className="grid lg:grid-cols-2">
            <div className="relative overflow-hidden bg-gradient-to-br from-teal-600 to-teal-900 p-8 text-white md:p-12">
              <motion.div
                aria-hidden
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10"
                animate={{ scale: [1, 1.25, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              <motion.div
                aria-hidden
                className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/20 blur-2xl"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <p className="relative text-xs font-semibold uppercase tracking-widest text-teal-200">
                Get in touch
              </p>
              <h3 className="relative mt-2 font-serif text-3xl md:text-4xl">
                Ready to build something great?
              </h3>
              <p className="relative mt-4 text-teal-100/90">
                Open to internships, freelance work, and full-time roles.
              </p>
              <div className="relative mt-10 space-y-4 text-sm">
                <EmailLink className="text-white" />
                <motion.a
                  href={siteConfig.social.phone}
                  className="block hover:underline"
                  whileHover={{ x: 4 }}
                >
                  {siteConfig.phone}
                </motion.a>
                <p>{siteConfig.location}</p>
              </div>
              <SocialLinks className="relative mt-8 justify-start" />
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 bg-[var(--bg-card)] p-8 md:p-12">
              {(["name", "email", "message"] as const).map((field, i) => (
                <motion.div
                  key={field}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor={field}
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    {field === "message"
                      ? "Message"
                      : field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  {field === "message" ? (
                    <textarea
                      id={field}
                      rows={4}
                      required
                      disabled={status === "loading"}
                      value={form[field]}
                      onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))}
                      className="input-dark w-full resize-none rounded-xl px-4 py-3 text-sm disabled:opacity-60"
                      placeholder="Tell me about your project…"
                    />
                  ) : (
                    <input
                      id={field}
                      type={field === "email" ? "email" : "text"}
                      required
                      disabled={status === "loading"}
                      value={form[field]}
                      onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))}
                      className="input-dark w-full rounded-xl px-4 py-3 text-sm disabled:opacity-60"
                      placeholder={
                        field === "email" ? "your@email.com" : "Your name"
                      }
                    />
                  )}
                </motion.div>
              ))}

              {feedback && (
                <p
                  role="status"
                  className={`text-sm ${
                    status === "error" ? "text-red-400" : "text-[var(--accent)]"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <Button
                type="submit"
                className="w-full justify-center"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending…" : "Send message"}
              </Button>

              <p className="text-center text-[11px] text-[var(--text-subtle)]">
                Delivered to {siteConfig.email} — no need to open your email app.
              </p>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
