import { PROFILE } from "@/data/profile";

export function IdentityStrip() {
  return (
    <section
      aria-label="Core technical stack"
      className="py-4"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="shrink-0 font-mono text-[10px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
            Core Stack
          </span>
          <div className="no-scrollbar flex flex-1 items-center gap-x-6 gap-y-2 overflow-x-auto sm:flex-wrap sm:justify-end sm:overflow-visible">
            {PROFILE.identityStrip.map((tech, idx) => (
              <span
                key={tech}
                className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)]"
              >
                {idx > 0 ? (
                  <span
                    className="h-1 w-1 rounded-full bg-[var(--accent)]/60"
                    aria-hidden="true"
                  />
                ) : null}
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
