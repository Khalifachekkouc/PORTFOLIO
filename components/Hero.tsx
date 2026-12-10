"use client";
import { motion } from "framer-motion";
import { journey, profile } from "@/data/profile";

// The route is the timeline: every stop is a real step, the bus is "now".
// Vertical tangents at every stop keep the road away from the labels,
// which always sit on the outer side (left stops → left, right stops → right).
const ROUTE =
  "M 220 40 C 220 110 360 100 360 170 C 360 240 220 230 220 300 C 220 370 360 360 360 430 C 360 500 290 490 290 560";
const PTS = [
  { x: 220, y: 40 },
  { x: 360, y: 170 },
  { x: 220, y: 300 },
  { x: 360, y: 430 },
  { x: 290, y: 560 },
];

function Route() {
  return (
    <svg viewBox="0 0 580 610" className="h-full w-full" overflow="visible" aria-label="Journey: Baccalaureate, EPIM, Genytri, MyBus, next stop">
      <motion.path
        d={ROUTE}
        fill="none"
        stroke="#151413"
        strokeWidth="12"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
      />
      <path d={ROUTE} fill="none" stroke="#F2EEE4" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" />

      {journey.map((j, i) => {
        const p = PTS[i];
        const right = p.x > 280; // label on the outer side of the stop
        const tx = right ? p.x + 30 : p.x - 30;
        const anchor = right ? "start" : "end";
        return (
          <motion.g
            key={j.title}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + i * 0.3 }}
            style={{ transformOrigin: `${p.x}px ${p.y}px` }}
          >
            <circle
              cx={p.x}
              cy={p.y}
              r="15"
              fill={j.next ? "#FF5A1F" : "#F2EEE4"}
              stroke="#151413"
              strokeWidth="5"
              strokeDasharray={j.next ? "5 4" : undefined}
            />
            <text x={tx} y={p.y - 8} textAnchor={anchor} className="fill-dust font-mono text-[13px] uppercase tracking-[0.2em]">
              {j.year}
            </text>
            <text x={tx} y={p.y + 16} textAnchor={anchor} className={`font-serif text-[26px] ${j.next ? "fill-line italic" : "fill-ink"}`}>
              {j.title}
            </text>
            <text x={tx} y={p.y + 36} textAnchor={anchor} className="fill-ink/70 font-sans text-[13px]">
              {j.sub}
            </text>
          </motion.g>
        );
      })}

      {/* the bus: rides the line, parks between MyBus and the next stop */}
      <g
        className="bus"
        style={{ offsetPath: `path("${ROUTE}")`, offsetRotate: "0deg", animation: "ride 7s 2.2s cubic-bezier(.6,0,.3,1) both" } as React.CSSProperties}
      >
        <rect x="-24" y="-15" width="48" height="30" rx="8" fill="#FF5A1F" stroke="#151413" strokeWidth="3" />
        <text x="0" y="6" textAnchor="middle" className="fill-paper font-mono text-[14px] font-bold">KC</text>
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col px-5 pb-10 pt-6 md:px-10">
      <header className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
        <span>{profile.name}</span>
        <nav className="hidden gap-6 md:flex">
          <a href="#work" className="hover:text-line">Work</a>
          <a href="#about" className="hover:text-line">About</a>
          <a href="#stack" className="hover:text-line">Stack</a>
          <a href="#ticket" className="hover:text-line">Contact</a>
        </nav>
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
          </span>
          <span className="hidden sm:inline">{profile.status}</span>
        </span>
      </header>

      <div className="grid flex-1 items-center gap-10 py-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-6">
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-dust">
            {profile.role} · {profile.location}
          </p>
          <h1 className="font-serif text-[14vw] leading-[0.88] tracking-tight md:text-[6.6vw]">
            {profile.manifesto.map((l, i) => (
              <motion.span
                key={l}
                className={`block ${i === 1 ? "italic text-line" : ""} ${i === 2 ? "mt-3 text-[7vw] leading-tight md:text-[3vw]" : ""}`}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {l}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 max-w-xl text-lg leading-relaxed"
          >
            {profile.intro}
          </motion.p>
          <a href="#work" className="group mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
            Next stop: the work
            <span className="inline-block transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>

        <div className="mx-auto h-[520px] w-full max-w-[560px] md:h-[78vh] md:max-h-[680px]">
          <Route />
        </div>
      </div>
    </section>
  );
}
