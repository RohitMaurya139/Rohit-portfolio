"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal } from "@/components/animations/Reveal";
import { SectionBackground } from "@/components/background/GeometricDecorations";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section id="contact" className="relative overflow-x-clip py-20 sm:py-24">
      <SectionBackground variant="contact" />
      <div className="relative z-10 mx-auto max-w-[1220px] px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.12em] uppercase nb-shadow-sm">
              <span className="bg-[var(--accent-coral)] px-1.5 py-0.5 text-[10px] text-[#171717]">
                06
              </span>
              <span>Contact</span>
            </div>

            <h2 className="font-heading mt-5 text-[clamp(2rem,4vw,3.15rem)] leading-[1.02] font-bold tracking-[-0.035em] text-[var(--text-primary)] uppercase">
              Have something interesting to build?{" "}
              <span className="inline-block border-2 border-[#171717] bg-[var(--accent-lime)] px-2 text-[#171717]">
                Let&apos;s talk.
              </span>
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
              Open to full-stack engineering roles, AI/Agentic AI opportunities, freelance product builds, and technical collaborations.
            </p>

            <div className="mt-8 space-y-3 border-t-2 border-[var(--border)] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)] hover:underline"
                >
                  <Mail className="h-4 w-4 text-[var(--accent-coral)]" strokeWidth={2.2} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="nb-btn inline-flex items-center gap-1.5 bg-[var(--surface)] px-3 py-1.5 font-mono text-[10.5px] font-bold text-[var(--text-primary)] uppercase"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" strokeWidth={2.4} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" strokeWidth={2.2} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn flex items-center justify-between bg-[var(--surface)] px-4 py-3 text-sm font-bold text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[var(--accent-blue)]" strokeWidth={2.2} />
                  <span>linkedin.com/in/rohit139maurya</span>
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn flex items-center justify-between bg-[var(--surface)] px-4 py-3 text-sm font-bold text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4" strokeWidth={2.2} />
                  <span>github.com/{PROFILE.githubUsername}</span>
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn flex items-center justify-between bg-[var(--surface)] px-4 py-3 text-sm font-bold text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-[var(--accent-coral)]" strokeWidth={2.2} />
                  <span>instagram.com/rohiit.maurya</span>
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
