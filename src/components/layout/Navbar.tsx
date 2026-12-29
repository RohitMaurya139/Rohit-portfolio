"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { PaletteSwitcher } from "./PaletteSwitcher";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId(pathname.startsWith("/projects") ? "work" : "");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6">
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between border-2 border-[var(--border)] bg-[var(--surface)] px-4 sm:px-6 nb-shadow">
        {/* Left side: Color palette switcher + Initials monogram */}
        <div className="flex items-center gap-2.5">
          <PaletteSwitcher />
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#171717] bg-[var(--accent-lime)] font-heading text-xs font-bold tracking-[-0.04em] text-[#171717]">
              RM
            </span>
            <span className="hidden font-heading text-sm font-bold tracking-[0.06em] text-[var(--text-primary)] uppercase sm:inline">
              Rohit Maurya
            </span>
          </Link>
        </div>

        {/* Desktop links with shared layoutId animated underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="relative py-1 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-coral)]"
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nb-nav-underline"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] bg-[var(--accent-coral)]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Utilities */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeDownloadName}
            className="nb-btn hidden items-center gap-1.5 bg-[var(--accent-lime)] px-4 py-2 text-[13px] font-bold text-[#171717] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="nb-btn inline-flex h-9 w-9 items-center justify-center bg-[var(--surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={2.2} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={2.2} />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile panel */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav"
            initial={reduced ? undefined : { opacity: 0, y: -8 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2.5 max-w-[1220px] border-2 border-[var(--border)] bg-[var(--surface)] p-5 nb-shadow md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b-2 border-[var(--border-subtle)] px-2 py-3 font-heading text-xl font-bold text-[var(--text-primary)] uppercase last:border-b-0 hover:bg-[var(--accent-lime)] hover:text-[#171717]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                onClick={() => setMobileOpen(false)}
                className="nb-btn mt-4 inline-flex items-center justify-center gap-2 bg-[var(--accent-lime)] px-4 py-3 text-sm font-bold text-[#171717]"
              >
                <Download className="h-4 w-4" strokeWidth={2.2} />
                <span>Download Resume</span>
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
