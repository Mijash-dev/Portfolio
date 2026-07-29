export interface GithubUser {
  login: string;
  name: string | null;
  avatarUrl: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface GithubRepository {
  id: number;
  name: string;
  description: string | null;
  url: string;
  primaryLanguage: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  visibility: string;
  license: string | null;
}

export interface GithubLanguage { name: string; bytes: number; percentage: number; repoCount?: number; }
export interface ContributionDay { date: string; count: number; level: number; }
export interface GithubContributionData { total: number; days: ContributionDay[]; }

export interface GithubPortfolioData {
  user: GithubUser;
  repositories: GithubRepository[];
  languages: GithubLanguage[];
  contributions: GithubContributionData | null;
  totalStars: number;
}
