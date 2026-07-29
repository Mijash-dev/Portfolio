import type { ContributionDay, GithubContributionData, GithubLanguage, GithubPortfolioData, GithubRepository, GithubUser } from "@/types/github";

export const GITHUB_USERNAME = "Mijash-dev";
const CACHE_SECONDS = 60 * 60;
const REPOSITORY_LIMIT = 3;
const MAX_LANGUAGE_REPOSITORIES = 50;
const githubApi = (path: string) => `https://api.github.com${path}`;

interface GithubApiUser { login: string; name: string | null; avatar_url: string; html_url: string; public_repos: number; followers: number; following: number; }
interface GithubApiRepository { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; forks_count: number; updated_at: string; visibility: string; license: { spdx_id: string | null } | null; fork: boolean; }

async function githubFetch<T>(path: string): Promise<T> {
  const response = await fetch(githubApi(path), { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: CACHE_SECONDS } });
  if (!response.ok) throw new Error(`GitHub API request failed (${response.status})`);
  return response.json() as Promise<T>;
}

export async function fetchUser(): Promise<GithubUser> {
  const user = await githubFetch<GithubApiUser>(`/users/${GITHUB_USERNAME}`);
  return { login: user.login, name: user.name, avatarUrl: user.avatar_url, profileUrl: user.html_url, publicRepos: user.public_repos, followers: user.followers, following: user.following };
}

export async function fetchRepositories(): Promise<GithubRepository[]> {
  const repositories = await githubFetch<GithubApiRepository[]>(`/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&direction=desc&per_page=100`);
  return repositories.filter((repository) => !repository.fork).map((repository) => ({ id: repository.id, name: repository.name, description: repository.description, url: repository.html_url, primaryLanguage: repository.language, stars: repository.stargazers_count, forks: repository.forks_count, updatedAt: repository.updated_at, visibility: repository.visibility, license: repository.license?.spdx_id ?? null }));
}

export async function fetchLanguages(repositories: GithubRepository[]): Promise<GithubLanguage[]> {
  // Fetch language bytes for each repository and aggregate totals and repo counts.
  const totals = new Map<string, number>();
  const repoCounts = new Map<string, number>();

  // Fetch languages for each repository (do not slice — use all public repos provided)
  const languageResults = await Promise.all(
    repositories.map(async (repository) => ({ name: repository.name, data: await githubFetch<Record<string, number>>(`/repos/${GITHUB_USERNAME}/${repository.name}/languages`).catch(() => ({})) }))
  );

  // Aggregate bytes and count how many repositories include each language
  for (const result of languageResults) {
    const langs = result.data || {};
    for (const [language, bytes] of Object.entries(langs as Record<string, number>)) {
      const b = Number(bytes) || 0;
      totals.set(language, (totals.get(language) ?? 0) + b);
      repoCounts.set(language, (repoCounts.get(language) ?? 0) + 1);
    }
  }

  const totalBytes = [...totals.values()].reduce((sum, b) => sum + b, 0);

  // Build array sorted by bytes descending
  const aggregated = [...totals.entries()]
    .map(([name, bytes]) => ({ name, bytes, percentage: totalBytes ? Math.round((bytes / totalBytes) * 100) : 0, repoCount: repoCounts.get(name) ?? 0 }))
    .sort((a, b) => b.bytes - a.bytes);

  return aggregated;
}

export async function fetchContributionData(weeks = 9): Promise<GithubContributionData | null> {
  try {
    const end = new Date();
    const start = new Date(end);
    start.setDate(end.getDate() - (weeks * 7 - 1));
    const toIsoDate = (date: Date) => date.toISOString().slice(0, 10);

    // Prefer GraphQL when a token is provided (server-side). This fetches only the requested range.
    const token = process.env.GITHUB_TOKEN ?? null;
    if (token) {
      const query = `
        query($login:String!, $from:DateTime!, $to:DateTime!) {
          user(login: $login) {
            contributionsCollection(from: $from, to: $to) {
              contributionCalendar {
                totalContributions
                weeks {
                  firstDay
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `;
      const variables = { login: GITHUB_USERNAME, from: `${toIsoDate(start)}T00:00:00Z`, to: `${toIsoDate(end)}T23:59:59Z` };
      const response = await fetch(`https://api.github.com/graphql`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ query, variables }),
        next: { revalidate: CACHE_SECONDS },
      });
      if (!response.ok) return null;
      const json = await response.json();
      const weeksData = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];
      const days = weeksData.flatMap((w: any) => w.contributionDays.map((d: any) => ({ date: d.date, count: d.contributionCount })));
      // Map counts into 0..4 levels by dividing by max count in range (simple quantization)
      const maxCount = days.reduce((m: number, d: any) => Math.max(m, d.count), 0);
      const daysWithLevel: ContributionDay[] = days.map((d: any) => ({
        date: d.date,
        count: d.count,
        level: d.count === 0 ? 0 : Math.min(4, Math.floor((d.count / (maxCount || 1)) * 4)),
      }));
      return daysWithLevel.length ? { total: daysWithLevel.reduce((s, d) => s + d.count, 0), days: daysWithLevel } : null;
    }

    // Fallback: scrape the public profile contributions SVG for the requested range (existing behavior)
    const response = await fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions?from=${toIsoDate(start)}&to=${toIsoDate(end)}`, { headers: { Accept: "text/html" }, next: { revalidate: CACHE_SECONDS } });
    if (!response.ok) return null;
    const html = await response.text();
    const days: ContributionDay[] = [...html.matchAll(/<td\b([^>]*)>/g)].flatMap(([, attributes]) => {
      const date = attributes.match(/data-date="([^"]+)"/)?.[1];
      const level = Number(attributes.match(/data-level="(\d+)"/)?.[1]);
      if (!date || Number.isNaN(level)) return [];
      const count = Number(attributes.match(/data-count="(\d+)"/)?.[1] ?? level);
      return [{ date, count, level }];
    });
    return days.length ? { total: days.reduce((sum, day) => sum + day.count, 0), days } : null;
  } catch {
    return null;
  }
}

export async function getGithubPortfolioData(weeks = 9): Promise<GithubPortfolioData> {
  const [user, repositories, contributions] = await Promise.all([fetchUser(), fetchRepositories(), fetchContributionData(weeks)]);
  const languages = await fetchLanguages(repositories);
  return { user, repositories: repositories.slice(0, REPOSITORY_LIMIT), languages, contributions, totalStars: repositories.reduce((sum, repository) => sum + repository.stars, 0) };
}

export const githubSettings = { CACHE_SECONDS, REPOSITORY_LIMIT, MAX_LANGUAGE_REPOSITORIES };
