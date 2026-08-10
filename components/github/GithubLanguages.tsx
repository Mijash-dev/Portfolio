'use client';

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  SiCss,
  SiDocker,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiTypescript,
} from "react-icons/si";
import { FiCode } from "react-icons/fi";
import type { GithubLanguage } from "@/types/github";

interface Props { languages: GithubLanguage[]; cellSize?: number }

function getLanguageIcon(name: string, size = 20) {
  const normalized = name.toLowerCase();

  if (normalized.includes("typescript") || normalized.includes("ts")) {
    return <SiTypescript size={size} color="#3178C6" />;
  }

  if (normalized.includes("python") || normalized.includes("py")) {
    return <SiPython size={size} color="#3776AB" />;
  }

  if (normalized.includes("javascript") || normalized.includes("js")) {
    return <SiJavascript size={size} color="#F7DF1E" />;
  }

  if (normalized.includes("html")) {
    return <SiHtml5 size={size} color="#E34F26" />;
  }

  if (normalized.includes("css")) {
    return <SiCss size={size} color="#1572B6" />;
  }

  if (normalized.includes("docker")) {
    return <SiDocker size={size} color="#2496ED" />;
  }

  return <FiCode size={size} className="text-zinc-600 dark:text-zinc-300" />;
}

export function GithubLanguages({ languages, cellSize = 20 }: Props) {
  const [expanded, setExpanded] = useState(false);

  const filteredLanguages = useMemo(() => {
    return [...languages]
      .filter((language) => language.percentage >= 1)
      .sort((a, b) => b.percentage - a.percentage);
  }, [languages]);

  const visibleLanguages = expanded ? filteredLanguages : filteredLanguages.slice(0, 6);
  const hasMore = filteredLanguages.length > 6;

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_12px_35px_-24px_rgba(15,23,42,0.45)] dark:border-zinc-800 dark:bg-[#0f1113] sm:p-5">
      <div className="flex items-center gap-2">
       
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Most Used Languages</h3>
      </div>

      <div className="mt-4 space-y-3">
        {filteredLanguages.length ? (
          <AnimatePresence initial={false} mode="popLayout">
            {visibleLanguages.map((lang) => (
              <motion.div
                key={lang.name}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-zinc-800">
                    {getLanguageIcon(lang.name, cellSize)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{lang.name}</div>
                        <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {lang.percentage}% • {lang.repoCount ?? 0} {lang.repoCount === 1 ? "repository" : "repositories"}
                        </div>
                      </div>
                      <div className="shrink-0 text-sm font-medium text-zinc-500 dark:text-zinc-400">{lang.percentage}%</div>
                    </div>

                    <div className="mt-2 h-1.5 w-full max-w-[110px] overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 transition-[width] duration-300 ease-out"
                        style={{ width: `${Math.max(lang.percentage, 4)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <p className="text-sm text-zinc-400">Language statistics are unavailable.</p>
        )}
      </div>

      {hasMore ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-blue-600 dark:text-zinc-400"
        >
          {expanded ? "Show less" : "Show all"}
          <span className="text-xs text-zinc-400">{expanded ? "▲" : "▼"}</span>
        </button>
      ) : null}
    </div>
  );
}
