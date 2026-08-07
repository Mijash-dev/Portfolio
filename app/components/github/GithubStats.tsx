import { Github, Users } from "lucide-react";
import type { GithubUser } from "@/types/github";

interface GithubStatsProps { user: GithubUser; totalStars: number; }
export function GithubStats({ user, totalStars }: GithubStatsProps) { return <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><a href={user.profileUrl} target="_blank" rel="noreferrer" className="font-semibold hover:text-blue-600">@{user.login}</a><p className="mt-1 text-sm muted">{user.publicRepos} public repos · {user.followers} followers · {totalStars} stars</p></div><div className="flex shrink-0 items-center gap-2 text-zinc-400"><Users size={18}/><Github size={20}/></div></div>; }
