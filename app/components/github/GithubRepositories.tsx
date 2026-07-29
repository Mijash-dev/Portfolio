import type { GithubRepository } from "@/types/github";
import { RepositoryCard } from "./RepositoryCard";
interface GithubRepositoriesProps { repositories: GithubRepository[]; }
export function GithubRepositories({ repositories }: GithubRepositoriesProps) { return <div className="mt-5 grid gap-4 md:grid-cols-3">{repositories.map((repository) => <RepositoryCard key={repository.id} repository={repository}/>)}</div>; }
