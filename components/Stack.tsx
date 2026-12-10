"use client";
import { motion } from "framer-motion";
import { stack } from "@/data/profile";

// Skills drawn with the same winding road as the hero: each group is a line, each tool a stop.
const H = 120; // row height (px) on desktop
const AMP = 26; // wave amplitude
const X0 = 6, X1 = 93; // first/last stop, in % of width

const yAt = (t: number, phase: number) => H / 2 + AMP * Math.sin(t * Math.PI * 2 * 1.25 + phase);

function wave(phase: number) {
  // sampled in a 0..1000 × 0..H box, stretched to the row width
  let d = "";
  for (let k = 0; k <= 200; k++) {
    const t = k / 200;
    const x = 10 * (X0 + (X1 - X0) * t);
    d += `${k ? "L" : "M"}${x.toFixed(1)} ${yAt(t, phase).toFixed(1)} `;
  }
  return d;
}

export default function Stack() {
  return (
    <section id="stack" className="border-t-2 border-ink px-5 py-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dust">Network map</p>
          <h2 className="mt-3 font-serif text-6xl leading-[0.9] md:text-8xl">
            The <em className="text-line">lines</em> I ride
          </h2>
        </div>
        <p className="max-w-sm text-ink/70">Six lines, one network. Hover a stop.</p>
      </div>

      <div className="mt-14 space-y-6 md:space-y-2">
        {stack.map((g, gi) => {
          const phase = gi * 1.3;
          const d = wave(phase);
          const n = g.items.length;
          return (
            <motion.div
              key={g.group}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="grid gap-4 md:grid-cols-[200px_minmax(0,1fr)] md:items-center"
            >
              <div className="flex items-center gap-3">
                <span
                  className="grid h-9 w-9 place-items-center rounded-full border-[3px] border-ink font-mono text-xs font-bold text-paper"
                  style={{ background: g.color }}
                >
                  {gi + 1}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em]">{g.group}</span>
              </div>

              {/* desktop: winding road with stops on it */}
              <div className="relative hidden md:block" style={{ height: H }}>
                <motion.div
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, delay: 0.15, ease: "easeInOut" }}
                >
                  <svg viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden>
                    <path d={d} fill="none" stroke="#151413" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    <path d={d} fill="none" stroke="#F2EEE4" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </motion.div>
                {g.items.map((it, i) => {
                  const t = n === 1 ? 0 : i / (n - 1);
                  const left = X0 + (X1 - X0) * t;
                  const top = yAt(t, phase);
                  return (
                    <span key={it} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top }}>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.12 }}
                        whileHover={{ scale: 1.1, y: -4 }}
                        className="flex cursor-default items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-ink bg-paper px-3 py-1 text-sm"
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />
                        {it}
                      </motion.span>
                    </span>
                  );
                })}
              </div>

              {/* mobile: simple stops */}
              <div className="flex flex-wrap gap-2 md:hidden">
                {g.items.map((it) => (
                  <span key={it} className="flex items-center gap-2 rounded-full border-[3px] border-ink bg-paper px-3 py-1 text-sm">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
