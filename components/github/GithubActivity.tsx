import { motion } from "framer-motion";
import type { GithubPortfolioData } from "@/types/github";
import { GithubContributionCalendar } from "@/components/github/GithubContributionCalendar";
import { GithubLanguages } from "@/components/github/GithubLanguages";
import { GithubStatistics } from "@/components/github/GithubStatistics";
import { GithubRepositories } from "@/components/github/GithubRepositories";

interface Props { data: GithubPortfolioData }

export function GithubActivity({ data }: Props) {
  return (
    <div className="w-full max-w-full space-y-6 overflow-hidden">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36 }} className="w-full max-w-full overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-white/60 via-white/40 to-white/20 p-5 shadow-card backdrop-blur-md dark:border-zinc-800 dark:from-[#0f1113] dark:via-[#0b0b0b] dark:to-[#060606] sm:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)]">
          <div className="min-w-0 md:col-span-2">
            <h2 className="text-lg font-semibold">GitHub Activity</h2>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.user.avatarUrl} alt={data.user.login} className="h-12 w-12 shrink-0 rounded-full" />
              <div className="min-w-0">
                <div className="text-sm font-semibold">@{data.user.login}</div>
                <div className="text-xs text-zinc-500">{data.user.name ?? ''}</div>
                <div className="mt-2 text-xs text-zinc-500">{data.user.publicRepos} public repos • {data.user.followers} followers</div>
              </div>
              <div className="ml-auto hidden md:block">
                <a href={data.user.profileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white shadow-sm hover:brightness-105">View on GitHub</a>
              </div>
            </div>

            <div className="mt-6 min-w-0">
              <GithubContributionCalendar contributions={data.contributions} user={data.user} totalStars={data.totalStars} weeks={24} mode="active-window" scrollable={true} cellSize={18} gap={6} />
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            <GithubLanguages languages={data.languages} />
            <GithubStatistics user={data.user} repositories={data.repositories} contributions={data.contributions} totalStars={data.totalStars} />
          </div>
        </div>
      </motion.div>

      <div>
        <h3 className="text-sm font-semibold">Recent Repositories</h3>
        <GithubRepositories repositories={data.repositories} />
      </div>
    </div>
  );
}
