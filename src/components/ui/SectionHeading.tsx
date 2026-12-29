import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  accent?: "lime" | "coral" | "blue";
  className?: string;
  align?: "left" | "split";
  action?: React.ReactNode;
}

const accentStyles = {
  lime: "bg-[var(--accent-lime)] text-[#171717]",
  coral: "bg-[var(--accent-coral)] text-[#171717]",
  blue: "bg-[var(--accent-blue)] text-white",
} as const;

export function SectionHeading({
  index,
  label,
  title,
  description,
  accent = "lime",
  className,
  align = "left",
  action,
}: SectionHeadingProps) {
  const heading = (
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase nb-shadow-sm">
        <span className={cn("px-1.5 py-0.5 text-[10px]", accentStyles[accent])}>
          {index}
        </span>
        <span className="text-[var(--text-primary)]">{label}</span>
      </div>
      <h2 className="font-heading mt-5 text-balance text-[clamp(2rem,4vw,3.1rem)] leading-[1.03] font-bold tracking-[-0.035em] text-[var(--text-primary)] uppercase">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 max-w-xl text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );

  if (align === "split") {
    return (
      <div
        className={cn(
          "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
          className
        )}
      >
        {heading}
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    );
  }

  return <div className={className}>{heading}</div>;
}
