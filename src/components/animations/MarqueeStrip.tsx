const PHRASE =
  "FULL STACK ENGINEERING  ✳  AI AGENTS  ✳  DIGITAL EXPERIENCES  ✳  BUILD CREATE INNOVATE  ✳";

export function MarqueeStrip() {
  return (
    <div
      aria-label="Capabilities ticker"
      className="relative z-10 overflow-hidden border-b-2 border-[var(--border)] bg-[var(--accent-lime)] py-3 text-[#171717] select-none"
    >
      <div className="nb-marquee-track flex w-max items-center">
        {[0, 1, 2, 3].map((copy) => (
          <span
            key={copy}
            aria-hidden={copy > 0}
            className="font-heading shrink-0 pr-8 text-[13px] font-bold tracking-[0.12em] uppercase sm:text-[14px]"
          >
            {PHRASE}
          </span>
        ))}
      </div>
    </div>
  );
}
