"use client";

import Link from "next/link";
import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t-2 border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="mx-auto max-w-[1220px] px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-[#171717] bg-[var(--accent-lime)] font-heading text-xs font-bold text-[#171717]">
                RM
              </span>
              <span className="font-heading text-lg font-bold text-[var(--text-primary)] uppercase">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="mt-2.5 font-mono text-[12px] text-[var(--text-secondary)]">
              Full Stack Developer | AI &amp; Agentic AI Developer
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="nb-underline mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={2} />
              <span>{PROFILE.email}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[var(--text-primary)]">
            <Link href="/#home" className="nb-underline">
              Home
            </Link>
            <Link href="/#work" className="nb-underline">
              Work
            </Link>
            <Link href="/projects" className="nb-underline">
              All Projects
            </Link>
            <Link href="/#about" className="nb-underline">
              About
            </Link>
            <Link href="/#experience" className="nb-underline">
              Experience
            </Link>
            <Link href="/#contact" className="nb-underline">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="nb-btn inline-flex h-10 w-10 items-center justify-center bg-[var(--surface)] text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="nb-btn inline-flex h-10 w-10 items-center justify-center bg-[var(--surface)] text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="nb-btn inline-flex h-10 w-10 items-center justify-center bg-[var(--surface)] text-[var(--text-primary)]"
            >
              <Instagram className="h-4 w-4" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="nb-btn inline-flex h-10 items-center gap-1.5 bg-[var(--accent-lime)] px-3 text-xs font-bold text-[#171717]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.4} />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t-2 border-[var(--border)] pt-5 font-mono text-[11px] text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
