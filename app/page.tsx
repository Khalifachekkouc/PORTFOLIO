import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Ticket from "@/components/Ticket";
import InkCursor from "@/components/InkCursor";
import { profile } from "@/data/profile";

export default function Page() {
  return (
    <main>
      <InkCursor />
      <Hero />
      <Projects />
      <About />
      <Stack />
      <Ticket />
      <footer className="flex flex-col items-start justify-between gap-3 border-t-2 border-ink px-5 py-6 font-mono text-[11px] uppercase tracking-[0.18em] md:flex-row md:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="text-dust">Built with Next.js & Framer Motion · {profile.location}</span>
      </footer>
    </main>
  );
}
