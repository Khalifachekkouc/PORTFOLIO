"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { education, experience, languages, qa } from "@/data/profile";

const fade = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const },
};

export default function About() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="about" className="px-5 py-24 md:px-10">
      <div className="grid gap-16 md:grid-cols-12">
        <motion.div {...fade} className="md:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dust">Timetable</p>
          <h2 className="mt-3 font-serif text-6xl leading-[0.9] md:text-7xl">
            Where I&apos;ve <em className="text-line">been</em>
          </h2>

          <ol className="relative mt-10 border-l-2 border-ink pl-8">
            {experience.map((e) => (
              <li key={e.company} className="relative pb-10">
                <span className="absolute -left-[43px] top-1 h-5 w-5 rounded-full border-[5px] border-ink bg-line" />
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-dust">{e.period} · {e.place}</div>
                <h3 className="mt-1 text-2xl font-semibold">{e.company}</h3>
                <div className="font-serif text-xl italic">{e.role}</div>
                <p className="mt-3 max-w-md leading-relaxed">{e.text}</p>
              </li>
            ))}
            {education.map((e) => (
              <li key={e.school} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-ink bg-paper" />
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-dust">{e.period}</div>
                <h3 className="mt-1 text-lg font-semibold">{e.degree}</h3>
                <div className="text-sm">{e.school}</div>
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div {...fade} className="md:col-span-6 md:col-start-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dust">Quick questions</p>
          <div className="mt-6 border-t-2 border-ink">
            {qa.map((item, i) => (
              <div key={item.q} className="border-b-2 border-ink">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-xl md:text-2xl"
                  aria-expanded={open === i}
                >
                  <span>{item.q}</span>
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="font-mono text-2xl">+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden font-serif text-2xl italic leading-snug text-ink/80 md:text-3xl"
                    >
                      <span className="block pb-6">{item.a}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4">
            {languages.map((l, i) => (
              <motion.div
                key={l.name}
                whileHover={{ rotate: 0, y: -4 }}
                style={{ rotate: [-3, 2, -1][i] }}
                className="relative bg-white p-4 shadow-[0_12px_30px_-16px_rgba(0,0,0,.35)]"
              >
                <span className="tape !w-12" />
                <div className="font-serif text-3xl">{l.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-dust">{l.level}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
