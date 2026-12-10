"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { details, projects } from "@/data/profile";

// Full-screen deep-dive for one project. Opened with #mybus / #scandaba so it's linkable.
export default function ProjectDetail({ id, onClose, onOpen, onShot }: { id: string | null; onClose: () => void; onOpen: (id: string) => void; onShot: (s: { project: string; index: number }) => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!id) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [id, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {id && <Panel key={id} id={id} onClose={onClose} onOpen={onOpen} onShot={onShot} />}
    </AnimatePresence>,
    document.body
  );
}

function Panel({ id, onClose, onOpen, onShot }: { id: string; onClose: () => void; onOpen: (id: string) => void; onShot: (s: { project: string; index: number }) => void }) {
  const p = projects.find((x) => x.id === id)!;
  const d = details[id];
  const [app, setApp] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const next = projects[(projects.findIndex((x) => x.id === id) + 1) % projects.length];
  const a = d.apps[app];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} — project details`}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 140, damping: 22 }}
      className="fixed inset-0 z-[70] flex flex-col bg-paper"
    >
      {/* top bar */}
      <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3 md:px-10">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full font-mono text-xs font-bold text-paper" style={{ background: p.color }}>
            {p.line}
          </span>
          <span className="font-serif text-2xl">{p.title}</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-dust sm:inline">{p.period}</span>
        </div>
        <button onClick={onClose} className="rounded-full border-2 border-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-ink hover:text-paper">
          Close ✕
        </button>
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto">
        {/* intro */}
        <section className="grid gap-10 px-5 py-12 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="font-serif text-2xl italic" style={{ color: p.color }}>{p.kicker}</p>
            <h2 className="mt-2 font-serif text-[16vw] leading-[0.85] md:text-[8vw]">{p.title}</h2>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-dust">{d.context}</p>
          </div>
          <div className="space-y-6 md:col-span-5 md:pt-6">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dust">The problem</div>
              <p className="mt-1 text-lg leading-relaxed">{d.problem}</p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: p.color }}>The idea</div>
              <p className="mt-1 text-lg leading-relaxed">{d.idea}</p>
            </div>
          </div>
        </section>

        <div className="mx-5 grid grid-cols-2 border-y-2 border-ink md:mx-10 md:grid-cols-4">
          {d.numbers.map((n, i) => (
            <div key={n.k} className={`py-5 ${i % 2 ? "border-l-2 border-ink pl-4" : ""} ${i > 1 ? "border-t-2 md:border-t-0" : ""} ${i === 2 ? "md:border-l-2 md:pl-4" : ""} border-ink`}>
              <div className="font-serif text-4xl md:text-5xl">{n.v}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-dust">{n.k}</div>
            </div>
          ))}
        </div>

        {/* flow on a road */}
        <section className="px-5 py-14 md:px-10">
          <h3 className="font-serif text-4xl md:text-5xl">{d.flowTitle}</h3>
          <div className="relative mt-10">
            <div className="absolute left-0 right-0 top-[15px] hidden h-[10px] rounded-full bg-ink md:block">
              <div className="absolute inset-x-2 top-1/2 h-[2px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#F2EEE4_0_3px,transparent_3px_15px)]" />
            </div>
            <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
              {d.flow.map((f, i) => (
                <li key={f.t} className="flex gap-4 md:block">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[5px] border-ink bg-paper font-mono text-xs font-bold">
                    {i + 1}
                  </span>
                  <div className="md:mt-4">
                    <div className="text-lg font-semibold">{f.t}</div>
                    <p className="mt-1 text-sm leading-relaxed text-ink/80">{f.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* apps */}
        <section className="border-t-2 border-ink px-5 py-14 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-serif text-4xl md:text-5xl">What's inside each app</h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dust">{d.apps.length} parts · pick one</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {d.apps.map((x, i) => (
              <button
                key={x.name}
                role="tab"
                aria-selected={i === app}
                onClick={() => setApp(i)}
                className="flex items-center gap-2 rounded-full border-[3px] border-ink px-4 py-2 text-sm transition-colors"
                style={i === app ? { background: "#151413", color: "#F2EEE4" } : undefined}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                {x.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-8 md:grid-cols-12"
            >
              <div className="relative bg-white p-6 shadow-[0_18px_40px_-20px_rgba(0,0,0,.35)] md:col-span-4" style={{ rotate: "-1deg" }}>
                <span className="tape" />
                <div className="font-serif text-3xl">{a.name}</div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dust">For</dt>
                    <dd>{a.who}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dust">Runs on</dt>
                    <dd>{a.platform}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dust">Built with</dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {a.stack.map((s) => (
                        <span key={s} className="rounded-full border-2 border-ink px-2 py-0.5 text-xs">{s}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
              <ul className="grid content-start gap-x-8 gap-y-3 md:col-span-8 md:grid-cols-2">
                {a.features.map((f) => (
                  <li key={f} className="flex gap-3 border-b border-ink/15 pb-3 leading-snug">
                    <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ background: p.color }} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* screens strip for the first (main) app */}
          {app === 0 && (
            <div className="mt-12 flex gap-6 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory]">
              {p.screens.map((s, si) => (
                <figure key={s.src} onClick={() => onShot({ project: p.id, index: si })} className="w-[170px] shrink-0 cursor-zoom-in [scroll-snap-align:start] md:w-[200px]">
                  <div className="overflow-hidden rounded-[22px] border-[5px] border-ink bg-ink" style={{ aspectRatio: "591 / 1280" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt={s.title} loading="lazy" className="h-full w-full object-cover object-top" />
                  </div>
                  <figcaption className="mt-2 text-sm">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: p.color }}>{s.step}</span> · {s.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* security & quality */}
        <section className="grid gap-12 border-t-2 border-ink px-5 py-14 md:grid-cols-2 md:px-10">
          {[
            { t: "Security", items: d.security },
            { t: "Quality & tests", items: d.quality },
          ].map((b) => (
            <div key={b.t}>
              <h3 className="font-serif text-4xl">{b.t}</h3>
              <ul className="mt-6 space-y-3">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3 leading-snug">
                    <span className="mt-1 font-mono text-xs" style={{ color: p.color }}>✓</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="border-t-2 border-ink px-5 py-10 md:px-10">
          <button
            onClick={() => {
              setApp(0);
              scroller.current?.scrollTo({ top: 0 });
              onOpen(next.id);
            }}
            className="group flex w-full items-center justify-between gap-6 text-left"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-dust">Next line</span>
              <span className="font-serif text-5xl md:text-7xl">{next.title}</span>
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full text-xl text-paper transition-transform group-hover:translate-x-2" style={{ background: next.color }}>
              →
            </span>
          </button>
        </section>
      </div>
    </motion.div>
  );
}
