import { cn } from "@/lib/utils";

type Variant =
  | "hero"
  | "projects"
  | "about"
  | "tech"
  | "experience"
  | "ai"
  | "contact";

function CrossMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none relative inline-block h-4 w-4", className)}
    >
      <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-[var(--border)] opacity-45" />
      <span className="absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-[var(--border)] opacity-45" />
    </span>
  );
}

/**
 * Restrained, section-specific Neo-Brutalist geometric background layers.
 * Always positioned strictly behind content with pointer-events: none.
 */
export function SectionBackground({ variant }: { variant: Variant }) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Consistent dot-grid foundation */}
        <div className="bg-dot-grid absolute inset-0" />

        {/* Subtle technical corner lines */}
        <div className="absolute top-0 right-12 hidden h-full w-px bg-[var(--border)] opacity-[0.08] lg:block" />
        <div className="absolute bottom-14 left-0 hidden h-px w-full bg-[var(--border)] opacity-[0.08] md:block" />

        {/* Oversized outlined circle on far right edge */}
        <div className="nb-spin-slow absolute -top-20 -right-24 hidden h-72 w-72 rounded-full border-2 border-dashed border-[var(--border)] opacity-25 lg:block" />

        {/* Oversized faint bottom-left geometric arc */}
        <div className="absolute -bottom-24 -left-24 hidden h-64 w-64 rounded-full border-2 border-[var(--border)] opacity-[0.14] md:block" />

        {/* Small electric lime solid circle (outer edge) */}
        <div className="nb-float-slow absolute top-12 left-8 hidden h-5 w-5 rounded-full border-2 border-[#171717] bg-[var(--accent-lime)] lg:block" />

        {/* Coral outlined square (bottom outer right) */}
        <div
          className="nb-float-slow absolute right-8 bottom-10 hidden h-7 w-7 rotate-12 border-2 border-[var(--accent-coral)] md:block"
          style={{ animationDelay: "-3s" }}
        />

        {/* Small cobalt rectangle near top-left edge */}
        <div className="absolute bottom-20 left-1/3 hidden h-2.5 w-8 border border-[#171717] bg-[var(--accent-blue)] opacity-80 lg:block" />

        {/* Technical registration cross marks */}
        <CrossMark className="absolute top-10 right-[42%] hidden lg:inline-block" />
        <CrossMark className="absolute bottom-12 left-10 hidden sm:inline-block" />
      </div>
    );
  }

  if (variant === "projects") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="bg-dot-grid absolute inset-0 opacity-75" />
        <div className="absolute top-28 right-0 hidden h-px w-40 bg-[var(--border)] opacity-20 md:block" />
        <div className="absolute bottom-20 left-0 hidden h-px w-32 bg-[var(--border)] opacity-20 md:block" />
        {/* Subtle lime geometric accent behind upper edge */}
        <div className="absolute top-16 left-6 hidden h-20 w-20 border-2 border-[var(--border)] bg-[var(--accent-lime)]/25 lg:block" />
        <CrossMark className="absolute top-12 right-10 hidden sm:inline-block" />
        <CrossMark className="absolute bottom-12 left-8 hidden sm:inline-block" />
      </div>
    );
  }

  if (variant === "about") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Subtle halftone texture block in top-right corner */}
        <div className="bg-halftone absolute top-0 right-0 h-44 w-56 opacity-80 md:h-56 md:w-72" />
        {/* Large outlined circle anchored bottom-left */}
        <div className="absolute -bottom-24 -left-16 hidden h-64 w-64 rounded-full border-2 border-[var(--border)] opacity-[0.16] md:block" />
        {/* Restrained coral square accent */}
        <div
          className="nb-float-slow absolute right-10 bottom-12 hidden h-5 w-5 border-2 border-[#171717] bg-[var(--accent-coral)] lg:block"
          style={{ animationDelay: "-2s" }}
        />
        <CrossMark className="absolute top-10 left-10 hidden sm:inline-block" />
      </div>
    );
  }

  if (variant === "tech") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Technical blueprint grid */}
        <div className="bg-blueprint-grid absolute inset-0" />
        {/* Thin outer technical registration marks */}
        <CrossMark className="absolute top-8 left-8 hidden sm:inline-block" />
        <CrossMark className="absolute top-8 right-8 hidden sm:inline-block" />
        <CrossMark className="absolute bottom-8 left-8 hidden sm:inline-block" />
        <CrossMark className="absolute right-8 bottom-8 hidden sm:inline-block" />
        {/* Minimal lime accent strip */}
        <div className="absolute top-24 right-0 hidden h-3 w-14 border-y-2 border-l-2 border-[#171717] bg-[var(--accent-lime)] lg:block" />
      </div>
    );
  }

  if (variant === "experience") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="bg-dot-grid absolute inset-0 opacity-65" />
        <div className="absolute top-0 right-[18%] hidden h-full w-px bg-[var(--border)] opacity-[0.07] lg:block" />
        <div className="absolute top-16 right-8 hidden h-6 w-6 rounded-full border-2 border-[#171717] bg-[var(--accent-lime)] lg:block" />
        <CrossMark className="absolute right-10 bottom-12 hidden sm:inline-block" />
      </div>
    );
  }

  if (variant === "ai") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="bg-dot-grid absolute inset-0 opacity-75" />
        <div className="bg-halftone absolute bottom-0 left-0 h-32 w-48 opacity-60 md:h-40 md:w-64" />
        <div className="absolute top-14 right-10 hidden h-4 w-10 border-2 border-[#171717] bg-[var(--accent-blue)] opacity-85 lg:block" />
        <CrossMark className="absolute top-10 left-8 hidden sm:inline-block" />
      </div>
    );
  }

  // contact
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="bg-dot-grid absolute inset-0" />
      {/* Large distinctive electric lime geometric circle edge-anchored */}
      <div className="nb-float-slow absolute -bottom-28 -left-24 h-72 w-72 rounded-full border-2 border-[#171717] bg-[var(--accent-lime)]/80 dark:bg-[var(--accent-lime)]/20 md:h-80 md:w-80" />
      {/* Outlined rotating square top-right */}
      <div className="nb-spin-slow absolute top-14 right-12 hidden h-16 w-16 border-2 border-[var(--border)] opacity-30 lg:block" />
      {/* Small coral solid accent dot */}
      <div className="absolute top-24 left-12 hidden h-4 w-4 rounded-full border-2 border-[#171717] bg-[var(--accent-coral)] md:block" />
      <CrossMark className="absolute right-10 bottom-12 hidden sm:inline-block" />
    </div>
  );
}
