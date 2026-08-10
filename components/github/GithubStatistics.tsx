import { useEffect, useState } from "react";
import { Star, Users, GitFork, CalendarDays, Activity } from "lucide-react";
import type { GithubRepository, GithubContributionData, GithubUser } from "@/types/github";

interface GithubStatisticsProps {
  user: GithubUser;
  repositories: GithubRepository[];
  contributions: GithubContributionData | null;
  totalStars: number;
}

function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min(1, (timestamp - start) / duration);
      setValue(Math.round(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    return () => { start = null; };
  }, [target, duration]);
  return value;
}

export function GithubStatistics({ user, repositories, contributions, totalStars }: GithubStatisticsProps) {
  const totalForks = repositories.reduce((s, r) => s + (r.forks ?? 0), 0);
  const latestCommit = repositories[0]?.updatedAt ? new Date(repositories[0].updatedAt) : null;

  // longest contribution streak calculation
  let longestStreak = 0;
  if (contributions?.days?.length) {
    let current = 0;
    const sorted = [...contributions.days].sort((a, b) => a.date.localeCompare(b.date));
    for (const d of sorted) {
      if (d.count > 0) { current += 1; longestStreak = Math.max(longestStreak, current); } else { current = 0; }
    }
  }

  const stars = useCountUp(totalStars);
  const contribs = useCountUp(contributions?.total ?? 0);
  const reposCount = useCountUp(user.publicRepos);
  const followers = useCountUp(user.followers);

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-card dark:border-zinc-800 dark:bg-[#0f1113] sm:p-5">
      <h3 className="text-sm font-semibold">GitHub Statistics</h3>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex min-w-0 items-start gap-3">
          <div className="shrink-0 rounded-md bg-gradient-to-br from-blue-100 to-blue-300 p-2"><Star size={18} className="text-blue-700"/></div>
          <div className="min-w-0">
            <div className="text-xs text-zinc-500">Total Stars</div>
            <div className="text-lg font-semibold">{stars}</div>
          </div>
        </div>

        <div className="flex min-w-0 items-start gap-3">
          <div className="shrink-0 rounded-md bg-gradient-to-br from-blue-100 to-blue-300 p-2"><Activity size={18} className="text-blue-700"/></div>
          <div className="min-w-0">
            <div className="text-xs text-zinc-500">Contributions (last 12 months)</div>
            <div className="text-lg font-semibold">{contribs}</div>
          </div>
        </div>

        <div className="flex min-w-0 items-start gap-3">
          <div className="shrink-0 rounded-md bg-gradient-to-br from-blue-100 to-blue-300 p-2"><Users size={18} className="text-blue-700"/></div>
          <div className="min-w-0">
            <div className="text-xs text-zinc-500">Followers</div>
            <div className="text-lg font-semibold">{followers}</div>
          </div>
        </div>

        <div className="flex min-w-0 items-start gap-3">
          <div className="shrink-0 rounded-md bg-gradient-to-br from-blue-100 to-blue-300 p-2"><GitFork size={18} className="text-blue-700"/></div>
          <div className="min-w-0">
            <div className="text-xs text-zinc-500">Total Forks</div>
            <div className="text-lg font-semibold">{totalForks}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 text-xs text-zinc-500 sm:grid-cols-2">
        <div className="min-w-0">
          <div className="text-[11px]">Public Repositories</div>
          <div className="text-sm font-medium">{reposCount}</div>
        </div>
        <div className="min-w-0">
          <div className="text-[11px]">Latest Commit</div>
          <div className="text-sm font-medium">{latestCommit ? new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(latestCommit) : 'N/A'}</div>
        </div>
        <div className="min-w-0">
          <div className="text-[11px]">Longest Streak</div>
          <div className="text-sm font-medium">{longestStreak} days</div>
        </div>
        <div className="min-w-0">
          <div className="text-[11px]">Joined GitHub</div>
          <div className="text-sm font-medium">{user.login}</div>
        </div>
      </div>
    </div>
  );
}
