import type { ArchitectureLayer } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  note?: string;
}

const groupStyles: Record<string, string> = {
  client: "border-[var(--border)] bg-[var(--bg)]",
  gateway: "border-[var(--accent)]/50 bg-[var(--accent-soft)]",
  service: "border-[var(--border)] bg-[var(--bg-secondary)]",
  ai: "border-[var(--mint-ink)]/50 bg-[var(--mint-soft)]",
  data: "border-[var(--border)] bg-[var(--surface)]",
  infra: "border-dashed border-[var(--border)] bg-[var(--bg)]",
};

export function ArchitectureDiagram({ layers, note }: ArchitectureDiagramProps) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-5 sm:p-7">
      <div className="flex flex-col gap-3">
        {layers.map((layer, layerIdx) => (
          <div key={layer.title} className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase">
                {String(layerIdx + 1).padStart(2, "0")} · {layer.title}
              </span>
              <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
            </div>

            <div
              className={cn(
                "grid gap-2.5",
                layer.nodes.length === 1
                  ? "grid-cols-1"
                  : layer.nodes.length === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : layer.nodes.length === 3
                      ? "grid-cols-1 sm:grid-cols-3"
                      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              )}
            >
              {layer.nodes.map((node) => (
                <div
                  key={node.label}
                  className={cn(
                    "rounded-md border px-3.5 py-3 transition-colors",
                    groupStyles[node.group] || groupStyles.service
                  )}
                >
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {node.label}
                  </p>
                  {node.sublabel ? (
                    <p className="mt-1 font-mono text-[10px] leading-snug text-[var(--text-secondary)]">
                      {node.sublabel}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            {layerIdx < layers.length - 1 ? (
              <div className="flex justify-center py-0.5" aria-hidden="true">
                <span className="font-mono text-xs text-[var(--text-muted)]">↓</span>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      {note ? (
        <p className="mt-5 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
          {note}
        </p>
      ) : null}
    </div>
  );
}
