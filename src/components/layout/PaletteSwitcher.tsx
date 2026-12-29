"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Palette } from "lucide-react";

interface PaletteOption {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  tertiary: string;
}

const PALETTES: PaletteOption[] = [
  { id: "lime", label: "Lime Press", primary: "#D9FF43", secondary: "#FF6B4A", tertiary: "#4169E1" },
  { id: "sky", label: "Cyber Sky", primary: "#38BDF8", secondary: "#F472B6", tertiary: "#6366F1" },
  { id: "amber", label: "Amber Lab", primary: "#FBBF24", secondary: "#10B981", tertiary: "#1D4ED8" },
  { id: "coral", label: "Coral Pop", primary: "#FF6B4A", secondary: "#2DD4BF", tertiary: "#7C3AED" },
  { id: "mint", label: "Mint Studio", primary: "#34D399", secondary: "#F59E0B", tertiary: "#2563EB" },
];

const STORAGE_KEY = "rohit-palette-v1";

export function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const [paletteId, setPaletteId] = useState("lime");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && PALETTES.some((p) => p.id === saved)) {
        setPaletteId(saved);
        if (saved === "lime") {
          document.documentElement.removeAttribute("data-palette");
        } else {
          document.documentElement.setAttribute("data-palette", saved);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function applyPalette(id: string) {
    setPaletteId(id);
    if (id === "lime") {
      document.documentElement.removeAttribute("data-palette");
    } else {
      document.documentElement.setAttribute("data-palette", id);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore
    }
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Choose color palette"
        title="Color palette"
        className="nb-btn inline-flex h-9 items-center gap-1.5 bg-[var(--accent-lime)] px-2.5 text-[#171717]"
      >
        <Palette className="h-3.5 w-3.5" strokeWidth={2.2} />
        <span className="hidden font-mono text-[10.5px] font-bold uppercase xl:inline">
          Palette
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            aria-label="Color palette options"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-12 left-0 z-[80] w-52 border-2 border-[var(--border)] bg-[var(--surface)] p-2 nb-shadow"
          >
            <p className="px-2 pt-1 pb-2 font-mono text-[10px] font-bold tracking-[0.12em] text-[var(--text-muted)] uppercase">
              Color Palette
            </p>
            <div className="space-y-1">
              {PALETTES.map((p) => {
                const active = p.id === paletteId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="menuitem"
                    onClick={() => applyPalette(p.id)}
                    className="flex w-full items-center justify-between gap-2 border-2 border-transparent px-2 py-2 text-left text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="inline-flex -space-x-1" aria-hidden="true">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#171717]"
                          style={{ backgroundColor: p.primary }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#171717]"
                          style={{ backgroundColor: p.secondary }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#171717]"
                          style={{ backgroundColor: p.tertiary }}
                        />
                      </span>
                      <span>{p.label}</span>
                    </span>
                    {active ? <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} /> : null}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
