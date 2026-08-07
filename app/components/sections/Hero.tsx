import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { SocialLinks } from "@/app/components/shared/SocialLinks";

export function Hero() {
  return (
    <section id="home" data-name="Home" className="grid-bg relative min-h-screen overflow-hidden">
      <div className="absolute left-[10%] top-36 size-72 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="section relative flex min-h-screen items-center pt-28">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" /> Available for internships
            </p>
            <h1 className="text-5xl font-semibold tracking-[-.065em] sm:text-7xl">
              Mijash
              <br />
              <span className="text-zinc-400 dark:text-zinc-500">Gaunkuri.</span>
            </h1>
            <p className="mt-6 text-xl font-medium tracking-tight sm:text-2xl">Backend &amp; AI Engineer</p>
            <p className="mt-5 max-w-2xl text-base leading-8 muted sm:text-lg">
              Building scalable backend systems and AI-powered applications with Python, FastAPI, PostgreSQL, and modern LLM technologies. I care about reliable architecture, grounded AI experiences, and tools that genuinely help people work better.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-zinc-950">
                View projects <ArrowDownRight size={16} />
              </a>
              <a href="#" className="rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800">
                Download resume
              </a>
              <a href="#contact" className="rounded-xl px-5 py-3 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
                Contact me
              </a>
            </div>
            <SocialLinks className="mt-10 flex gap-3" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}