"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/profile";

// A bus ticket: punch it to reveal the contact details.
export default function Ticket() {
  const [holes, setHoles] = useState<{ x: number; y: number }[]>([]);
  const [copied, setCopied] = useState(false);
  const punched = holes.length > 0;

  const punch = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHoles((h) => [...h.slice(-5), { x: e.clientX - r.left, y: e.clientY - r.top }]);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <section id="ticket" className="flex flex-col items-center px-5 py-28 md:px-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dust">Final stop</p>
      <h2 className="mt-3 text-center font-serif text-6xl leading-[0.9] md:text-8xl">
        Let&apos;s build the <em className="text-line">next line</em>
      </h2>

      <motion.div
        onClick={punch}
        initial={{ rotate: -4, y: 40, opacity: 0 }}
        whileInView={{ rotate: -2, y: 0, opacity: 1 }}
        viewport={{ once: true }}
        whileHover={{ rotate: 0 }}
        className="relative mt-14 w-full max-w-2xl cursor-crosshair select-none overflow-hidden bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)]"
        role="button"
        aria-label="Punch the ticket to reveal contact details"
      >
        {/* perforated edges */}
        <div className="absolute inset-y-0 left-0 w-3 bg-[radial-gradient(circle_at_0_50%,#F2EEE4_6px,transparent_6.5px)] bg-[length:12px_18px]" />
        <div className="absolute inset-y-0 right-0 w-3 bg-[radial-gradient(circle_at_100%_50%,#F2EEE4_6px,transparent_6.5px)] bg-[length:12px_18px]" />

        <div className="grid grid-cols-[1fr_auto]">
          <div className="p-7 md:p-10">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-dust">
              <span>Single journey · valid 2027</span>
              <span>Nº 0001</span>
            </div>
            <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-center gap-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dust">From</div>
                <div className="font-serif text-3xl md:text-4xl">Your idea</div>
              </div>
              <div className="dash-line text-ink/40" />
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dust">To</div>
                <div className="font-serif text-3xl italic text-line md:text-4xl">Shipped</div>
              </div>
            </div>

            <div className="mt-8 min-h-[120px] border-t-2 border-dashed border-ink/30 pt-6">
              <AnimatePresence mode="wait">
                {!punched ? (
                  <motion.p key="hint" exit={{ opacity: 0 }} className="font-mono text-sm uppercase tracking-[0.16em]">
                    ✶ Click anywhere to punch your ticket
                  </motion.p>
                ) : (
                  <motion.div key="info" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3" onClick={(e) => e.stopPropagation()}>
                    <button onClick={copy} className="group flex items-center gap-3 text-left text-xl md:text-2xl">
                      <span className="underline decoration-line decoration-2 underline-offset-4">{profile.email}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dust group-hover:text-ink">
                        {copied ? "copied ✓" : "copy"}
                      </span>
                    </button>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.18em]">
                      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-line">LinkedIn ↗</a>
                      <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-line">GitHub ↗</a>
                      <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="hover:text-line">CV (PDF) ↗</a>
                      <a href={`mailto:${profile.email}`} className="hover:text-line">Email ↗</a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="flex w-16 items-center justify-center border-l-2 border-dashed border-ink/30 bg-line md:w-24">
            <span className="rotate-90 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.3em] text-paper">
              {profile.first} · L1 · L2
            </span>
          </div>
        </div>

        {holes.map((h, i) => (
          <motion.span
            key={i + "-" + h.x}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
            className="pointer-events-none absolute h-5 w-5 rounded-full bg-paper shadow-[inset_0_2px_3px_rgba(0,0,0,.35)]"
            style={{ left: h.x - 10, top: h.y - 10 }}
          />
        ))}
      </motion.div>
    </section>
  );
}
