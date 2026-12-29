/**
 * Subtle printed-paper grain texture layered globally at very low opacity.
 * Uses a tiny inline SVG noise tile so zero external image requests are made.
 */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="bg-grain-overlay pointer-events-none fixed inset-0 z-[60] opacity-[0.032] dark:opacity-[0.04]"
    />
  );
}
