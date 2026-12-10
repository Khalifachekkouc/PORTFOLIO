"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import ProjectDetail from "./ProjectDetail";
import Lightbox, { type ShotRef } from "./Lightbox";
import { projects, type Project } from "@/data/profile";

const tilt = [-2.5, 1.8, -1.2, 2.4];

function Cover({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <div className="flex h-full w-[88vw] shrink-0 flex-col justify-between md:w-[44vw] md:pr-6">
      <div>
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="grid h-9 w-9 place-items-center rounded-full font-bold text-paper" style={{ background: p.color }}>
            {p.line}
          </span>
          <span className="text-dust">{p.period}</span>
        </div>
        <h3 className="mt-3 font-serif text-[18vw] leading-[0.85] md:text-[min(6.4vw,12vh)]">{p.title}</h3>
        <p className="mt-1 font-serif text-xl italic leading-tight md:text-[min(1.6vw,3.2vh)]" style={{ color: p.color }}>{p.kicker}</p>
        <p className="mt-3 max-w-lg text-sm leading-relaxed md:text-[min(1.1vw,2.2vh)]">{p.summary}</p>
        <button
          onClick={onOpen}
          className="group mt-4 inline-flex items-center gap-3 rounded-full border-[3px] border-ink px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-paper"
          onMouseEnter={(e) => (e.currentTarget.style.background = p.color)}
          onMouseLeave={(e) => (e.currentTarget.style.background = "")}
        >
          Open the line — every app in detail
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>

        <ul className="mt-5 border-t border-ink/20 [@media(max-height:820px)]:hidden">
          {p.modules.map((m) => (
            <li key={m.name} className="grid grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] gap-3 border-b border-ink/20 py-2.5">
              <div>
                <div className="text-sm font-semibold">{m.name}</div>
                <div className="font-mono text-[9.5px] uppercase leading-snug tracking-[0.12em] text-dust">{m.stack}</div>
              </div>
              <p className="text-sm leading-snug text-ink/80">{m.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 grid grid-cols-3 border-y-2 border-ink">
        {p.facts.map((f, i) => (
          <div key={f.k} className={`py-3 ${i ? "border-l-2 border-ink pl-4" : ""}`}>
            <div className="font-serif text-3xl md:text-[min(2.6vw,5vh)]">{f.v}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-dust">{f.k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Screen({ s, i, color, onOpen }: { s: Project["screens"][number]; i: number; color: string; onOpen: () => void }) {
  return (
    <motion.article
      whileHover={{ rotate: 0, y: -10 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
      style={{ rotate: tilt[i % tilt.length] }}
      onClick={onOpen}
      className="group relative w-[78vw] shrink-0 cursor-zoom-in self-center bg-white p-3 pb-4 shadow-[0_22px_45px_-20px_rgba(0,0,0,.4)] md:w-[max(220px,calc(clamp(180px,calc(100vh-300px),460px)*0.462+24px))]"
    >
      <span className="tape" />
      {/* phone frame */}
      <div className="mx-auto overflow-hidden rounded-[26px] border-[6px] border-ink bg-ink md:h-[clamp(180px,calc(100vh-300px),460px)]" style={{ aspectRatio: "591 / 1280" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.src} alt={s.title} loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
      <span className="absolute right-5 top-5 rounded-full bg-ink/80 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-paper opacity-0 transition-opacity group-hover:opacity-100">
        Zoom ⤢
      </span>
      <div className="mt-3 px-1">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold text-paper" style={{ background: color }}>
            {i + 1}
          </span>
          <span style={{ color }}>{s.step}</span>
        </div>
        <h4 className="mt-1 font-serif text-xl leading-tight">{s.title}</h4>
        <ul className="mt-1 space-y-0.5 text-[12px] leading-snug text-ink/80">
          {s.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => setDesktop(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const calc = () => setDist(desktop ? Math.max(0, el.scrollWidth - window.innerWidth) : 0);
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    window.addEventListener("resize", calc);
    return () => { ro.disconnect(); window.removeEventListener("resize", calc); };
  }, [desktop]);

  // deep-dive overlay, linkable via #mybus / #scandaba
  const [detail, setDetail] = useState<string | null>(null);
  const [shot, setShot] = useState<ShotRef>(null);
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      setDetail(projects.some((p) => p.id === h) ? h : null);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const open = useCallback((id: string) => {
    history.replaceState(null, "", `#${id}`);
    setDetail(id);
  }, []);
  const close = useCallback(() => {
    history.replaceState(null, "", window.location.pathname);
    setDetail(null);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const items = projects.flatMap((p) => [
    <Cover key={p.id + "c"} p={p} onOpen={() => open(p.id)} />,
    ...p.screens.map((sc, i) => <Screen key={p.id + i} s={sc} i={i} color={p.color} onOpen={() => setShot({ project: p.id, index: i })} />),
    <div key={p.id + "gap"} className="hidden w-[10vw] shrink-0 md:block" aria-hidden />,
  ]);

  return (
    <section id="work" ref={section} className="relative" style={{ height: desktop ? `calc(100vh + ${dist}px)` : "auto" }}>
      <div className={desktop ? "sticky top-0 flex h-screen flex-col overflow-hidden" : ""}>
        <div className="flex items-center justify-between px-5 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] md:px-10">
          <span>Selected work — 02 lines</span>
          <span className="hidden md:inline text-dust">scroll ↓ to ride →</span>
        </div>
        {desktop && (
          <div className="mx-10 mt-3 h-[3px] bg-ink/10">
            <motion.div className="h-full bg-line" style={{ width: bar }} />
          </div>
        )}
        <motion.div
          ref={track}
          style={desktop ? { x } : undefined}
          className={desktop ? "flex min-h-0 flex-1 items-center gap-10 px-10 py-5" : "flex flex-col gap-14 px-5 py-10"}
        >
          {items}
        </motion.div>
      </div>
      <ProjectDetail id={detail} onClose={close} onOpen={open} onShot={setShot} />
      <Lightbox shot={shot} onChange={setShot} />
    </section>
  );
}
