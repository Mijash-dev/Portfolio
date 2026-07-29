import { motion } from "framer-motion";
import type { GithubLanguage } from "@/types/github";

interface Props { languages: GithubLanguage[]; cellSize?: number }

export function GithubLanguages({ languages, cellSize = 18 }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-card dark:border-zinc-800 dark:bg-[#0f1113]">
      <h3 className="text-sm font-semibold">Most Used Languages</h3>
      <div className="mt-4 space-y-4">
        {languages.length ? languages.map((lang) => (
          <motion.div key={lang.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-gradient-to-br from-blue-200 to-blue-400 p-2 text-sm" style={{ width: cellSize, height: cellSize, display: 'grid', placeItems: 'center' }}>{lang.name.slice(0,1)}</div>
              <div>
                <div className="text-sm font-medium">{lang.name}</div>
                <div className="text-xs text-zinc-500">{lang.percentage}% • {lang.repoCount ?? 0} {lang.repoCount === 1 ? 'repository' : 'repositories'}</div>
              </div>
            </div>
            <div className="flex-1 ml-4">
              <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-600" style={{ width: `${lang.percentage}%` }} />
              </div>
            </div>
          </motion.div>
        )) : <p className="text-sm text-zinc-400">Language statistics are unavailable.</p>}
      </div>
    </div>
  );
}
