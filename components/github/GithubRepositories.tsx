import { RepositoryCard } from "@/app/components/github/RepositoryCard";
import type { GithubRepository } from "@/types/github";

interface Props { repositories: GithubRepository[] }

export function GithubRepositories({ repositories }: Props) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {repositories.map((repo) => (
        <RepositoryCard key={repo.id} repository={repo} />
      ))}
    </div>
  );
}
