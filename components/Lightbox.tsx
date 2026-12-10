"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { projects } from "@/data/profile";

export type ShotRef = { project: string; index: number } | null;

// Click a screenshot → see it large. Arrows / swipe-free buttons to move through the app's screens.
export default function Lightbox({ shot, onChange }: { shot: ShotRef; onChange: (s: ShotRef) => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const p = shot ? projects.find((x) => x.id === shot.project) : undefined;
  const n = p?.screens.length ?? 0;
  const go = (d: number) => shot && onChange({ ...shot, index: (shot.index + d + n) % n });

  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopImmediatePropagation(); onChange(null); }
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shot]);

  if (!mounted) return null;
  const s = p && shot ? p.screens[shot.index] : undefined;

  return createPortal(
    <AnimatePresence>
      {p && s && shot && (
        <motion.div
          key="lb"
          role="dialog"
          aria-modal="true"
          aria-label={`${p.title} — ${s.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/85 px-4 pb-4 pt-16 backdrop-blur-sm md:p-4"
        >
          <div className="flex h-full w-full max-w-5xl items-center justify-center gap-4 md:gap-10" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Previous screen" onClick={() => go(-1)} className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-paper text-xl text-paper hover:bg-paper hover:text-ink md:grid">
              ←
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={s.src}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="flex h-full max-h-[92vh] flex-col items-center gap-5 md:flex-row md:items-center md:gap-10"
              >
                <div
                  className="h-[62vh] overflow-hidden rounded-[34px] border-[8px] border-paper bg-ink shadow-2xl md:h-[88vh]"
                  style={{ aspectRatio: "591 / 1280" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.title} className="h-full w-full object-cover object-top" />
                </div>
                <div className="max-w-xs text-center text-paper md:text-left">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: p.color }}>
                    {p.title} · {shot.index + 1}/{n} · {s.step}
                  </div>
                  <div className="mt-2 font-serif text-3xl md:text-4xl">{s.title}</div>
                  <ul className="mt-3 hidden space-y-1.5 text-sm text-paper/80 md:block">
                    {s.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <div className="mt-4 flex justify-center gap-3 md:hidden">
                    <button onClick={() => go(-1)} className="h-11 w-11 rounded-full border-2 border-paper" aria-label="Previous screen">←</button>
                    <button onClick={() => go(1)} className="h-11 w-11 rounded-full border-2 border-paper" aria-label="Next screen">→</button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button aria-label="Next screen" onClick={() => go(1)} className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-paper text-xl text-paper hover:bg-paper hover:text-ink md:grid">
              →
            </button>
          </div>

          <button
            onClick={() => onChange(null)}
            className="absolute right-4 top-4 rounded-full border-2 border-paper px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper hover:bg-paper hover:text-ink"
          >
            Close ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
