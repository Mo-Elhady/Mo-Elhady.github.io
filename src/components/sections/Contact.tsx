"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import QRCodeBox from "../QRCodeBox";
import type { SiteConfig } from "@/lib/types";

/**
 * Contact section for the static build. The form opens the visitor's email
 * app with the message pre-filled (no server, no database needed), so the
 * message always reaches the real inbox instead of failing silently.
 */
export default function Contact({ site }: { site: SiteConfig }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio message from ${form.name.trim() || "a visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const links = [
    { icon: Linkedin, label: "LinkedIn", value: site.linkedin, href: site.linkedin },
    { icon: Github, label: "GitHub", value: site.github.replace(/^https?:\/\/(www\.)?/, ""), href: site.github },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="GET IN TOUCH"
          title="Let's Connect"
          subtitle="Have a project in mind, an opportunity, or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* Socials + QR */}
          <Reveal>
            <div className="hud-card flex h-full flex-col gap-6 p-7 md:p-8">
              <ul className="space-y-3">
                {links.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-line/50 bg-deep/60 px-4 py-3 transition-all hover:border-neon/60 hover:shadow-glow-sm"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon transition-transform group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-head text-xs font-bold uppercase tracking-wider text-neon">{label}</span>
                        <span className="block truncate text-sm text-emerald-100/75 group-hover:text-mint">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between gap-4 border-t border-line/40 pt-5">
                <p className="text-xs leading-relaxed text-emerald-100/50">
                  Prefer a quick scan?
                  <span className="mt-1 block font-head text-sm font-semibold text-emerald-100/80">
                    Scan the QR to open my portfolio — anywhere, any device.
                  </span>
                </p>
                <QRCodeBox url={site.portfolioUrl} size={104} />
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="hud-card flex h-full flex-col gap-4 p-7 md:p-8" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="label-field">Name</label>
                  <input id="contact-name" className="input-field" value={form.name} onChange={update("name")}
                    placeholder="Your name" required maxLength={120} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="label-field">Email</label>
                  <input id="contact-email" type="email" className="input-field" value={form.email} onChange={update("email")}
                    placeholder="you@example.com" required maxLength={200} autoComplete="email" />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="label-field">Subject</label>
                <input id="contact-subject" className="input-field" value={form.subject} onChange={update("subject")}
                  placeholder="What is this about?" maxLength={200} />
              </div>
              <div>
                <label htmlFor="contact-message" className="label-field">Message</label>
                <textarea id="contact-message" rows={5} className="input-field resize-none" value={form.message}
                  onChange={update("message")} placeholder="Tell me about your idea..." required maxLength={4000} />
              </div>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg border border-neon/50 bg-neon/10 px-4 py-3 text-sm text-neon"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                  Your email app should now be open with the message ready — just hit send.
                </motion.p>
              )}

              <button type="submit" className="btn-neon mt-auto">
                <Send className="h-4 w-4" aria-hidden />
                Send Message
              </button>
              <p className="text-center text-[11px] leading-relaxed text-emerald-100/40">
                Opens your email app with the message pre-filled. Prefer to write directly?{" "}
                <a href={`mailto:${site.email}`} className="text-mint/70 underline-offset-2 hover:text-neon hover:underline">
                  {site.email}
                </a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
